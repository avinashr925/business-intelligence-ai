"""
Database Models for Analysis Runs, Multi-Factor Contributions, Evidence, Lineage, and Confidence
"""
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey, JSON, Text
from app.database import Base


class AnalysisRun(Base):
    __tablename__ = "analysis_runs"

    id = Column(String(50), primary_key=True)  # UUID or deterministic run id like 'run-hero-001'
    kpi_id = Column(String(50), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    scope = Column(JSON, nullable=False)  # e.g. {"product": "ALL", "region": "ALL"}
    persona = Column(String(50), nullable=False)  # CEO, Marketing Manager, Operations Manager
    
    # Materiality & Quantitative Truth
    current_value = Column(Float, nullable=False)
    previous_value = Column(Float, nullable=False)
    absolute_change = Column(Float, nullable=False)
    percentage_change = Column(Float, nullable=False)
    z_score = Column(Float, nullable=False)
    is_material = Column(Boolean, default=False)
    is_anomaly = Column(Boolean, default=False)
    materiality_priority = Column(String(20), default="MEDIUM")  # CRITICAL, HIGH, MEDIUM, LOW

    # Confidence & Abstention
    confidence_score = Column(Float, nullable=False)
    confidence_level = Column(String(20), nullable=False)  # HIGH, MEDIUM, LOW
    is_abstained = Column(Boolean, default=False)
    abstention_reason = Column(Text, nullable=True)
    is_sparse_history = Column(Boolean, default=False)
    sparse_history_notes = Column(Text, nullable=True)

    # Narrative Output (from LLM or Fallback Engine)
    executive_summary = Column(Text, nullable=False)
    persona_narrative = Column(Text, nullable=False)
    is_llm_generated = Column(Boolean, default=False)
    llm_model = Column(String(50), nullable=True)

    # Telemetry Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)


class AnalysisDriver(Base):
    __tablename__ = "analysis_drivers"

    id = Column(Integer, primary_key=True, autoincrement=True)
    analysis_id = Column(String(50), ForeignKey("analysis_runs.id"), nullable=False)
    driver_name = Column(String(100), nullable=False)  # Volume, Price, Mix, Marketing, Inventory, Seasonality
    driver_category = Column(String(50), nullable=False)
    contribution_pct = Column(Float, nullable=False)  # e.g. -5.2%
    contribution_absolute = Column(Float, nullable=False)
    rank = Column(Integer, nullable=False)
    direction = Column(String(20), nullable=False)  # NEGATIVE, POSITIVE, NEUTRAL
    analytical_method = Column(String(100), nullable=False)
    is_dominant = Column(Boolean, default=False)


class AnalysisEvidence(Base):
    __tablename__ = "analysis_evidence"

    id = Column(String(50), primary_key=True)  # e.g. 'evi-vol-01'
    analysis_id = Column(String(50), ForeignKey("analysis_runs.id"), nullable=False)
    driver_id = Column(Integer, nullable=True)
    metric_name = Column(String(100), nullable=False)
    dimension_name = Column(String(50), nullable=False)
    dimension_value = Column(String(100), nullable=False)
    before_value = Column(Float, nullable=False)
    after_value = Column(Float, nullable=False)
    absolute_change = Column(Float, nullable=False)
    percentage_change = Column(Float, nullable=False)
    contribution_pct = Column(Float, nullable=True)
    
    # Source & Provenance
    source_system = Column(String(100), nullable=False)
    source_timestamp = Column(DateTime, nullable=False)
    freshness_status = Column(String(20), nullable=False)
    analytical_method = Column(String(100), nullable=False)
    confidence_score = Column(Float, nullable=False)
    lineage_path = Column(JSON, nullable=False)


class LineageNode(Base):
    __tablename__ = "lineage_nodes"

    id = Column(String(50), primary_key=True)
    analysis_id = Column(String(50), ForeignKey("analysis_runs.id"), nullable=False)
    node_key = Column(String(100), nullable=False)
    label = Column(String(100), nullable=False)
    node_type = Column(String(50), nullable=False)  # SOURCE, METRIC, DIMENSION, DRIVER, KPI
    metadata_json = Column(JSON, nullable=True)


class LineageEdge(Base):
    __tablename__ = "lineage_edges"

    id = Column(Integer, primary_key=True, autoincrement=True)
    analysis_id = Column(String(50), ForeignKey("analysis_runs.id"), nullable=False)
    source_node_key = Column(String(100), nullable=False)
    target_node_key = Column(String(100), nullable=False)
    relationship_label = Column(String(100), nullable=False)
    contribution_weight = Column(Float, nullable=True)
