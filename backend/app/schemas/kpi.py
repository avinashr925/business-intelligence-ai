"""
Pydantic Schemas for Governed KPIs and Semantic Contracts
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


class KpiDefinitionBase(BaseModel):
    id: str
    name: str
    display_name: str
    definition: str
    formula: str
    source_systems: List[str]
    grain: str
    dimensions: List[str]
    hierarchy: List[str]
    known_drivers: List[str]
    materiality_threshold_pct: float
    statistical_threshold_z: float
    freshness_sla_minutes: int
    allowed_roles: List[str]
    sensitivity_level: str
    calculation_method: str
    lineage_mapping: Optional[Dict[str, Any]] = None


class KpiDefinitionResponse(KpiDefinitionBase):
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class KpiSnapshotResponse(BaseModel):
    id: int
    kpi_id: str
    timestamp: datetime
    current_value: float
    previous_value: float
    absolute_change: float
    percentage_change: float
    rolling_mean_7d: Optional[float] = None
    rolling_std_7d: Optional[float] = None
    rolling_mean_30d: Optional[float] = None
    rolling_std_30d: Optional[float] = None
    z_score: Optional[float] = None
    is_material: bool
    is_anomaly: bool

    model_config = ConfigDict(from_attributes=True)


class KpiCardData(BaseModel):
    id: str
    name: str
    display_name: str
    current_value: float
    previous_value: float
    absolute_change: float
    percentage_change: float
    formatted_current: str
    formatted_previous: str
    formatted_change: str
    trend: str  # UP, DOWN, FLAT
    status: str  # HEALTHY, WARNING, CRITICAL
    is_material: bool
    is_anomaly: bool
    sparkline_data: List[float]
    formula: str
    grain: str


class MaterialMovementItem(BaseModel):
    kpi_id: str
    kpi_name: str
    current_value: float
    previous_value: float
    percentage_change: float
    formatted_change: str
    priority: str  # CRITICAL, HIGH, MEDIUM, LOW
    primary_driver_summary: str
    detected_at: datetime
    is_anomaly: bool
    z_score: float
