"""
Database Models for Governed KPI Definitions, Semantic Contracts, and Snapshots
"""
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, JSON
from app.database import Base


class KpiDefinition(Base):
    __tablename__ = "kpi_definitions"

    id = Column(String(50), primary_key=True)  # revenue, units_sold, aov, conversion_rate, fulfillment_rate
    name = Column(String(100), nullable=False)
    display_name = Column(String(100), nullable=False)
    definition = Column(String(500), nullable=False)
    formula = Column(String(200), nullable=False)
    source_systems = Column(JSON, nullable=False)  # list of source tables
    grain = Column(String(100), nullable=False)
    dimensions = Column(JSON, nullable=False)  # list of supported dimensions
    hierarchy = Column(JSON, nullable=False)  # drilldown hierarchy
    known_drivers = Column(JSON, nullable=False)  # known causal/correlational drivers
    materiality_threshold_pct = Column(Float, default=5.0)
    statistical_threshold_z = Column(Float, default=2.0)
    freshness_sla_minutes = Column(Integer, default=30)
    allowed_roles = Column(JSON, nullable=False)  # ['CEO', 'Marketing Manager', 'Operations Manager']
    sensitivity_level = Column(String(20), default="INTERNAL")  # PUBLIC, INTERNAL, CONFIDENTIAL, RESTRICTED
    calculation_method = Column(String(100), nullable=False)
    lineage_mapping = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=utc_now)


class KpiSnapshot(Base):
    __tablename__ = "kpi_snapshots"

    id = Column(Integer, primary_key=True, autoincrement=True)
    kpi_id = Column(String(50), nullable=False, index=True)
    timestamp = Column(DateTime, nullable=False, index=True)
    current_value = Column(Float, nullable=False)
    previous_value = Column(Float, nullable=False)
    absolute_change = Column(Float, nullable=False)
    percentage_change = Column(Float, nullable=False)
    rolling_mean_7d = Column(Float, nullable=True)
    rolling_std_7d = Column(Float, nullable=True)
    rolling_mean_30d = Column(Float, nullable=True)
    rolling_std_30d = Column(Float, nullable=True)
    z_score = Column(Float, nullable=True)
    is_material = Column(Boolean, default=False)
    is_anomaly = Column(Boolean, default=False)
    dimensions_context = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=utc_now)


class KpiRelationship(Base):
    __tablename__ = "kpi_relationships"

    id = Column(Integer, primary_key=True, autoincrement=True)
    parent_kpi_id = Column(String(50), nullable=False)
    child_kpi_id = Column(String(50), nullable=False)
    relationship_type = Column(String(50), nullable=False)  # COMPOSITIONAL, MATHEMATICAL, INFLUENCE
    description = Column(String(255), nullable=False)
    weight = Column(Float, default=1.0)
