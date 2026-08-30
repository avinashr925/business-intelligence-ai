"""
Database Models for Runtime Telemetry, LLM Economics, Token Usage, and Caching
"""
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, JSON
from app.database import Base


class TelemetrySpan(Base):
    __tablename__ = "telemetry_spans"

    id = Column(String(50), primary_key=True)  # e.g. 'span-001'
    analysis_id = Column(String(50), nullable=True, index=True)
    endpoint = Column(String(100), nullable=False)
    timestamp = Column(DateTime, default=utc_now, index=True)
    
    # Latencies in milliseconds
    total_latency_ms = Column(Float, nullable=False)
    sql_latency_ms = Column(Float, default=0.0)
    analytics_latency_ms = Column(Float, default=0.0)
    retrieval_latency_ms = Column(Float, default=0.0)
    llm_latency_ms = Column(Float, default=0.0)
    
    # LLM Economics
    llm_call_count = Column(Integer, default=0)
    model_name = Column(String(50), nullable=True)
    input_tokens = Column(Integer, default=0)
    output_tokens = Column(Integer, default=0)
    total_tokens = Column(Integer, default=0)
    estimated_cost_usd = Column(Float, default=0.0)
    
    # Cache
    is_cache_hit = Column(Boolean, default=False)
    cache_key = Column(String(150), nullable=True)
