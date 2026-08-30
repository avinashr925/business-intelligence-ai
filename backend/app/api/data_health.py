"""
Data Health & Freshness API Endpoints
"""
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.services.reconciliation import ReconciliationService
from app.schemas.data_health import DataHealthOverviewResponse

router = APIRouter(prefix="/data-health", tags=["Data Health"])


@router.get("", response_model=DataHealthOverviewResponse)
def get_data_health_and_freshness(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """
    Returns live freshness SLAs, completeness scores, and quality check logs across all 3 heterogeneous sources.
    """
    return ReconciliationService.get_data_health_overview(db)
