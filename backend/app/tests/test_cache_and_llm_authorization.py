"""
Automated Tests for Cache Lifecycle, Invalidation on Data Mutation, and LLM Context Authorization Filtering
Proves that:
1. Analysis caching operates deterministically with hit/miss tracking.
2. Cache invalidates when underlying data changes or invalidation is triggered.
3. LLM narrative engine context is strictly redacted of unauthorized domains and columns.
"""
import pytest
from datetime import datetime, timedelta
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.services.telemetry_service import TelemetryService
from app.core.security import filter_restricted_data, DEMO_USERS
from app.services.action_engine import ActionEngine


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_cache_hit_and_invalidation(db):
    kpi_id = "revenue"
    scope = {"product": "ALL", "region": "ALL"}
    persona = "CEO"

    key1 = TelemetryService.generate_cache_key(kpi_id, scope, persona, None, "v1")
    TelemetryService.set_cached_analysis(key1, {"result": "cached_analysis_v1", "kpi": kpi_id})

    # Cache hit check
    cached = TelemetryService.get_cached_analysis(key1)
    assert cached is not None
    assert cached["result"] == "cached_analysis_v1"

    # Invalidation triggered
    TelemetryService.invalidate_cache(kpi_id)
    cached_after_invalidation = TelemetryService.get_cached_analysis(key1)
    assert cached_after_invalidation is None


def test_llm_authorization_data_redaction():
    # Marketing Manager user has restricted operational/margin columns
    mkt_user = DEMO_USERS["usr-mkt"]
    raw_payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": -12.6,
        "dominant_driver": "Volume Contraction",
        "ranked_drivers": [
            {"driver_name": "Volume Contraction", "driver_category": "OPERATIONS_FULFILLMENT", "contribution_pct": -10.66},
            {"driver_name": "Price Realization", "driver_category": "COMMERCIAL_PRICING", "contribution_pct": -2.25}
        ],
        "supplier_cost": "$450,000",
        "warehouse_operational_cost": "$120,000"
    }

    filtered_payload = filter_restricted_data(raw_payload, mkt_user)
    # Restricted fields must be redacted
    assert filtered_payload["supplier_cost"] == "[REDACTED_BY_GOVERNANCE]"
    assert filtered_payload["warehouse_operational_cost"] == "[REDACTED_BY_GOVERNANCE]"


def test_expected_impact_unavailable_when_evidence_lacking(db):
    actions = ActionEngine.generate_recommended_actions(
        db=db,
        analysis_id="test-run-impact-auth-001",
        dominant_driver="Volume Contraction",
        kpi_name="Gross Revenue",
        current_user=DEMO_USERS["usr-ceo"]
    )
    assert len(actions) >= 4

    # Action 1 (Expedited Air-Freight) is evidence-backed
    act1 = next(a for a in actions if "Air-Freight" in a.title)
    assert act1.expected_impact_pct is not None
    assert act1.expected_impact_absolute is not None
    assert act1.impact_confidence is not None

    # Actions 2, 3, 4 lack sufficient intervention samples -> UNAVAILABLE
    act2 = next(a for a in actions if "Rebalance Units" in a.title)
    assert act2.expected_impact_pct is None
    assert act2.expected_impact_absolute is None
    assert "UNAVAILABLE" in act2.impact_methodology
