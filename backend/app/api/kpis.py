"""
KPI Endpoints
Provides governed KPI contracts, real-time KPI overview cards, and material movements.
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from app.core.utils import utc_now, timedelta
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import get_current_user
from app.services.semantic_layer import SemanticLayerService
from app.services.materiality_engine import MaterialityEngine
from app.schemas.kpi import KpiDefinitionResponse, KpiCardData, MaterialMovementItem

router = APIRouter(prefix="/kpis", tags=["KPIs"])


@router.get("", response_model=List[KpiDefinitionResponse])
def get_all_kpi_definitions(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns all governed KPI semantic contracts."""
    return SemanticLayerService.get_kpi_definitions(db)


@router.get("/cards", response_model=List[KpiCardData])
def get_kpi_overview_cards(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns real-time KPI summary cards comparing current vs previous 7 days."""
    return SemanticLayerService.get_overview_kpi_cards(db)


@router.get("/movements", response_model=List[MaterialMovementItem])
def get_material_movements(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns prioritized feed of material and anomalous KPI movements."""
    return MaterialityEngine.get_material_movements_feed(db)


@router.get("/{kpi_id}", response_model=KpiDefinitionResponse)
def get_kpi_definition(
    kpi_id: str,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Returns a specific governed KPI contract."""
    kpi_def = SemanticLayerService.get_kpi_definition_by_id(db, kpi_id)
    if not kpi_def:
        raise HTTPException(status_code=404, detail=f"KPI '{kpi_id}' not found.")
    return kpi_def


@router.get("/{kpi_id}/movement")
def get_kpi_movement_analysis(
    kpi_id: str,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Computes materiality evaluation and Z-score for a given KPI."""
    now = utc_now()
    current_start = now - timedelta(days=7)
    return MaterialityEngine.evaluate_kpi_materiality(db, kpi_id, current_start, now)
