"""
Telemetry & Token Economics API Endpoints
"""
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.services.telemetry_service import TelemetryService
from app.schemas.telemetry import TelemetryOverviewResponse

router = APIRouter(prefix="/telemetry", tags=["Telemetry"])


@router.get("", response_model=TelemetryOverviewResponse)
def get_runtime_telemetry(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Returns live latency metrics (P50, P95, SQL vs Analytics vs LLM), token usages, and dollar cost estimates.
    """
    return TelemetryService.get_telemetry_overview(db)
