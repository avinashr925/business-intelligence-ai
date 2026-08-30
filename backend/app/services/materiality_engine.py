"""
Materiality & Statistical Anomaly Detection Engine
Evaluates both business materiality thresholds (e.g. ±5%) and statistical abnormality (Z-score >= 2.0).
Calculates mathematically sound period standard error to detect genuine structural anomalies.
Prioritizes movements for decision-makers with dynamic, data-derived driver summaries.
"""
from typing import Dict, Any, List, Optional
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
import numpy as np
import pandas as pd

from app.services.semantic_layer import SemanticLayerService
from app.config import settings
from app.services.seed_data import get_evaluation_reference_time


class MaterialityEngine:
    @staticmethod
    def evaluate_kpi_materiality(
        db: Session,
        kpi_id: str,
        current_start: datetime,
        current_end: datetime,
        baseline_days: int = 60
    ) -> Dict[str, Any]:
        """
        Computes materiality, historical rolling mean/std, and Z-score for a given KPI.
        Calculates the period aggregate standard error to eliminate single-day variance noise.
        """
        # Current period value
        curr_data = SemanticLayerService.calculate_kpi_value(db, kpi_id, current_start, current_end)
        current_val = curr_data["value"]

        # Previous comparison period value
        period_duration = (current_end - current_start)
        period_days = max(1, int(round(period_duration.total_seconds() / 86400.0)))
        prev_start = current_start - period_duration
        prev_end = current_start
        prev_data = SemanticLayerService.calculate_kpi_value(db, kpi_id, prev_start, prev_end)
        previous_val = prev_data["value"]

        # Calculate changes
        abs_change = current_val - previous_val
        pct_change = ((current_val - previous_val) / previous_val * 100.0) if previous_val != 0 else 0.0

        # Calculate historical daily baseline distribution
        daily_values = []
        for i in range(14, baseline_days):
            day_st = current_start - timedelta(days=i + 1)
            day_en = day_st + timedelta(days=1)
            d_val = SemanticLayerService.calculate_kpi_value(db, kpi_id, day_st, day_en)["value"]
            if d_val > 0:
                daily_values.append(d_val)

        if daily_values:
            hist_mean = float(np.mean(daily_values) * period_days)
            daily_std = float(np.std(daily_values))
            period_std = daily_std * np.sqrt(period_days)
            z_score = float(abs_change / period_std) if period_std > 0 else 0.0
        else:
            hist_mean = previous_val
            daily_std = 0.0
            period_std = 0.0
            z_score = 0.0

        # Business materiality threshold from semantic contract or config
        kpi_def = SemanticLayerService.get_kpi_definition_by_id(db, kpi_id)
        mat_thresh = kpi_def.materiality_threshold_pct if kpi_def else settings.REVENUE_MATERIALITY_THRESHOLD_PCT
        z_thresh = kpi_def.statistical_threshold_z if kpi_def else settings.ANOMALY_Z_THRESHOLD

        is_business_material = abs(pct_change) >= mat_thresh
        is_statistical_anomaly = abs(z_score) >= z_thresh

        # Priority calculation
        if abs(pct_change) >= 8.0 and is_statistical_anomaly:
            priority = "CRITICAL"
        elif is_business_material and is_statistical_anomaly:
            priority = "HIGH"
        elif is_business_material or is_statistical_anomaly:
            priority = "MEDIUM"
        else:
            priority = "LOW"

        return {
            "kpi_id": kpi_id,
            "current_value": current_val,
            "previous_value": previous_val,
            "absolute_change": round(abs_change, 2),
            "percentage_change": round(pct_change, 2),
            "z_score": round(z_score, 2),
            "historical_mean": round(hist_mean, 2),
            "historical_std": round(period_std, 2),
            "is_material": is_business_material,
            "is_anomaly": is_statistical_anomaly,
            "priority": priority,
            "materiality_threshold_pct": mat_thresh,
            "statistical_threshold_z": z_thresh
        }

    @staticmethod
    def get_material_movements_feed(db: Session, ref_time: Optional[datetime] = None) -> List[Dict[str, Any]]:
        """
        Returns ranked list of material movements for the Overview dashboard feed.
        Primary driver summaries are dynamically generated from calculated contribution decompositions.
        """
        from app.services.contribution_engine import ContributionEngine

        now = ref_time or get_evaluation_reference_time(db)
        current_start = now - timedelta(days=7)
        prev_start = current_start - timedelta(days=7)
        kpi_ids = ["revenue", "fulfillment_rate", "units_sold", "aov", "conversion_rate"]

        movements = []
        for kid in kpi_ids:
            eval_res = MaterialityEngine.evaluate_kpi_materiality(db, kid, current_start, now)
            if eval_res["is_material"] or eval_res["is_anomaly"]:
                kpi_def = SemanticLayerService.get_kpi_definition_by_id(db, kid)
                kpi_name = kpi_def.display_name if kpi_def else kid.title()

                pct = eval_res["percentage_change"]
                fmt_change = f"{'+' if pct > 0 else ''}{pct:.1f}%"

                # Dynamically derive primary driver summary from calculated decomposition
                try:
                    decomp = ContributionEngine.decompose_kpi_movement(
                        db, kid, current_start, now, prev_start, current_start
                    )
                    top_driver = decomp["drivers"][0] if decomp.get("drivers") else None
                    if top_driver:
                        d_name = top_driver["driver_name"]
                        d_pct = top_driver["contribution_pct"]
                        d_sign = "+" if d_pct > 0 else ""
                        driver_summary = f"{d_name} ({d_sign}{d_pct:.1f}%): {top_driver.get('description', '')}"
                    else:
                        driver_summary = f"Movement of {fmt_change} detected against 60-day baseline."
                except Exception:
                    driver_summary = f"Movement of {fmt_change} detected against 60-day baseline."

                movements.append({
                    "kpi_id": kid,
                    "kpi_name": kpi_name,
                    "current_value": eval_res["current_value"],
                    "previous_value": eval_res["previous_value"],
                    "percentage_change": eval_res["percentage_change"],
                    "formatted_change": fmt_change,
                    "priority": eval_res["priority"],
                    "primary_driver_summary": driver_summary,
                    "detected_at": now,
                    "is_anomaly": eval_res["is_anomaly"],
                    "z_score": eval_res["z_score"]
                })

        # Sort by priority: CRITICAL > HIGH > MEDIUM > LOW
        priority_order = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3}
        movements.sort(key=lambda x: priority_order.get(x["priority"], 99))
        return movements
