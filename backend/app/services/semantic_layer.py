"""
Governed Semantic Layer & KPI Calculation Engine
Implements strict non-LLM deterministic mathematical calculations for the 5 Core KPIs:
1. Revenue = SUM(units * price * (1 - discount))
2. Units Sold = SUM(units)
3. Average Order Value (AOV) = Revenue / Orders
4. Conversion Rate = (Conversions / Sessions) * 100
5. Fulfillment Rate = (Delivered Orders / Total Orders) * 100
"""
from typing import Dict, Any, List, Optional
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
import pandas as pd
import numpy as np

from app.models.kpi import KpiDefinition, KpiSnapshot
from app.services.reconciliation import ReconciliationService
from app.services.seed_data import get_evaluation_reference_time


class SemanticLayerService:
    @staticmethod
    def get_kpi_definitions(db: Session) -> List[KpiDefinition]:
        """Returns all governed KPI semantic contracts."""
        return db.query(KpiDefinition).all()

    @staticmethod
    def get_kpi_definition_by_id(db: Session, kpi_id: str) -> Optional[KpiDefinition]:
        """Returns a specific KPI semantic contract."""
        return db.query(KpiDefinition).filter(KpiDefinition.id == kpi_id).first()

    @staticmethod
    def calculate_kpi_value(
        db: Session,
        kpi_id: str,
        start_date: datetime,
        end_date: datetime,
        dimension_filters: Optional[Dict[str, str]] = None
    ) -> Dict[str, Any]:
        """
        Executes deterministic KPI calculation from underlying reconciled tables.
        """
        filters = dimension_filters or {}
        
        if kpi_id in ["revenue", "units_sold", "aov"]:
            df_sales = ReconciliationService.reconcile_sales_daily(db, start_date, end_date)
            if df_sales.empty:
                return {"value": 0.0, "orders": 0, "units": 0, "revenue": 0.0}

            # Apply dimension filters if any
            if "product_id" in filters and filters["product_id"] != "ALL":
                df_sales = df_sales[df_sales["product_id"] == filters["product_id"]]
            if "region_id" in filters and filters["region_id"] != "ALL":
                df_sales = df_sales[df_sales["region_id"] == filters["region_id"]]
            if "customer_segment" in filters and filters["customer_segment"] != "ALL":
                df_sales = df_sales[df_sales["customer_segment"] == filters["customer_segment"]]

            total_units = float(df_sales["units"].sum())
            total_revenue = float(df_sales["revenue"].sum())
            total_orders = float(df_sales["orders"].sum())

            if kpi_id == "revenue":
                return {"value": round(total_revenue, 2), "total_revenue": total_revenue, "units": total_units, "orders": total_orders}
            elif kpi_id == "units_sold":
                return {"value": total_units, "total_revenue": total_revenue, "units": total_units, "orders": total_orders}
            elif kpi_id == "aov":
                aov_val = (total_revenue / total_orders) if total_orders > 0 else 0.0
                return {"value": round(aov_val, 2), "total_revenue": total_revenue, "orders": total_orders}

        elif kpi_id == "conversion_rate":
            df_mkt = ReconciliationService.reconcile_marketing_daily(db, start_date, end_date)
            if df_mkt.empty:
                return {"value": 0.0, "conversions": 0, "sessions": 0}

            if "channel" in filters and filters["channel"] != "ALL":
                df_mkt = df_mkt[df_mkt["channel"] == filters["channel"]]

            total_sessions = float(df_mkt["sessions"].sum())
            total_conversions = float(df_mkt["conversions"].sum())
            conv_rate = (total_conversions / total_sessions * 100.0) if total_sessions > 0 else 0.0
            return {"value": round(conv_rate, 2), "conversions": total_conversions, "sessions": total_sessions}

        elif kpi_id == "fulfillment_rate":
            df_sales = ReconciliationService.reconcile_sales_daily(db, start_date, end_date)
            if df_sales.empty:
                return {"value": 0.0, "delivered_orders": 0, "total_orders": 0}

            if "region_id" in filters and filters["region_id"] != "ALL":
                df_sales = df_sales[df_sales["region_id"] == filters["region_id"]]

            total_orders = float(df_sales["orders"].sum())
            total_delivered = float(df_sales["delivered_orders"].sum())
            fulf_rate = (total_delivered / total_orders * 100.0) if total_orders > 0 else 0.0
            return {"value": round(fulf_rate, 2), "delivered_orders": total_delivered, "total_orders": total_orders}

        return {"value": 0.0}

    @staticmethod
    def get_overview_kpi_cards(db: Session, ref_time: Optional[datetime] = None) -> List[Dict[str, Any]]:
        """
        Computes all 5 Core KPI overview cards comparing current 7-day period vs previous 7-day period.
        """
        now = ref_time or get_evaluation_reference_time(db)
        current_start = now - timedelta(days=7)
        previous_start = now - timedelta(days=14)
        previous_end = current_start

        kpis = [
            ("revenue", "Gross Revenue", "$", True, "date x product x region x segment", "SUM(units * price * (1 - discount))"),
            ("units_sold", "Units Sold", " Qty", False, "date x product x region x segment", "SUM(units)"),
            ("aov", "Average Order Value", "$", True, "date x region x segment", "Revenue / Orders"),
            ("conversion_rate", "Conversion Rate", "%", False, "date x channel", "(Conversions / Sessions) * 100"),
            ("fulfillment_rate", "Fulfillment Rate", "%", False, "date x region x warehouse", "(Delivered Orders / Total Orders) * 100"),
        ]

        cards = []
        for kpi_id, display_name, suffix_or_prefix, is_prefix_currency, grain, formula in kpis:
            curr_data = SemanticLayerService.calculate_kpi_value(db, kpi_id, current_start, now)
            prev_data = SemanticLayerService.calculate_kpi_value(db, kpi_id, previous_start, previous_end)

            curr_val = curr_data["value"]
            prev_val = prev_data["value"]

            abs_change = curr_val - prev_val
            pct_change = ((curr_val - prev_val) / prev_val * 100.0) if prev_val != 0 else 0.0

            # Formatting
            if is_prefix_currency:
                formatted_curr = f"${curr_val:,.2f}" if curr_val < 10000 else f"${curr_val:,.0f}"
                formatted_prev = f"${prev_val:,.2f}" if prev_val < 10000 else f"${prev_val:,.0f}"
            elif suffix_or_prefix == "%":
                formatted_curr = f"{curr_val:.2f}%"
                formatted_prev = f"{prev_val:.2f}%"
            else:
                formatted_curr = f"{curr_val:,.0f}{suffix_or_prefix}"
                formatted_prev = f"{prev_val:,.0f}{suffix_or_prefix}"

            formatted_change = f"{'+' if pct_change > 0 else ''}{pct_change:.1f}%"

            # Trend & Status
            trend = "UP" if pct_change > 0.5 else ("DOWN" if pct_change < -0.5 else "FLAT")
            
            # Materiality evaluation (±5% or specific threshold)
            is_material = abs(pct_change) >= 4.0
            is_anomaly = abs(pct_change) >= 6.0

            if is_anomaly:
                status = "CRITICAL" if pct_change < 0 else "WARNING"
            elif is_material:
                status = "WARNING"
            else:
                status = "HEALTHY"

            # 7-day sparkline data
            sparkline = []
            for i in range(7):
                day_st = current_start + timedelta(days=i)
                day_en = day_st + timedelta(days=1)
                day_val = SemanticLayerService.calculate_kpi_value(db, kpi_id, day_st, day_en)["value"]
                sparkline.append(round(day_val, 2))

            cards.append({
                "id": kpi_id,
                "name": kpi_id.replace("_", " ").title(),
                "display_name": display_name,
                "current_value": curr_val,
                "previous_value": prev_val,
                "absolute_change": round(abs_change, 2),
                "percentage_change": round(pct_change, 2),
                "formatted_current": formatted_curr,
                "formatted_previous": formatted_prev,
                "formatted_change": formatted_change,
                "trend": trend,
                "status": status,
                "is_material": is_material,
                "is_anomaly": is_anomaly,
                "sparkline_data": sparkline,
                "formula": formula,
                "grain": grain
            })

        return cards
