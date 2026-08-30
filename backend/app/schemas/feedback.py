"""
Pydantic Schemas for Feedback and Evaluation Metrics
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


class FeedbackSubmitRequest(BaseModel):
    target_type: str = "INSIGHT"  # INSIGHT, RECOMMENDATION, DRIVER_RANKING
    target_id: str  # analysis_id or action_id
    is_positive: bool  # True = helpful/upvote, False = downvote
    issue_category: Optional[str] = None  # WRONG_DRIVER, MISSING_EVIDENCE, BAD_DATA, BAD_ACTION, MISSING_CONTEXT, OTHER
    comments: Optional[str] = None


class FeedbackItem(BaseModel):
    id: str
    target_type: str
    target_id: str
    user_id: str
    user_role: str
    is_positive: bool
    issue_category: Optional[str] = None
    comments: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class EvaluationMetricsResponse(BaseModel):
    total_feedback_count: int
    driver_accuracy_pct: float
    recommendation_acceptance_pct: float
    false_positive_rate_pct: float
    abstention_quality_pct: float
    usefulness_score_pct: float
    positive_feedback_count: int
    negative_feedback_count: int
    top_issue_categories: Dict[str, int]
    recent_feedback: List[FeedbackItem]
    rule_adaptation_status: str
