"""
Pydantic Schemas for Governance, Semantic Contracts, Analytical Methods, and Auditing
"""
from typing import List, Dict, Any, Optional
from datetime import datetime
from pydantic import BaseModel
from app.schemas.kpi import KpiDefinitionResponse


class AnalyticalMethodItem(BaseModel):
    method_id: str
    name: str
    category: str
    formula_or_logic: str
    assumptions: List[str]
    strengths: str
    limitations: str
    is_deterministic: bool


class AccessPolicyRule(BaseModel):
    role_id: str
    role_name: str
    domain: str
    allowed_actions: List[str]
    restricted_columns: List[str]
    allowed_levers: List[str]


class GovernanceOverviewResponse(BaseModel):
    semantic_contracts: List[KpiDefinitionResponse]
    methods: List[AnalyticalMethodItem]
    access_policies: List[AccessPolicyRule]
    llm_boundary_statement: str
    governance_version: str
