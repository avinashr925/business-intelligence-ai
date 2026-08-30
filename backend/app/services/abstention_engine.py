"""
Abstention & Conversational Clarification Engine
Generates principled, evidence-grounded abstention narratives and provides governed scope clarifications.
"""
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from app.models.kpi import KpiDefinition


class AbstentionEngine:
    @staticmethod
    def generate_abstention_payload(
        kpi_name: str,
        confidence_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Creates the structured abstention response when confidence is insufficient.
        """
        return {
            "is_abstained": True,
            "status_title": "ABSTENTION: Insufficient Confidence",
            "message": f"I cannot confidently identify the primary driver for the recent movement in {kpi_name}.",
            "confidence_score": confidence_data["overall_score"],
            "confidence_level": confidence_data["level"],
            "reasons": confidence_data["reduction_reasons"],
            "contradiction_penalty": confidence_data["contradiction_penalty"],
            "missing_evidence": [
                "Real-time warehouse inventory telemetry from WH-02 and WH-03.",
                "Fresh marketing conversion attribution within current 2-hour SLA window.",
                "Reconciliation confirmation for 320 unmapped sales order records."
            ],
            "recommended_next_step": confidence_data.get("recommended_data_next_step") or "Re-sync WMS telemetry pipeline and await next scheduled data reconciliation window.",
            "guidance_for_decision_maker": "Do NOT execute irreversible commercial or supply-chain interventions until underlying source conflicts are resolved."
        }

    @staticmethod
    def get_clarification_options(db: Session, kpi_id: str) -> Dict[str, Any]:
        """
        Returns governed clarification dimensions when query scope is ambiguous.
        """
        kpi_def = db.query(KpiDefinition).filter(KpiDefinition.id == kpi_id).first()
        valid_dims = kpi_def.dimensions if kpi_def else ["product_id", "region_id", "customer_segment"]

        return {
            "ambiguity_detected": True,
            "question": "What scope would you like me to analyze for this KPI movement?",
            "governed_dimensions": valid_dims,
            "options": [
                {"scope_key": "ENTIRE_BUSINESS", "label": "Entire Business (Global Rollup)", "description": "Analyze all products, regions, and customer segments."},
                {"scope_key": "BY_PRODUCT", "label": "Product Portfolio Drilldown", "description": "Segment analysis across UltraBook Pro, Titan Workstation, AI Laptop X, etc."},
                {"scope_key": "BY_REGION", "label": "Regional Geographic Breakdown", "description": "Compare NA-East, NA-West, EMEA-Central, and APAC-East performance."},
                {"scope_key": "BY_SEGMENT", "label": "Customer Tier Analysis", "description": "Examine Enterprise Direct vs Mid-Market vs SMB vs Consumer."},
                {"scope_key": "BY_WAREHOUSE", "label": "Supply Chain & Warehouse Hubs", "description": "Inspect WH-01, WH-02, WH-03, and WH-04 fulfillment nodes."}
            ]
        }
