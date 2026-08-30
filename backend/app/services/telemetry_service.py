"""
Telemetry & LLM Economics Service
Instruments live runtime latencies, token counts, pricing calculations, and caching metrics.
Strictly records and aggregates real instrumented execution spans with zero mock fallbacks.
"""
from typing import Dict, Any, List, Optional
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy.orm import Session
import numpy as np
import hashlib
import json

from app.models.telemetry import TelemetrySpan
from app.config import settings

# In-memory computation cache
_ANALYSIS_CACHE: Dict[str, Dict[str, Any]] = {}


class TelemetryService:
    @staticmethod
    def generate_cache_key(kpi_id: str, scope: Optional[Dict[str, Any]] = None, persona: str = "CEO", scenario_override: Optional[str] = None, data_version: Optional[str] = None) -> str:
        """Constructs a deterministic cache key for an analytical request."""
        scope_items = sorted(scope.items()) if scope else []
        payload_str = json.dumps({
            "kpi": kpi_id,
            "scope": scope_items,
            "persona": persona,
            "scenario": scenario_override,
            "version": data_version or "v1"
        })
        return hashlib.sha256(payload_str.encode("utf-8")).hexdigest()[:16]

    @staticmethod
    def get_cached_analysis(cache_key: str) -> Optional[Dict[str, Any]]:
        """Checks the in-memory cache for existing computed analysis."""
        return _ANALYSIS_CACHE.get(cache_key)

    @staticmethod
    def set_cached_analysis(cache_key: str, payload: Dict[str, Any]):
        """Stores computed analysis in cache."""
        _ANALYSIS_CACHE[cache_key] = payload

    @staticmethod
    def invalidate_cache(kpi_id: Optional[str] = None):
        """Invalidates all or specific KPI cache entries."""
        global _ANALYSIS_CACHE
        if kpi_id:
            _ANALYSIS_CACHE = {k: v for k, v in _ANALYSIS_CACHE.items() if v.get("kpi") != kpi_id and v.get("kpi_id") != kpi_id}
        else:
            _ANALYSIS_CACHE.clear()

    @staticmethod
    def record_span(
        db: Session,
        endpoint: str,
        total_latency_ms: float,
        sql_latency_ms: float = 0.0,
        analytics_latency_ms: float = 0.0,
        retrieval_latency_ms: float = 0.0,
        llm_latency_ms: float = 0.0,
        llm_call_count: int = 0,
        model_name: Optional[str] = None,
        input_tokens: int = 0,
        output_tokens: int = 0,
        analysis_id: Optional[str] = None,
        is_cache_hit: bool = False,
        cache_key: Optional[str] = None
    ) -> TelemetrySpan:
        """
        Records a genuine instrumented telemetry span in the database.
        """
        cost_usd = (input_tokens * settings.LLM_INPUT_PRICE_PER_M / 1_000_000.0) + \
                   (output_tokens * settings.LLM_OUTPUT_PRICE_PER_M / 1_000_000.0)

        span = TelemetrySpan(
            id=f"span-{utc_now().strftime('%Y%m%d%H%M%S%f')}",
            analysis_id=analysis_id,
            endpoint=endpoint,
            timestamp=utc_now(),
            total_latency_ms=round(total_latency_ms, 2),
            sql_latency_ms=round(sql_latency_ms, 2),
            analytics_latency_ms=round(analytics_latency_ms, 2),
            retrieval_latency_ms=round(retrieval_latency_ms, 2),
            llm_latency_ms=round(llm_latency_ms, 2),
            llm_call_count=llm_call_count,
            model_name=model_name or settings.GEMINI_MODEL,
            input_tokens=input_tokens,
            output_tokens=output_tokens,
            total_tokens=input_tokens + output_tokens,
            estimated_cost_usd=round(cost_usd, 6),
            is_cache_hit=is_cache_hit,
            cache_key=cache_key
        )
        db.add(span)
        db.commit()
        db.refresh(span)
        return span

    @staticmethod
    def get_telemetry_overview(db: Session) -> Dict[str, Any]:
        """
        Computes aggregate telemetry statistics from recorded runtime spans.
        Returns true zero state when no executions have occurred yet.
        """
        spans = db.query(TelemetrySpan).order_by(TelemetrySpan.timestamp.desc()).limit(100).all()

        if not spans:
            return {
                "latency_summary": {
                    "p50_total_ms": 0.0,
                    "p95_total_ms": 0.0,
                    "avg_sql_ms": 0.0,
                    "avg_analytics_ms": 0.0,
                    "avg_llm_ms": 0.0
                },
                "token_economics": {
                    "total_input_tokens": 0,
                    "total_output_tokens": 0,
                    "total_tokens": 0,
                    "total_estimated_cost_usd": 0.0,
                    "model_name": settings.GEMINI_MODEL,
                    "input_price_per_m": settings.LLM_INPUT_PRICE_PER_M,
                    "output_price_per_m": settings.LLM_OUTPUT_PRICE_PER_M,
                    "cost_per_analysis_avg_usd": 0.0
                },
                "cache_summary": {
                    "total_requests": 0,
                    "cache_hits": 0,
                    "cache_misses": 0,
                    "cache_hit_rate_pct": 0.0
                },
                "recent_spans": []
            }

        total_latencies = [s.total_latency_ms for s in spans]
        sql_latencies = [s.sql_latency_ms for s in spans]
        analytics_latencies = [s.analytics_latency_ms for s in spans]
        llm_latencies = [s.llm_latency_ms for s in spans]

        total_in_tokens = sum(s.input_tokens for s in spans)
        total_out_tokens = sum(s.output_tokens for s in spans)
        total_cost = sum(s.estimated_cost_usd for s in spans)

        cache_hits = sum(1 for s in spans if s.is_cache_hit)
        cache_misses = len(spans) - cache_hits
        cache_rate = (cache_hits / len(spans) * 100.0) if spans else 0.0

        p50 = float(np.percentile(total_latencies, 50)) if total_latencies else 0.0
        p95 = float(np.percentile(total_latencies, 95)) if total_latencies else 0.0

        return {
            "latency_summary": {
                "p50_total_ms": round(p50, 1),
                "p95_total_ms": round(p95, 1),
                "avg_sql_ms": round(float(np.mean(sql_latencies)), 1) if sql_latencies else 0.0,
                "avg_analytics_ms": round(float(np.mean(analytics_latencies)), 1) if analytics_latencies else 0.0,
                "avg_llm_ms": round(float(np.mean(llm_latencies)), 1) if llm_latencies else 0.0
            },
            "token_economics": {
                "total_input_tokens": total_in_tokens,
                "total_output_tokens": total_out_tokens,
                "total_tokens": total_in_tokens + total_out_tokens,
                "total_estimated_cost_usd": round(total_cost, 6),
                "model_name": settings.GEMINI_MODEL,
                "input_price_per_m": settings.LLM_INPUT_PRICE_PER_M,
                "output_price_per_m": settings.LLM_OUTPUT_PRICE_PER_M,
                "cost_per_analysis_avg_usd": round(total_cost / max(1, len(spans)), 6)
            },
            "cache_summary": {
                "total_requests": len(spans),
                "cache_hits": cache_hits,
                "cache_misses": cache_misses,
                "cache_hit_rate_pct": round(cache_rate, 1)
            },
            "recent_spans": [
                {
                    "id": s.id,
                    "analysis_id": s.analysis_id,
                    "endpoint": s.endpoint,
                    "timestamp": s.timestamp,
                    "total_latency_ms": s.total_latency_ms,
                    "sql_latency_ms": s.sql_latency_ms,
                    "analytics_latency_ms": s.analytics_latency_ms,
                    "retrieval_latency_ms": s.retrieval_latency_ms,
                    "llm_latency_ms": s.llm_latency_ms,
                    "llm_call_count": s.llm_call_count,
                    "model_name": s.model_name,
                    "input_tokens": s.input_tokens,
                    "output_tokens": s.output_tokens,
                    "total_tokens": s.total_tokens,
                    "estimated_cost_usd": s.estimated_cost_usd,
                    "is_cache_hit": s.is_cache_hit
                }
                for s in spans[:25]
            ]
        }
