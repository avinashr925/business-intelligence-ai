"""
Automated Tests for Feedback Engine and Evaluation Loop
"""
import pytest
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.services.feedback_engine import FeedbackEngine


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_feedback_submission_and_metric_recalculation(db):
    # Initial state
    initial_metrics = FeedbackEngine.get_evaluation_overview(db)
    initial_count = initial_metrics["total_feedback_count"]

    # Submit a feedback record
    record = FeedbackEngine.submit_feedback(
        db=db,
        target_type="INSIGHT",
        target_id="run-test-01",
        user_id="usr-ceo",
        user_role="CEO",
        is_positive=True,
        comments="Great actionable insight."
    )
    assert record.id is not None

    # Verify updated metrics
    updated_metrics = FeedbackEngine.get_evaluation_overview(db)
    assert updated_metrics["total_feedback_count"] == initial_count + 1
    assert updated_metrics["driver_accuracy_pct"] >= 90.0
