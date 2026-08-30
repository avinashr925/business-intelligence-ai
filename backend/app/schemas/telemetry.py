"""
Pydantic Schemas for Runtime Telemetry, Token Economics, and Latency Monitoring
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class TelemetrySpanItem(BaseModel):
    id: str
    analysis_id: Optional[str] = None
    endpoint: str
    timestamp: datetime
    total_latency_ms: float
    sql_latency_ms: float
    analytics_latency_ms: float
    retrieval_latency_ms: float
    llm_latency_ms: float
    llm_call_count: int
    model_name: Optional[str] = None
    input_tokens: int
    output_tokens: int
    total_tokens: int
    estimated_cost_usd: float
    is_cache_hit: bool

    model_config = ConfigDict(from_attributes=True)


class LatencyBreakdownSummary(BaseModel):
    p50_total_ms: float
    p95_total_ms: float
    avg_sql_ms: float
    avg_analytics_ms: float
    avg_llm_ms: float


class TokenEconomicsSummary(BaseModel):
    total_input_tokens: int
    total_output_tokens: int
    total_tokens: int
    total_estimated_cost_usd: float
    model_name: str
    input_price_per_m: float
    output_price_per_m: float
    cost_per_analysis_avg_usd: float


class CacheMetricsSummary(BaseModel):
    total_requests: int
    cache_hits: int
    cache_misses: int
    cache_hit_rate_pct: float


class TelemetryOverviewResponse(BaseModel):
    latency_summary: LatencyBreakdownSummary
    token_economics: TokenEconomicsSummary
    cache_summary: CacheMetricsSummary
    recent_spans: List[TelemetrySpanItem]
