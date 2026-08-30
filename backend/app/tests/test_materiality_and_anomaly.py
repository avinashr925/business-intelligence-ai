"""
Automated Tests for Materiality and Statistical Anomaly Detection Engine
"""
import pytest
from datetime import datetime
from app.core.utils import utc_now, timedelta
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.services.materiality_engine import MaterialityEngine


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_revenue_materiality_detection(db):
    now = utc_now()
    eval_res = MaterialityEngine.evaluate_kpi_materiality(db, "revenue", now - timedelta(days=7), now)
    
    assert "current_value" in eval_res
    assert "previous_value" in eval_res
    assert "percentage_change" in eval_res
    assert "z_score" in eval_res
    assert "priority" in eval_res
    
    # In seeded data, Revenue experiences material drop of ~ -8.7%
    assert eval_res["is_material"] is True
    assert eval_res["priority"] in ["CRITICAL", "HIGH"]


def test_material_movements_feed(db):
    movements = MaterialityEngine.get_material_movements_feed(db)
    assert len(movements) > 0
    kpi_ids = [m["kpi_id"] for m in movements]
    assert "revenue" in kpi_ids
    assert movements[0]["priority"] in ["CRITICAL", "HIGH"]
