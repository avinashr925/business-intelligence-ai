"""
Immutable Audit Logging Service
Logs all security, KPI analysis, and action decisions.
"""
from typing import Optional, Dict, Any
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy.orm import Session
from app.models.security import AuditLog


def record_audit_log(
    db: Session,
    user_id: str,
    role_id: str,
    action: str,
    resource_type: str,
    resource_id: Optional[str] = None,
    scope: Optional[Dict[str, Any]] = None,
    authorization_result: str = "ALLOWED",
    denial_reason: Optional[str] = None,
    is_llm_used: bool = False,
    ip_address: str = "127.0.0.1"
) -> AuditLog:
    """
    Appends an immutable audit log record to the database.
    """
    log_entry = AuditLog(
        timestamp=utc_now(),
        user_id=user_id,
        role_id=role_id,
        action=action,
        resource_type=resource_type,
        resource_id=resource_id,
        scope=scope,
        authorization_result=authorization_result,
        denial_reason=denial_reason,
        is_llm_used=is_llm_used,
        ip_address=ip_address
    )
    db.add(log_entry)
    db.commit()
    db.refresh(log_entry)
    return log_entry
