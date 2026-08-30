"""
Governance & Audit Log API Endpoints
"""
from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.services.semantic_layer import SemanticLayerService
from app.models.security import Role, AuditLog
from app.schemas.governance import GovernanceOverviewResponse
from app.schemas.security import AuditLogItem

router = APIRouter(prefix="/governance", tags=["Governance"])


@router.get("", response_model=GovernanceOverviewResponse)
def get_governance_overview(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Returns complete governance registry: semantic contracts, analytical method registry, and access policy rules.
    """
    contracts = SemanticLayerService.get_kpi_definitions(db)
    
    methods = [
        {
            "method_id": "laspeyres_volume",
            "name": "Laspeyres Volume Decomposition",
            "category": "CONTRIBUTION_ANALYSIS",
            "formula_or_logic": "Delta Q * P_0 / R_0",
            "assumptions": ["Base period price weighting", "Homogeneous product classifications"],
            "strengths": "Isolates pure physical demand variation without price contamination.",
            "limitations": "Subject to Laspeyres upward quantity bias in hyperinflationary regimes.",
            "is_deterministic": True
        },
        {
            "method_id": "paasche_price",
            "name": "Paasche Price Variance",
            "category": "CONTRIBUTION_ANALYSIS",
            "formula_or_logic": "Q_1 * Delta P / R_0",
            "assumptions": ["Current period quantity realization"],
            "strengths": "Accurately captures net realized discount elasticity.",
            "limitations": "Requires contemporaneous transaction logging.",
            "is_deterministic": True
        },
        {
            "method_id": "fisher_ideal_mix",
            "name": "Fisher Ideal Product & Segment Mix Index",
            "category": "PORTFOLIO_DYNAMICS",
            "formula_or_logic": "Geometric Mean(Laspeyres, Paasche) mix delta",
            "assumptions": ["Independent tier margin structures"],
            "strengths": "Eliminates index formula bias and cleanly attributes customer tier migration.",
            "limitations": "Computationally intensive on high-cardinality SKU spaces.",
            "is_deterministic": True
        },
        {
            "method_id": "z_score_anomaly",
            "name": "Rolling Historical Z-Score Anomaly Detector",
            "category": "ANOMALY_DETECTION",
            "formula_or_logic": "Z = (X_t - mu_60d) / sigma_60d",
            "assumptions": ["Normal distribution of stationary rolling residuals", "Minimum 60-day baseline"],
            "strengths": "Clear, standardized statistical thresholding (|Z| >= 2.0).",
            "limitations": "Degrades on sparse history (< 30 days) requiring category benchmark fallback.",
            "is_deterministic": True
        },
        {
            "method_id": "multi_factor_confidence",
            "name": "Multi-Factor Explainable Confidence Engine",
            "category": "CONFIDENCE_CALIBRATION",
            "formula_or_logic": "0.25*Comp + 0.25*Fresh + 0.25*Stat + 0.25*Hist - Penalty",
            "assumptions": ["Linear additive penalty for conflicting cross-source signals"],
            "strengths": "Directly triggers abstention when evidence is insufficient or contradictory.",
            "limitations": "Depends on continuous data source metadata polling.",
            "is_deterministic": True
        }
    ]

    roles = db.query(Role).all()
    policies = [
        {
            "role_id": r.id,
            "role_name": r.name,
            "domain": ", ".join(r.allowed_domains),
            "allowed_actions": ["VIEW_ANALYTICS", "TRIGGER_DRILLDOWN", "SUBMIT_FEEDBACK"],
            "restricted_columns": r.restricted_columns,
            "allowed_levers": r.allowed_levers
        }
        for r in roles
    ]

    boundary_stmt = (
        "NON-NEGOTIABLE PRINCIPLE: The LLM is NOT the source of quantitative truth. "
        "All calculations, aggregations, anomaly detection, contribution decompositions, "
        "confidence scores, and decision rights are strictly computed deterministically by SQL and statistical engines. "
        "The Gemini AI model is employed exclusively for persona contextualization, conversational clarification, "
        "and narrative framing of pre-verified structured analytical evidence."
    )

    return {
        "semantic_contracts": contracts,
        "methods": methods,
        "access_policies": policies,
        "llm_boundary_statement": boundary_stmt,
        "governance_version": "v2.4-GOVERNED-ENTERPRISE"
    }


@router.get("/audit-logs", response_model=List[AuditLogItem])
def get_audit_logs(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns immutable security and access audit logs."""
    return db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(50).all()
