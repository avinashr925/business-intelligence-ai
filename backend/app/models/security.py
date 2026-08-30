"""
Database Models for Security, Role-Based Access Control (RBAC), and Audit Logs
"""
from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Boolean, JSON, Text
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String(50), primary_key=True)  # e.g. 'usr-ceo', 'usr-mkt', 'usr-ops'
    email = Column(String(100), unique=True, nullable=False)
    full_name = Column(String(100), nullable=False)
    role_id = Column(String(50), nullable=False)  # CEO, Marketing Manager, Operations Manager
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class Role(Base):
    __tablename__ = "roles"

    id = Column(String(50), primary_key=True)  # CEO, Marketing Manager, Operations Manager
    name = Column(String(100), nullable=False)
    description = Column(String(255), nullable=False)
    allowed_domains = Column(JSON, nullable=False)  # ['SALES', 'MARKETING', 'INVENTORY', 'EXECUTIVE', 'LOGISTICS']
    restricted_columns = Column(JSON, nullable=False)  # ['supplier_cost', 'executive_margin', ...]
    allowed_levers = Column(JSON, nullable=False)  # list of lever categories or ids


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    user_id = Column(String(50), nullable=False)
    role_id = Column(String(50), nullable=False)
    action = Column(String(100), nullable=False)  # VIEW_KPI, RUN_ANALYSIS, EXECUTE_ACTION, ACCESS_RESTRICTED_DATA
    resource_type = Column(String(50), nullable=False)  # KPI, ANALYSIS, ACTION, DATA_SOURCE
    resource_id = Column(String(100), nullable=True)
    scope = Column(JSON, nullable=True)
    authorization_result = Column(String(20), nullable=False)  # ALLOWED, DENIED
    denial_reason = Column(String(255), nullable=True)
    is_llm_used = Column(Boolean, default=False)
    ip_address = Column(String(50), default="127.0.0.1")
