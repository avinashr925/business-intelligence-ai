"""
Automated Tests for Confidence Scoring, Contradiction Detection, and Abstention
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


def test_standard_high_confidence(db):
    conf = ConfidenceEngine.evaluate_confidence(db, "revenue")
    assert conf["overall_score"] >= 80.0
    assert conf["level"] == "HIGH"
    assert conf["is_sufficient"] is True
    assert conf["is_abstained"] is False


def test_low_confidence_and_abstention_trigger(db):
    conf = ConfidenceEngine.evaluate_confidence(db, "revenue", scenario_override="LOW_CONFIDENCE")
    assert conf["overall_score"] < 50.0
    assert conf["level"] == "LOW"
    assert conf["is_sufficient"] is False
    assert conf["is_abstained"] is True
    assert conf["contradiction_penalty"] > 0
    assert "CONTRADICTION DETECTED" in " ".join(conf["reduction_reasons"])
    assert conf["abstention_reason"] is not None
