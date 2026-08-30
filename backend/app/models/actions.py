"""
Database Models for Business Levers, Decision Rights, and Governed Actions
"""
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, JSON, Text
from app.database import Base


class BusinessLever(Base):
    __tablename__ = "business_levers"

    id = Column(String(50), primary_key=True)  # e.g. 'lever-expedite-replenish'
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)  # INVENTORY, MARKETING, PRICING, LOGISTICS
    description = Column(Text, nullable=False)
    primary_owner_role = Column(String(50), nullable=False)  # Operations Manager, Marketing Manager, CEO
    allowed_roles = Column(JSON, nullable=False)  # list of roles permitted to trigger or accept
    default_lead_time_days = Column(Integer, default=3)
    impact_confidence_level = Column(String(20), default="HIGH")


class RecommendedAction(Base):
    __tablename__ = "recommended_actions"

    id = Column(String(50), primary_key=True)  # e.g. 'act-wh02-expedite'
    analysis_id = Column(String(50), nullable=False, index=True)
    driver_name = Column(String(100), nullable=False)
    lever_id = Column(String(50), nullable=False)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    
    # Ownership & Governance
    owner_role = Column(String(50), nullable=False)  # e.g. "Operations Manager"
    priority = Column(String(20), default="HIGH")  # CRITICAL, HIGH, MEDIUM, LOW
    
    # Impact Estimation (Evidence-Grounded)
    expected_impact_kpi = Column(String(50), nullable=False)
    expected_impact_pct = Column(Float, nullable=True)  # e.g. +3.8%
    expected_impact_absolute = Column(Float, nullable=True)
    impact_confidence = Column(Float, nullable=True)
    impact_methodology = Column(Text, nullable=False)
    
    # Lifecycle & Monitoring
    status = Column(String(30), default="RECOMMENDED")  # RECOMMENDED, ACCEPTED, IN_PROGRESS, COMPLETED, REJECTED
    monitoring_metric = Column(String(100), nullable=False)  # e.g. "WH-02 Daily Stockout Rate"
    monitoring_target = Column(String(100), nullable=False)  # e.g. "< 2% within 72 hours"
    
    rejection_reason = Column(Text, nullable=True)
    accepted_by = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=datetime.utcnow)


class ActionExecutionLog(Base):
    __tablename__ = "action_execution_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    action_id = Column(String(50), nullable=False)
    performed_by_user = Column(String(50), nullable=False)
    performed_by_role = Column(String(50), nullable=False)
    previous_status = Column(String(30), nullable=False)
    new_status = Column(String(30), nullable=False)
    notes = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=utc_now)
