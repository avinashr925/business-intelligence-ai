"""
Pydantic Schemas for Security, Users, Roles, and Audit Logs
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class UserResponse(BaseModel):
    id: str
    email: str
    full_name: str
    role_id: str
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class RoleResponse(BaseModel):
    id: str
    name: str
    description: str
    allowed_domains: List[str]
    restricted_columns: List[str]
    allowed_levers: List[str]

    model_config = ConfigDict(from_attributes=True)


class AuditLogItem(BaseModel):
    id: int
    timestamp: datetime
    user_id: str
    role_id: str
    action: str
    resource_type: str
    resource_id: Optional[str] = None
    authorization_result: str
    denial_reason: Optional[str] = None
    is_llm_used: bool

    model_config = ConfigDict(from_attributes=True)


class SecurityContext(BaseModel):
    current_user: UserResponse
    current_role: RoleResponse
    available_personas: List[str]
    session_id: str
