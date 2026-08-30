"""
Data Reconciliation & Data Health Service
Reconciles heterogeneous schemas, grains, and refresh cadences across Sales, Marketing, and Inventory.
Calculates dynamic freshness SLAs, data quality scores, and grain alignments.
"""
from typing import Dict, Any, List, Tuple, Optional
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from sqlalchemy import func
import pandas as pd
import numpy as np

from app.models.data_sources import (
    DataSourceMetadata, DataQualityCheckLog,
    SalesRecord, MarketingRecord, InventoryRecord,
    Product, Region, CustomerSegment, Warehouse, Campaign
)
from app.config import settings
from app.services.seed_data import get_evaluation_reference_time


class ReconciliationService:
    @staticmethod
    def get_data_health_overview(db: Session, ref_time: Optional[datetime] = None) -> Dict[str, Any]:
        """
        Computes dynamic freshness and data health across all 3 heterogeneous sources.
        """
        sources = db.query(DataSourceMetadata).all()
        eval_time = ref_time or get_evaluation_reference_time(db)
        source_items = []
        healthy_count = 0
        warning_count = 0
        stale_count = 0

        for s in sources:
            elapsed_minutes = max(0.0, (eval_time - s.last_refresh_at).total_seconds() / 60.0)
            sla_threshold = s.freshness_sla_minutes * settings.DATA_FRESHNESS_WARNING_MULTIPLIER

            # Dynamically determine freshness status based on real elapsed time vs SLA
            if elapsed_minutes <= s.freshness_sla_minutes:
                status = "HEALTHY"
                healthy_count += 1
                is_breached = False
            elif elapsed_minutes <= sla_threshold:
                status = "WARNING"
                warning_count += 1
                is_breached = False
            else:
                status = "STALE"
                stale_count += 1
                is_breached = True

            # Get schema definition for transparency
            schema_map = {
                "source_sales": {"grain": "date x product x region x segment", "cadence": "15m", "fields": "units, price, discount, orders, revenue, delivered_orders"},
                "source_marketing": {"grain": "date x campaign x channel", "cadence": "2h", "fields": "spend, impressions, clicks, sessions, conversions"},
                "source_inventory": {"grain": "date x product x warehouse", "cadence": "30m", "fields": "stock_available, stockout, replenishment_quantity"}
            }.get(s.id, {})

            source_items.append({
                "source_id": s.id,
                "name": s.name,
                "grain": s.grain,
                "refresh_cadence_minutes": s.refresh_cadence_minutes,
                "freshness_sla_minutes": s.freshness_sla_minutes,
                "last_refresh_at": s.last_refresh_at,
                "minutes_since_refresh": round(elapsed_minutes, 1),
                "record_count": s.record_count,
                "completeness_score": s.completeness_score,
                "freshness_status": status,
                "is_sla_breached": is_breached,
                "schema_definition": schema_map
            })

        # Quality check logs
        quality_logs = db.query(DataQualityCheckLog).order_by(DataQualityCheckLog.executed_at.desc()).limit(20).all()
        checks_data = [
            {
                "id": q.id,
                "source_id": q.source_id,
                "check_name": q.check_name,
                "check_type": q.check_type,
                "status": q.status,
                "severity": q.severity,
                "details": q.details or {},
                "executed_at": q.executed_at
            }
            for q in quality_logs
        ]

        # Overall health score calculation
        avg_completeness = np.mean([s["completeness_score"] for s in source_items]) if source_items else 100.0
        health_penalty = (warning_count * 5.0) + (stale_count * 20.0)
        overall_health_score = max(0.0, min(100.0, avg_completeness - health_penalty))

        return {
            "sources": source_items,
            "overall_health_score": round(overall_health_score, 1),
            "healthy_sources_count": healthy_count,
            "warning_sources_count": warning_count,
            "stale_sources_count": stale_count,
            "quality_checks": checks_data,
            "reconciliation_status": "SYNCHRONIZED" if stale_count == 0 else "DEGRADED"
        }

    @staticmethod
    def reconcile_sales_daily(db: Session, start_date: datetime, end_date: datetime) -> pd.DataFrame:
        """
        Reconciles Sales records to a daily canonical grain.
        """
        records = db.query(
            SalesRecord.date,
            SalesRecord.product_id,
            SalesRecord.region_id,
            SalesRecord.customer_segment,
            SalesRecord.units,
            SalesRecord.price,
            SalesRecord.discount,
            SalesRecord.orders,
            SalesRecord.revenue,
            SalesRecord.delivered_orders
        ).filter(SalesRecord.date >= start_date, SalesRecord.date <= end_date).all()

        if not records:
            return pd.DataFrame()

        df = pd.DataFrame(records, columns=[
            "date", "product_id", "region_id", "customer_segment",
            "units", "price", "discount", "orders", "revenue", "delivered_orders"
        ])
        df["date"] = pd.to_datetime(df["date"])
        return df

    @staticmethod
    def reconcile_inventory_daily(db: Session, start_date: datetime, end_date: datetime) -> pd.DataFrame:
        """
        Reconciles Inventory records to a daily product x warehouse grain.
        """
        records = db.query(
            InventoryRecord.date,
            InventoryRecord.product_id,
            InventoryRecord.warehouse_id,
            InventoryRecord.stock_available,
            InventoryRecord.stockout,
            InventoryRecord.replenishment_quantity
        ).filter(InventoryRecord.date >= start_date, InventoryRecord.date <= end_date).all()

        if not records:
            return pd.DataFrame()

        df = pd.DataFrame(records, columns=[
            "date", "product_id", "warehouse_id", "stock_available", "stockout", "replenishment_quantity"
        ])
        df["date"] = pd.to_datetime(df["date"])
        return df

    @staticmethod
    def reconcile_marketing_daily(db: Session, start_date: datetime, end_date: datetime) -> pd.DataFrame:
        """
        Reconciles Marketing records to a daily campaign x channel grain.
        """
        records = db.query(
            MarketingRecord.date,
            MarketingRecord.campaign_id,
            MarketingRecord.channel,
            MarketingRecord.spend,
            MarketingRecord.impressions,
            MarketingRecord.clicks,
            MarketingRecord.sessions,
            MarketingRecord.conversions
        ).filter(MarketingRecord.date >= start_date, MarketingRecord.date <= end_date).all()

        if not records:
            return pd.DataFrame()

        df = pd.DataFrame(records, columns=[
            "date", "campaign_id", "channel", "spend", "impressions", "clicks", "sessions", "conversions"
        ])
        df["date"] = pd.to_datetime(df["date"])
        return df
