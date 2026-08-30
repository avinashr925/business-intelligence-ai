"""
Database Models for User Feedback, Evaluation Loop, and Rule Refinement
"""
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, JSON, Text
from app.database import Base


class FeedbackRecord(Base):
    __tablename__ = "feedback_records"

    id = Column(String(50), primary_key=True)  # e.g. 'fb-001'
    target_type = Column(String(50), nullable=False)  # INSIGHT, RECOMMENDATION, DRIVER_RANKING
    target_id = Column(String(50), nullable=False, index=True)  # analysis_id or action_id
    user_id = Column(String(50), nullable=False)
    user_role = Column(String(50), nullable=False)
    is_positive = Column(Boolean, nullable=False)  # True = helpful/thumbs-up, False = thumbs-down
    issue_category = Column(String(50), nullable=True)  # WRONG_DRIVER, MISSING_EVIDENCE, BAD_DATA, BAD_ACTION, MISSING_CONTEXT, OTHER
    comments = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utc_now)


class EvaluationMetricSnapshot(Base):
    __tablename__ = "evaluation_metric_snapshots"

    id = Column(Integer, primary_key=True, autoincrement=True)
    timestamp = Column(DateTime, default=utc_now)
    total_feedback_count = Column(Integer, default=0)
    driver_accuracy_pct = Column(Float, default=95.0)
    recommendation_acceptance_pct = Column(Float, default=88.0)
    false_positive_rate_pct = Column(Float, default=4.0)
    abstention_quality_pct = Column(Float, default=98.0)
    usefulness_score_pct = Column(Float, default=92.0)
    active_weight_adjustments = Column(JSON, nullable=True)
