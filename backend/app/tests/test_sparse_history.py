"""
Automated Tests for Sparse History / New KPI Handling
"""
import pytest
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.services.confidence_engine import ConfidenceEngine


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_sparse_history_detection(db):
    conf = ConfidenceEngine.evaluate_confidence(db, "revenue", scenario_override="SPARSE_HISTORY", is_sparse_history=True)
    assert conf["historical_support"] <= 50.0  # Reduced due to 18-day vs 60-day baseline
    assert conf["level"] == "MEDIUM"
    assert any("Sparse history detected" in r for r in conf["reduction_reasons"])
