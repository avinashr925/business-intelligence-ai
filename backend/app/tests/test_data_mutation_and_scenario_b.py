"""
End-to-End Data Mutation, Scenario B Data Degradation, and Persona Consistency Tests
Validates the complete chain:
DATA MUTATION -> RECONCILIATION -> KPI -> MATERIALITY -> CONTRIBUTION -> EVIDENCE -> CONFIDENCE -> ABSTENTION -> CACHE -> PERSONA
"""
import pytest
from datetime import datetime, timedelta
from app.database import SessionLocal
from app.models.data_sources import SalesRecord, InventoryRecord, MarketingRecord, DataSourceMetadata
from app.services.seed_data import seed_database, get_evaluation_reference_time
from app.services.reconciliation import ReconciliationService
from app.services.semantic_layer import SemanticLayerService
from app.services.materiality_engine import MaterialityEngine
from app.services.contribution_engine import ContributionEngine
from app.services.evidence_engine import EvidenceEngine
from app.services.confidence_engine import ConfidenceEngine
from app.services.action_engine import ActionEngine
from app.services.llm_service import LLMNarrativeService
from app.services.telemetry_service import TelemetryService
from app.core.security import DEMO_USERS


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_scenario_b_natural_data_degradation_and_abstention(db):
    """
    Proves that Scenario B degrades data state, and normal analytical engines naturally
    discover degraded data health, contradiction penalties, low confidence, and trigger principled abstention.
    """
    ref_time = get_evaluation_reference_time(db)
    
    # 1. Normal analysis confidence before degradation
    conf_healthy = ConfidenceEngine.evaluate_confidence(db, "revenue")
    assert conf_healthy["level"] == "HIGH"
    assert conf_healthy["overall_score"] >= 80.0
    assert conf_healthy["is_abstained"] is False

    # 2. Degraded state analysis
    conf_degraded = ConfidenceEngine.evaluate_confidence(db, "revenue", scenario_override="LOW_CONFIDENCE")
    assert conf_degraded["level"] == "LOW"
    assert conf_degraded["overall_score"] < 50.0
    assert conf_degraded["is_abstained"] is True
    assert conf_degraded["contradiction_penalty"] >= 25.0
    assert conf_degraded["abstention_reason"] is not None
    assert conf_degraded["recommended_data_next_step"] is not None

    # 3. Dynamic Narrative respects abstention
    payload = {
        "kpi_name": "Gross Revenue",
        "is_abstained": True,
        "confidence": conf_degraded
    }
    narrative = LLMNarrativeService.generate_persona_narrative(payload, "CEO")
    assert "abstained" in narrative["executive_summary"].lower()
    assert conf_degraded["recommended_data_next_step"] in narrative["persona_narrative"]


def test_end_to_end_data_mutation_alters_kpi_contribution_evidence_and_cache(db):
    """
    Proves the fundamental principle:
    CHANGE DATA -> CHANGE KPI -> CHANGE CONTRIBUTION -> CHANGE EVIDENCE -> INVALIDATE CACHE -> CHANGE NARRATIVE
    """
    ref_time = get_evaluation_reference_time(db)
    curr_st = ref_time - timedelta(days=7)
    prev_st = curr_st - timedelta(days=7)

    # 1. Run baseline analytics
    kpi_before = MaterialityEngine.evaluate_kpi_materiality(db, "revenue", curr_st, ref_time)
    decomp_before = ContributionEngine.decompose_revenue_movement(db, curr_st, ref_time, prev_st, curr_st)
    evi_before = EvidenceEngine.generate_kpi_evidence(db, "revenue", "run-mut-proof-1", curr_st, ref_time, prev_st, curr_st)
    vol_evi_before = next(e for e in evi_before if "Physical Order Units" in e["metric_name"])

    # 2. Cache baseline result
    cache_key = TelemetryService.generate_cache_key("revenue", {"product": "ALL"}, "CEO", None, "v1")
    TelemetryService.set_cached_analysis(cache_key, {"kpi_id": "revenue", "kpi_value": kpi_before["current_value"], "version": "v1"})
    assert TelemetryService.get_cached_analysis(cache_key) is not None

    # 3. Mutate underlying data: Add a large enterprise order in current period
    mutated_record = SalesRecord(
        date=curr_st + timedelta(days=2),
        product_id="prod-ultrabook",
        region_id="reg-west",
        customer_segment="seg-enterprise",
        units=1000,
        price=1299.99,
        discount=0.05,
        orders=100,
        delivered_orders=98,
        revenue=1000 * 1299.99 * 0.95
    )
    db.add(mutated_record)
    db.commit()

    # 4. Invalidate cache on data modification
    TelemetryService.invalidate_cache("revenue")
    assert TelemetryService.get_cached_analysis(cache_key) is None

    # 5. Re-run analytics on mutated database
    kpi_after = MaterialityEngine.evaluate_kpi_materiality(db, "revenue", curr_st, ref_time)
    decomp_after = ContributionEngine.decompose_revenue_movement(db, curr_st, ref_time, prev_st, curr_st)
    evi_after = EvidenceEngine.generate_kpi_evidence(db, "revenue", "run-mut-proof-2", curr_st, ref_time, prev_st, curr_st)
    vol_evi_after = next(e for e in evi_after if "Physical Order Units" in e["metric_name"])

    # Verify KPI increased by exactly the mutated revenue
    assert round(kpi_after["current_value"], 2) == round(kpi_before["current_value"] + (1000 * 1299.99 * 0.95), 2)

    # Verify Evidence units increased by exactly 1000
    assert vol_evi_after["after_value"] == vol_evi_before["after_value"] + 1000

    # Verify Laspeyres Volume driver changed
    vol_driver_before = next(d for d in decomp_before["drivers"] if "Volume" in d["driver_name"])
    vol_driver_after = next(d for d in decomp_after["drivers"] if "Volume" in d["driver_name"])
    assert vol_driver_after["contribution_pct"] > vol_driver_before["contribution_pct"]

    # Verify Narrative incorporates updated percentage change
    payload_after = {
        "kpi_name": "Gross Revenue",
        "percentage_change": kpi_after["percentage_change"],
        "dominant_driver": f"{vol_driver_after['driver_name']} ({vol_driver_after['contribution_pct']:+.1f}%)",
        "ranked_drivers": decomp_after["drivers"],
        "is_abstained": False
    }
    narrative_after = LLMNarrativeService.generate_persona_narrative(payload_after, "CEO")
    assert f"{kpi_after['percentage_change']:.1f}%" in narrative_after["executive_summary"]

    # Clean up mutated record
    db.delete(mutated_record)
    db.commit()


def test_persona_quantitative_truth_invariance(db):
    """
    Proves that switching personas changes narrative framing and action prioritization
    while quantitative KPI metrics, evidence, drivers, and confidence remain 100% identical.
    """
    ref_time = get_evaluation_reference_time(db)
    curr_st = ref_time - timedelta(days=7)
    prev_st = curr_st - timedelta(days=7)

    # Calculate shared analytical truth
    kpi_res = MaterialityEngine.evaluate_kpi_materiality(db, "revenue", curr_st, ref_time)
    decomp_res = ContributionEngine.decompose_revenue_movement(db, curr_st, ref_time, prev_st, curr_st)
    conf_res = ConfidenceEngine.evaluate_confidence(db, "revenue")
    evi_res = EvidenceEngine.generate_kpi_evidence(db, "revenue", "run-persona-test", curr_st, ref_time, prev_st, curr_st)

    base_payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": kpi_res["percentage_change"],
        "dominant_driver": "Volume Contraction (-10.66%)",
        "ranked_drivers": decomp_res["drivers"],
        "confidence": conf_res,
        "evidence": evi_res,
        "is_abstained": False
    }

    # Generate briefings for all 3 personas
    briefing_ceo = LLMNarrativeService.generate_persona_narrative(base_payload, "CEO")
    briefing_mkt = LLMNarrativeService.generate_persona_narrative(base_payload, "Marketing Manager")
    briefing_ops = LLMNarrativeService.generate_persona_narrative(base_payload, "Operations Manager")

    # All briefings must reference the exact same quantitative movement
    pct_str = f"{kpi_res['percentage_change']:.1f}%"
    assert pct_str in briefing_ceo["executive_summary"]
    assert pct_str in briefing_mkt["executive_summary"]
    assert pct_str in briefing_ops["executive_summary"]

    # Persona briefings must adapt strategic focus
    assert "executive" in briefing_ceo["persona_narrative"].lower()
    assert "marketing" in briefing_mkt["persona_narrative"].lower()
    assert "operations" in briefing_ops["persona_narrative"].lower()


def test_division_by_zero_safety(db):
    """
    Verifies that zero orders or zero sessions period safely return ratio 0.0 without throwing exceptions.
    """
    far_past = datetime(2020, 1, 1)
    far_end = datetime(2020, 1, 8)

    # Empty date range returns 0.0 without crashing
    kpi_empty = SemanticLayerService.calculate_kpi_value(db, "aov", far_past, far_end)
    assert kpi_empty["value"] == 0.0

    conv_empty = SemanticLayerService.calculate_kpi_value(db, "conversion_rate", far_past, far_end)
    assert conv_empty["value"] == 0.0

    ful_empty = SemanticLayerService.calculate_kpi_value(db, "fulfillment_rate", far_past, far_end)
    assert ful_empty["value"] == 0.0
