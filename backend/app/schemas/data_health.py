"""
Pydantic Schemas for Data Health, Source Freshness SLAs, and Data Quality Checks
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel


class DataSourceHealthItem(BaseModel):
    source_id: str
    name: str
    grain: str
    refresh_cadence_minutes: int
    freshness_sla_minutes: int
    last_refresh_at: datetime
    minutes_since_refresh: float
    record_count: int
    completeness_score: float
    freshness_status: str  # HEALTHY, WARNING, STALE
    is_sla_breached: bool
    schema_definition: Dict[str, str]


class DataQualityCheckItem(BaseModel):
    id: int
    source_id: str
    check_name: str
    check_type: str
    status: str  # PASSED, WARNING, FAILED
    severity: str
    details: Dict[str, Any]
    executed_at: datetime


class DataHealthOverviewResponse(BaseModel):
    sources: List[DataSourceHealthItem]
    overall_health_score: float
    healthy_sources_count: int
    warning_sources_count: int
    stale_sources_count: int
    quality_checks: List[DataQualityCheckItem]
    reconciliation_status: str
