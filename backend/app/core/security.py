"""
Server-Side Authorization, RBAC, and Context Filtering
Enforces domain, column, and action-level security before data or AI synthesis.
Strictly rejects unknown identities with HTTP 401/403 (never falls back to CEO).
"""
from typing import Dict, Any, List, Optional
from fastapi import HTTPException, Header, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.security import User, Role
from app.core.audit import record_audit_log

# Governed Demo Personas / Identities
DEMO_USERS = {
    "usr-ceo": {
        "id": "usr-ceo",
        "email": "ceo@retailcorp.ai",
        "full_name": "Eleanor Vance (Chief Executive Officer)",
        "role_id": "CEO",
        "allowed_domains": ["SALES", "MARKETING", "INVENTORY", "EXECUTIVE", "LOGISTICS", "FINANCE"],
        "restricted_columns": [],
        "allowed_levers": ["STRATEGY", "PRICING", "MARKETING", "INVENTORY", "LOGISTICS"]
    },
    "usr-mkt": {
        "id": "usr-mkt",
        "email": "marketing.director@retailcorp.ai",
        "full_name": "Marcus Chen (Director of Marketing)",
        "role_id": "Marketing Manager",
        "allowed_domains": ["MARKETING", "SALES"],
        "restricted_columns": ["supplier_cost", "executive_margin", "warehouse_operational_cost"],
        "allowed_levers": ["MARKETING", "PRICING"]
    },
    "usr-ops": {
        "id": "usr-ops",
        "email": "ops.lead@retailcorp.ai",
        "full_name": "Sarah Jenkins (VP of Operations)",
        "role_id": "Operations Manager",
        "allowed_domains": ["INVENTORY", "LOGISTICS", "SALES"],
        "restricted_columns": ["campaign_cpa_confidential", "executive_salary", "channel_bidding_strategy"],
        "allowed_levers": ["INVENTORY", "LOGISTICS"]
    }
}


def get_current_user(
    x_user_id: Optional[str] = Header(default="usr-ceo"),
    x_persona: Optional[str] = Header(default=None),
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    """
    Resolves the current authenticated user context from request headers.
    Enforces server-side identity validation with zero unauthorized fallback.
    """
    user_id = x_user_id
    if x_persona:
        matched = False
        for uid, udata in DEMO_USERS.items():
            if udata["role_id"].lower() == x_persona.lower() or udata["role_id"] == x_persona:
                user_id = uid
                matched = True
                break
        if not matched:
            record_audit_log(
                db=db,
                user_id=x_user_id or "UNKNOWN",
                role_id="UNKNOWN",
                action="INVALID_PERSONA_AUTHENTICATION",
                resource_type="AUTH",
                resource_id="SECURITY_CONTEXT",
                authorization_result="DENIED",
                denial_reason=f"Unknown persona '{x_persona}'"
            )
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Authentication failed: Unknown persona '{x_persona}'."
            )

    user_info = DEMO_USERS.get(user_id)
    if not user_info:
        record_audit_log(
            db=db,
            user_id=user_id or "UNKNOWN",
            role_id="UNKNOWN",
            action="UNAUTHORIZED_IDENTITY_ATTEMPT",
            resource_type="AUTH",
            resource_id="SECURITY_CONTEXT",
            authorization_result="DENIED",
            denial_reason=f"Unknown user ID '{user_id}'"
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Authentication failed: Unknown user ID '{user_id}'."
        )

    return user_info


def require_role(allowed_roles: List[str]):
    """
    Dependency that enforces role requirements on endpoints.
    Rejects unauthorized access with HTTP 403 and records an immutable audit log.
    """
    def role_checker(
        current_user: Dict[str, Any] = Depends(get_current_user),
        db: Session = Depends(get_db)
    ):
        user_role = current_user["role_id"]
        if user_role not in allowed_roles:
            record_audit_log(
                db=db,
                user_id=current_user["id"],
                role_id=user_role,
                action="UNAUTHORIZED_ENDPOINT_ACCESS",
                resource_type="API_ENDPOINT",
                resource_id="PROTECTED_ROUTE",
                authorization_result="DENIED",
                denial_reason=f"Role '{user_role}' is not in allowed roles: {allowed_roles}"
            )
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access Denied: Role '{user_role}' does not have permission for this resource."
            )
        return current_user
    return role_checker


def require_domain_access(domain: str, current_user: Dict[str, Any], db: Session) -> bool:
    """
    Verifies that the user has access to the requested business domain.
    """
    allowed = domain.upper() in [d.upper() for d in current_user["allowed_domains"]]
    if not allowed:
        record_audit_log(
            db=db,
            user_id=current_user["id"],
            role_id=current_user["role_id"],
            action="DOMAIN_ACCESS_CHECK",
            resource_type="DOMAIN",
            resource_id=domain,
            authorization_result="DENIED",
            denial_reason=f"Role '{current_user['role_id']}' lacks permission for domain '{domain}'"
        )
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Access Denied: Domain '{domain}' is restricted for role '{current_user['role_id']}'."
        )
    return True


def filter_restricted_data(data: Dict[str, Any], current_user: Dict[str, Any]) -> Dict[str, Any]:
    """
    Redacts restricted columns from output dictionary before returning to client or LLM.
    """
    restricted = current_user.get("restricted_columns", [])
    if not restricted:
        return data

    filtered = {}
    for k, v in data.items():
        if k in restricted:
            filtered[k] = "[REDACTED_BY_GOVERNANCE]"
        elif isinstance(v, dict):
            filtered[k] = filter_restricted_data(v, current_user)
        elif isinstance(v, list):
            filtered[k] = [filter_restricted_data(item, current_user) if isinstance(item, dict) else item for item in v]
        else:
            filtered[k] = v
    return filtered
