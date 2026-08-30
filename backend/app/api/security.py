"""
Security & RBAC API Endpoints
"""
from typing import Dict, Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user, require_role, DEMO_USERS
from app.models.security import Role
from app.schemas.security import RoleResponse

router = APIRouter(prefix="/security", tags=["Security"])


@router.get("/context")
def get_security_context(
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns the authenticated user, role, domain permissions, and restricted columns."""
    return {
        "current_user": {
            "id": current_user["id"],
            "email": current_user["email"],
            "full_name": current_user["full_name"],
            "role_id": current_user["role_id"],
            "is_active": True
        },
        "allowed_domains": current_user["allowed_domains"],
        "restricted_columns": current_user["restricted_columns"],
        "allowed_levers": current_user["allowed_levers"],
        "available_personas": ["CEO", "Marketing Manager", "Operations Manager"],
        "demo_users": list(DEMO_USERS.values())
    }


@router.get("/roles", response_model=List[RoleResponse])
def get_roles(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns all governed role definitions."""
    return db.query(Role).all()


@router.get("/test-restricted-ops")
def test_restricted_operations_endpoint(
    current_user: Dict[str, Any] = Depends(require_role(["Operations Manager", "CEO"]))
):
    """
    Demonstrates Server-Side Authorization for Operations/Supply-Chain.
    Rejects Marketing Manager with HTTP 403 Forbidden and records an audit log.
    """
    return {
        "status": "AUTHORIZED",
        "message": f"Welcome {current_user['full_name']}. You have granted access to confidential Supply Chain & Warehouse operations data.",
        "confidential_data": {
            "wh02_security_clearance": "ALPHA-LOGISTICS",
            "emergency_air_freight_budget_remaining": "$180,000"
        }
    }


@router.get("/test-restricted-mkt")
def test_restricted_marketing_endpoint(
    current_user: Dict[str, Any] = Depends(require_role(["Marketing Manager", "CEO"]))
):
    """
    Demonstrates Server-Side Authorization for Marketing Strategies.
    Rejects Operations Manager with HTTP 403 Forbidden and records an audit log.
    """
    return {
        "status": "AUTHORIZED",
        "message": f"Welcome {current_user['full_name']}. You have granted access to confidential Bidding and Growth strategies.",
        "confidential_data": {
            "google_pmax_target_cpa": "$42.50",
            "confidential_q4_acquisition_budget": "$650,000"
        }
    }
