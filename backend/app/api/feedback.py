"""
Human Feedback & Learning Loop API Endpoints
"""
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.core.audit import record_audit_log
from app.services.feedback_engine import FeedbackEngine
from app.schemas.feedback import FeedbackSubmitRequest, EvaluationMetricsResponse, FeedbackItem

router = APIRouter(prefix="/feedback", tags=["Feedback"])


@router.post("", response_model=FeedbackItem)
def submit_feedback(
    req: FeedbackSubmitRequest,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Submits user feedback on an insight or action, triggering evaluation metric updates.
    """
    record = FeedbackEngine.submit_feedback(
        db=db,
        target_type=req.target_type,
        target_id=req.target_id,
        user_id=current_user["id"],
        user_role=current_user["role_id"],
        is_positive=req.is_positive,
        issue_category=req.issue_category,
        comments=req.comments
    )

    record_audit_log(
        db=db,
        user_id=current_user["id"],
        role_id=current_user["role_id"],
        action="SUBMIT_FEEDBACK",
        resource_type=req.target_type,
        resource_id=req.target_id,
        authorization_result="ALLOWED"
    )
    return record


@router.get("/metrics", response_model=EvaluationMetricsResponse)
def get_evaluation_metrics(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns live evaluation loop metrics (Driver accuracy %, Action acceptance %, False positive rate %)."""
    return FeedbackEngine.get_evaluation_overview(db)
