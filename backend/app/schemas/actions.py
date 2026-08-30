"""
Pydantic Schemas for Governed Business Levers and Recommended Actions
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class BusinessLeverSchema(BaseModel):
    id: str
    name: str
    category: str
    description: str
    primary_owner_role: str
    allowed_roles: List[str]
    default_lead_time_days: int
    impact_confidence_level: str


class RecommendedActionSchema(BaseModel):
    id: str
    analysis_id: str
    driver_name: str
    lever_id: str
    title: str
    description: str
    owner_role: str
    priority: str
    expected_impact_kpi: str
    expected_impact_pct: Optional[float] = None
    expected_impact_absolute: Optional[float] = None
    impact_confidence: Optional[float] = None
    impact_methodology: str
    status: str  # RECOMMENDED, ACCEPTED, IN_PROGRESS, COMPLETED, REJECTED
    monitoring_metric: str
    monitoring_target: str
    rejection_reason: Optional[str] = None
    accepted_by: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ActionStatusUpdateRequest(BaseModel):
    new_status: str  # ACCEPTED, IN_PROGRESS, COMPLETED, REJECTED
    notes: Optional[str] = None
    rejection_reason: Optional[str] = None
