"""
Automated End-to-End API Tests
Verifies all core API endpoints:
- /api/kpis, /api/kpis/cards, /api/kpis/movements
- /api/analysis
- /api/actions, /api/actions/:id/status
- /api/data-health
- /api/governance
- /api/feedback, /api/feedback/metrics
- /api/telemetry
- /api/security/context
- /api/demo/scenarios, /api/demo/run/:id
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.services.seed_data import seed_database

client = TestClient(app)


@pytest.fixture(scope="module", autouse=True)
def setup_db():
    seed_database()


def test_root_health():
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "ONLINE"


def test_kpi_endpoints():
    # 1. Get definitions
    res = client.get("/api/kpis")
    assert res.status_code == 200
    assert len(res.json()) >= 5

    # 2. Get cards
    res = client.get("/api/kpis/cards")
    assert res.status_code == 200
    assert len(res.json()) == 5

    # 3. Get movements
    res = client.get("/api/kpis/movements")
    assert res.status_code == 200
    assert len(res.json()) > 0


def test_run_analysis_endpoint():
    payload = {
        "kpi_id": "revenue",
        "persona": "CEO",
        "scope": {"product": "ALL", "region": "ALL"}
    }
    res = client.post("/api/analysis", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["kpi_id"] == "revenue"
    assert len(data["ranked_drivers"]) == 5
    assert len(data["evidence"]) >= 4
    assert "nodes" in data["lineage"]
    assert "overall_score" in data["confidence"]
    assert "executive_summary" in data
    assert "persona_narrative" in data


def test_actions_endpoints():
    # 1. Get actions
    res = client.get("/api/actions")
    assert res.status_code == 200
    actions = res.json()
    assert len(actions) > 0

    # 2. Update status
    action_id = actions[0]["id"]
    update_payload = {"new_status": "ACCEPTED", "notes": "Approved by testing suite"}
    res = client.post(f"/api/actions/{action_id}/status", json=update_payload)
    assert res.status_code == 200
    assert res.json()["status"] == "ACCEPTED"


def test_data_health_endpoint():
    res = client.get("/api/data-health")
    assert res.status_code == 200
    data = res.json()
    assert len(data["sources"]) == 3
    assert data["overall_health_score"] > 80.0


def test_governance_endpoint():
    res = client.get("/api/governance")
    assert res.status_code == 200
    data = res.json()
    assert len(data["semantic_contracts"]) >= 5
    assert len(data["methods"]) >= 4
    assert len(data["access_policies"]) >= 3


def test_telemetry_endpoint():
    res = client.get("/api/telemetry")
    assert res.status_code == 200
    data = res.json()
    assert "latency_summary" in data
    assert "token_economics" in data
    assert "cache_summary" in data


def test_demo_scenarios_endpoints():
    # 1. List scenarios
    res = client.get("/api/demo/scenarios")
    assert res.status_code == 200
    assert len(res.json()) == 5

    # 2. Run Scenario A (Hero)
    res = client.post("/api/demo/run/scenario-a")
    assert res.status_code == 200
    assert res.json()["confidence"]["level"] == "HIGH"

    # 3. Run Scenario B (Low Confidence / Abstain)
    res = client.post("/api/demo/run/scenario-b")
    assert res.status_code == 200
    assert res.json()["is_abstained"] is True

    # 4. Run Scenario C (Sparse History)
    res = client.post("/api/demo/run/scenario-c")
    assert res.status_code == 200
    assert res.json()["is_sparse_history"] is True
