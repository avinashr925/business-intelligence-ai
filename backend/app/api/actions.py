"""
Governed Actions API Endpoints
"""
from typing import List, Dict, Any, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.core.audit import record_audit_log
from app.services.action_engine import ActionEngine
from app.models.actions import BusinessLever
from app.schemas.actions import RecommendedActionSchema, BusinessLeverSchema, ActionStatusUpdateRequest

router = APIRouter(prefix="/actions", tags=["Actions"])


@router.get("", response_model=List[RecommendedActionSchema])
def get_all_recommended_actions(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns all governed recommended actions filtered by role permissions."""
    return ActionEngine.get_all_actions(db, current_user=current_user)


@router.get("/levers", response_model=List[BusinessLeverSchema])
def get_business_levers(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns all governed business levers and decision rights."""
    return db.query(BusinessLever).all()


@router.post("/{action_id}/status", response_model=RecommendedActionSchema)
def update_action_lifecycle_status(
    action_id: str,
    req: ActionStatusUpdateRequest,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Updates the status of a recommended action (ACCEPTED, IN_PROGRESS, COMPLETED, REJECTED).
    Enforces decision rights and records audit logging.
    """
    try:
        updated_action = ActionEngine.update_action_status(
            db=db,
            action_id=action_id,
            new_status=req.new_status,
            user_id=current_user["id"],
            user_role=current_user["role_id"],
            notes=req.notes,
            rejection_reason=req.rejection_reason
        )

        record_audit_log(
            db=db,
            user_id=current_user["id"],
            role_id=current_user["role_id"],
            action=f"ACTION_STATUS_CHANGE_TO_{req.new_status}",
            resource_type="ACTION",
            resource_id=action_id,
            authorization_result="ALLOWED"
        )
        return updated_action
    except PermissionError as e:
        record_audit_log(
            db=db,
            user_id=current_user["id"],
            role_id=current_user["role_id"],
            action="UNAUTHORIZED_ACTION_MODIFICATION",
            resource_type="ACTION",
            resource_id=action_id,
            authorization_result="DENIED",
            denial_reason=str(e)
        )
        raise HTTPException(status_code=403, detail=str(e))
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
