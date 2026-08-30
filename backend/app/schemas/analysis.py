"""
Pydantic Schemas for Intelligence Analysis, Multi-Factor Drivers, Evidence, Confidence, and Lineage
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, Field


class AnalysisRequest(BaseModel):
    kpi_id: str = "revenue"
    persona: str = "CEO"  # CEO, Marketing Manager, Operations Manager
    scope: Optional[Dict[str, str]] = Field(default_factory=lambda: {"product": "ALL", "region": "ALL"})
    scenario_override: Optional[str] = None  # None, "HERO", "LOW_CONFIDENCE", "SPARSE_HISTORY"


class DriverContributionItem(BaseModel):
    driver_name: str  # Volume, Price, Mix, Marketing, Inventory, Seasonality
    driver_category: str
    contribution_pct: float  # e.g. -5.2%
    contribution_absolute: float
    rank: int
    direction: str  # NEGATIVE, POSITIVE, NEUTRAL
    analytical_method: str
    is_dominant: bool
    description: str


class EvidenceItem(BaseModel):
    evidence_id: str
    metric_name: str
    dimension_name: str
    dimension_value: str
    before_value: float
    after_value: float
    absolute_change: float
    percentage_change: float
    contribution_pct: Optional[float] = None
    source_system: str
    source_timestamp: datetime
    freshness_status: str
    analytical_method: str
    confidence_score: float
    lineage_path: List[str]


class LineageNodeItem(BaseModel):
    node_key: str
    label: str
    node_type: str  # SOURCE, METRIC, DIMENSION, DRIVER, KPI
    metadata: Optional[Dict[str, Any]] = None


class LineageEdgeItem(BaseModel):
    source: str
    target: str
    label: str
    weight: Optional[float] = None


class LineageGraph(BaseModel):
    nodes: List[LineageNodeItem]
    edges: List[LineageEdgeItem]


class ConfidenceBreakdown(BaseModel):
    overall_score: float
    level: str  # HIGH, MEDIUM, LOW
    completeness_score: float
    freshness_score: float
    statistical_strength: float
    historical_support: float
    contradiction_penalty: float
    reduction_reasons: List[str]
    is_sufficient: bool


class DrilldownLevel(BaseModel):
    dimension: str
    value: str
    impact_pct: float
    impact_absolute: float
    status: str
    details: str
    children: Optional[List["DrilldownLevel"]] = None


class AnalysisResponse(BaseModel):
    analysis_id: str
    kpi_id: str
    kpi_name: str
    timestamp: datetime
    persona: str
    scope: Dict[str, str]

    # Quantitative Truth
    current_value: float
    previous_value: float
    absolute_change: float
    percentage_change: float
    formatted_current: str
    formatted_previous: str
    formatted_change: str
    z_score: float
    is_material: bool
    is_anomaly: bool
    materiality_priority: str

    # Drivers & Contributions
    ranked_drivers: List[DriverContributionItem]
    decomposition_reconciled: bool
    reconciliation_residual_pct: float

    # Hierarchical Drilldown
    drilldown_path: List[DrilldownLevel]

    # Traceable Evidence & Lineage
    evidence: List[EvidenceItem]
    lineage: LineageGraph

    # Confidence & Abstention
    confidence: ConfidenceBreakdown
    is_abstained: bool
    abstention_reason: Optional[str] = None
    recommended_data_next_step: Optional[str] = None
    
    # Sparse History Handling
    is_sparse_history: bool = False
    sparse_history_notes: Optional[str] = None

    # Narrative Synthesis (LLM or Deterministic Fallback)
    executive_summary: str
    persona_narrative: str
    is_llm_generated: bool
    llm_model: Optional[str] = None
    generation_method: str  # "GEMINI_3_7_FLASH_SYNTHESIS" or "DETERMINISTIC_FALLBACK_ENGINE"

    # Explainability Pipeline Steps
    pipeline_execution_steps: List[str]
