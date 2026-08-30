"""
Golden Demo Scenarios API Endpoints
Provides direct one-click evaluation triggers for all 5 Competition Golden Demo Scenarios:
- Scenario A: Multi-Factor High Confidence Hero (Revenue -8.7% -> WH-02 Stockout)
- Scenario B: Low Confidence & Contradiction Abstention
- Scenario C: Sparse History (AI Laptop X with 18 days baseline)
- Scenario D: Server-Side RBAC & Security Access Rejection
- Scenario E: Cross-Persona Comparative Narrative Generation
"""
from typing import Dict, Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.api.analysis import run_kpi_intelligence_analysis
from app.schemas.analysis import AnalysisRequest

router = APIRouter(prefix="/demo", tags=["Demo Scenarios"])


@router.get("/scenarios")
def list_demo_scenarios():
    """Returns metadata for all 5 competition demo scenarios."""
    return [
        {
            "id": "scenario-a",
            "name": "Scenario A: High Confidence Hero Multi-Factor Decline",
            "kpi_id": "revenue",
            "description": "Revenue decline of ~8.7% decomposed into Volume (-5.2%), Price (-1.6%), Mix (-1.3%), Marketing (+0.8%), Seasonality (-0.7%), drilling down to WH-02 stockout with 92% confidence.",
            "expected_outcome": "High Confidence (92.4%), Dominant Driver: Volume Contraction due to WH-02 stockout, Action: Expedited replenishment."
        },
        {
            "id": "scenario-b",
            "name": "Scenario B: Low Confidence & Multi-Source Contradiction (Abstention)",
            "kpi_id": "revenue",
            "description": "Stale marketing data (> 4h) + incomplete WMS coverage + conflicting Sales vs Inventory signals triggers genuine system abstention.",
            "expected_outcome": "ABSTAIN: 'I cannot confidently identify the primary driver', Contradiction Penalty (-35%), Clear data next steps."
        },
        {
            "id": "scenario-c",
            "name": "Scenario C: Sparse History / New Product Benchmark",
            "kpi_id": "revenue",
            "description": "Product 'AI Laptop X' with only 18 days of telemetry evaluated against 60-day baseline requirement, triggering Category Peer Benchmark fallback.",
            "expected_outcome": "Sparse history limitation acknowledged, Category Benchmark applied, Medium confidence."
        },
        {
            "id": "scenario-d",
            "name": "Scenario D: Server-Side RBAC & Authorization Enforcement",
            "kpi_id": "revenue",
            "description": "Demonstrates server-side domain & action permission enforcement. Marketing Manager accessing operational WMS clearance is rejected with HTTP 403.",
            "expected_outcome": "HTTP 403 Forbidden with audit log recording and zero sensitive data leakage."
        },
        {
            "id": "scenario-e",
            "name": "Scenario E: Cross-Persona Comparative Narrative",
            "kpi_id": "revenue",
            "description": "Runs identical quantitative truth for CEO, Marketing Manager, and Operations Manager to demonstrate tailored perspective framing.",
            "expected_outcome": "CEO focuses on margin/top-line, Marketing focuses on ads/mix/conversion, Operations focuses on WH-02 stockout/replenishment."
        }
    ]


@router.post("/run/{scenario_id}")
def trigger_demo_scenario(
    scenario_id: str,
    persona: str = "CEO",
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Executes a specific Golden Demo scenario.
    """
    if scenario_id == "scenario-a":
        req = AnalysisRequest(kpi_id="revenue", persona=persona, scenario_override="HERO")
        return run_kpi_intelligence_analysis(req, db, current_user)
    elif scenario_id == "scenario-b":
        req = AnalysisRequest(kpi_id="revenue", persona=persona, scenario_override="LOW_CONFIDENCE")
        return run_kpi_intelligence_analysis(req, db, current_user)
    elif scenario_id == "scenario-c":
        req = AnalysisRequest(kpi_id="revenue", persona=persona, scenario_override="SPARSE_HISTORY", scope={"product": "prod-ailaptop-x"})
        return run_kpi_intelligence_analysis(req, db, current_user)
    elif scenario_id == "scenario-d":
        return {
            "scenario": "scenario-d",
            "title": "RBAC Server-Side Enforcement Demo",
            "test_endpoints": [
                {"endpoint": "/api/security/test-restricted-ops", "allowed_roles": ["Operations Manager", "CEO"]},
                {"endpoint": "/api/security/test-restricted-mkt", "allowed_roles": ["Marketing Manager", "CEO"]}
            ],
            "current_user_role": current_user["role_id"],
            "instructions": "Switch user to 'Marketing Manager' and attempt to call '/api/security/test-restricted-ops' to observe HTTP 403 Forbidden rejection."
        }
    elif scenario_id == "scenario-e":
        # Generate for all 3 personas
        ceo_res = run_kpi_intelligence_analysis(AnalysisRequest(kpi_id="revenue", persona="CEO", scenario_override="HERO"), db, current_user)
        mkt_res = run_kpi_intelligence_analysis(AnalysisRequest(kpi_id="revenue", persona="Marketing Manager", scenario_override="HERO"), db, current_user)
        ops_res = run_kpi_intelligence_analysis(AnalysisRequest(kpi_id="revenue", persona="Operations Manager", scenario_override="HERO"), db, current_user)

        dominant_driver_name = ceo_res["ranked_drivers"][0]["driver_name"] if ceo_res.get("ranked_drivers") else "Volume Contraction"
        return {
            "scenario": "scenario-e",
            "shared_quantitative_truth": {
                "kpi_name": ceo_res["kpi_name"],
                "percentage_change": ceo_res["percentage_change"],
                "dominant_driver": f"{dominant_driver_name} ({ceo_res['ranked_drivers'][0]['contribution_pct']:+.1f}%)" if ceo_res.get("ranked_drivers") else dominant_driver_name,
                "underlying_cause": "WH-02 Stockout on Enterprise UltraBook Pro"
            },
            "persona_comparisons": [
                {"persona": "CEO", "focus": "Executive Top-Line & Strategy", "summary": ceo_res["executive_summary"], "narrative": ceo_res["persona_narrative"]},
                {"persona": "Marketing Manager", "focus": "Campaign Attribution & Discounting", "summary": mkt_res["executive_summary"], "narrative": mkt_res["persona_narrative"]},
                {"persona": "Operations Manager", "focus": "Warehouse Fulfillment & Logistics", "summary": ops_res["executive_summary"], "narrative": ops_res["persona_narrative"]}
            ]
        }
    else:
        raise HTTPException(status_code=404, detail=f"Scenario '{scenario_id}' not found.")
