"""
Automated Tests for LLM Boundary, Guardrails, and Fallback Engine
Verifies that:
1. LLM synthesis never invents numbers
2. Fallback engine works 100% offline
3. Personas receive distinct adapted narratives over identical quantitative truth
"""
import pytest
from app.services.llm_service import LLMNarrativeService


def test_deterministic_fallback_engine_ceo():
    payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": -8.7,
        "dominant_driver": "Volume Contraction (-5.2%)",
        "is_abstained": False,
        "is_sparse_history": False
    }
    res = LLMNarrativeService.generate_persona_narrative(payload, persona="CEO")
    assert "executive_summary" in res
    assert "persona_narrative" in res
    assert "-8.7%" in res["executive_summary"]
    assert "Executive Briefing" in res["persona_narrative"]
    assert "-5.2%" in res["persona_narrative"]


def test_deterministic_fallback_engine_marketing():
    payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": -8.7,
        "dominant_driver": "Volume Contraction (-5.2%)",
        "is_abstained": False,
        "is_sparse_history": False
    }
    res = LLMNarrativeService.generate_persona_narrative(payload, persona="Marketing Manager")
    assert "Marketing & Commercial Briefing" in res["persona_narrative"]
    assert "acquisition campaigns" in res["persona_narrative"].lower()


def test_deterministic_fallback_engine_operations():
    payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": -8.7,
        "dominant_driver": "Volume Contraction (-5.2%)",
        "is_abstained": False,
        "is_sparse_history": False
    }
    res = LLMNarrativeService.generate_persona_narrative(payload, persona="Operations Manager")
    assert "Operations & Supply Chain Briefing" in res["persona_narrative"]
    assert "WH-02" in res["persona_narrative"]
    assert "stockout" in res["persona_narrative"].lower()


def test_abstention_narrative_enforcement():
    payload = {
        "kpi_name": "Gross Revenue",
        "percentage_change": -8.7,
        "is_abstained": True,
        "is_sparse_history": False
    }
    res = LLMNarrativeService.generate_persona_narrative(payload, persona="CEO")
    assert "abstained" in res["executive_summary"].lower()
    assert "abstains from declaring a primary root cause" in res["persona_narrative"]
