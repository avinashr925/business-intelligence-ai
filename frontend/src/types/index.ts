/**
 * TypeScript Interfaces for BusinessIntelligence.ai
 */

export interface KpiCardData {
  id: string;
  name: string;
  display_name: string;
  current_value: number;
  previous_value: number;
  absolute_change: number;
  percentage_change: number;
  formatted_current: string;
  formatted_previous: string;
  formatted_change: string;
  trend: 'UP' | 'DOWN' | 'FLAT';
  status: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  is_material: boolean;
  is_anomaly: boolean;
  sparkline_data: number[];
  formula: string;
  grain: string;
}

export interface MaterialMovementItem {
  kpi_id: string;
  kpi_name: string;
  current_value: number;
  previous_value: number;
  percentage_change: number;
  formatted_change: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  primary_driver_summary: string;
  detected_at: string;
  is_anomaly: boolean;
  z_score: number;
}

export interface DriverContributionItem {
  driver_name: string;
  driver_category: string;
  contribution_pct: number;
  contribution_absolute: number;
  rank: number;
  direction: 'NEGATIVE' | 'POSITIVE' | 'NEUTRAL';
  analytical_method: string;
  is_dominant: boolean;
  description: string;
}

export interface EvidenceItem {
  evidence_id: string;
  metric_name: string;
  dimension_name: string;
  dimension_value: string;
  before_value: number;
  after_value: number;
  absolute_change: number;
  percentage_change: number;
  contribution_pct?: number;
  source_system: string;
  source_timestamp: string;
  freshness_status: string;
  analytical_method: string;
  confidence_score: number;
  lineage_path: string[];
}

export interface LineageNodeItem {
  node_key: string;
  label: string;
  node_type: 'SOURCE' | 'METRIC' | 'DIMENSION' | 'DRIVER' | 'KPI';
  metadata?: Record<string, any>;
}

export interface LineageEdgeItem {
  source: string;
  target: string;
  label: string;
  weight?: number;
}

export interface LineageGraph {
  nodes: LineageNodeItem[];
  edges: LineageEdgeItem[];
}

export interface ConfidenceBreakdown {
  overall_score: number;
  level: 'HIGH' | 'MEDIUM' | 'LOW';
  completeness_score: number;
  freshness_score: number;
  statistical_strength: number;
  historical_support: number;
  contradiction_penalty: number;
  reduction_reasons: string[];
  is_sufficient: boolean;
}

export interface DrilldownLevel {
  dimension: string;
  value: string;
  impact_pct: number;
  impact_absolute: number;
  status: string;
  details: string;
  children?: DrilldownLevel[];
}

export interface AnalysisResponse {
  analysis_id: string;
  kpi_id: string;
  kpi_name: string;
  timestamp: string;
  persona: string;
  scope: Record<string, string>;
  current_value: number;
  previous_value: number;
  absolute_change: number;
  percentage_change: number;
  formatted_current: string;
  formatted_previous: string;
  formatted_change: string;
  z_score: number;
  is_material: boolean;
  is_anomaly: boolean;
  materiality_priority: string;
  ranked_drivers: DriverContributionItem[];
  decomposition_reconciled: boolean;
  reconciliation_residual_pct: number;
  drilldown_path: DrilldownLevel[];
  evidence: EvidenceItem[];
  lineage: LineageGraph;
  confidence: ConfidenceBreakdown;
  is_abstained: boolean;
  abstention_reason?: string;
  recommended_data_next_step?: string;
  is_sparse_history: boolean;
  sparse_history_notes?: string;
  executive_summary: string;
  persona_narrative: string;
  is_llm_generated: boolean;
  llm_model?: string;
  generation_method: string;
  pipeline_execution_steps: string[];
}

export interface RecommendedAction {
  id: string;
  analysis_id: string;
  driver_name: string;
  lever_id: string;
  title: string;
  description: string;
  owner_role: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  expected_impact_kpi: string;
  expected_impact_pct?: number;
  expected_impact_absolute?: number;
  impact_confidence?: number;
  impact_methodology: string;
  status: 'RECOMMENDED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'REJECTED';
  monitoring_metric: string;
  monitoring_target: string;
  rejection_reason?: string;
  accepted_by?: string;
  created_at: string;
  updated_at: string;
}

export interface DataSourceHealthItem {
  source_id: string;
  name: string;
  grain: string;
  refresh_cadence_minutes: number;
  freshness_sla_minutes: number;
  last_refresh_at: string;
  minutes_since_refresh: number;
  record_count: number;
  completeness_score: number;
  freshness_status: 'HEALTHY' | 'WARNING' | 'STALE';
  is_sla_breached: boolean;
  schema_definition: Record<string, string>;
}

export interface DataQualityCheckItem {
  id: number;
  source_id: string;
  check_name: string;
  check_type: string;
  status: 'PASSED' | 'WARNING' | 'FAILED';
  severity: string;
  details: Record<string, any>;
  executed_at: string;
}

export interface DataHealthOverviewResponse {
  sources: DataSourceHealthItem[];
  overall_health_score: number;
  healthy_sources_count: number;
  warning_sources_count: number;
  stale_sources_count: number;
  quality_checks: DataQualityCheckItem[];
  reconciliation_status: string;
}

export interface KpiDefinition {
  id: string;
  name: string;
  display_name: string;
  definition: string;
  formula: string;
  source_systems: string[];
  grain: string;
  dimensions: string[];
  hierarchy: string[];
  known_drivers: string[];
  materiality_threshold_pct: number;
  statistical_threshold_z: number;
  freshness_sla_minutes: number;
  allowed_roles: string[];
  sensitivity_level: string;
  calculation_method: string;
  lineage_mapping?: Record<string, any>;
  created_at: string;
}

export interface AnalyticalMethodItem {
  method_id: string;
  name: string;
  category: string;
  formula_or_logic: string;
  assumptions: string[];
  strengths: string;
  limitations: string;
  is_deterministic: boolean;
}

export interface AccessPolicyRule {
  role_id: string;
  role_name: string;
  domain: string;
  allowed_actions: string[];
  restricted_columns: string[];
  allowed_levers: string[];
}

export interface GovernanceOverviewResponse {
  semantic_contracts: KpiDefinition[];
  methods: AnalyticalMethodItem[];
  access_policies: AccessPolicyRule[];
  llm_boundary_statement: string;
  governance_version: string;
}

export interface AuditLogItem {
  id: number;
  timestamp: string;
  user_id: string;
  role_id: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  authorization_result: 'ALLOWED' | 'DENIED';
  denial_reason?: string;
  is_llm_used: boolean;
}

export interface EvaluationMetricsResponse {
  total_feedback_count: number;
  driver_accuracy_pct: number;
  recommendation_acceptance_pct: number;
  false_positive_rate_pct: number;
  abstention_quality_pct: number;
  usefulness_score_pct: number;
  positive_feedback_count: number;
  negative_feedback_count: number;
  top_issue_categories: Record<string, number>;
  recent_feedback: {
    id: string;
    target_type: string;
    target_id: string;
    user_id: string;
    user_role: string;
    is_positive: boolean;
    issue_category?: string;
    comments?: string;
    created_at: string;
  }[];
  rule_adaptation_status: string;
}

export interface TelemetrySpanItem {
  id: string;
  analysis_id?: string;
  endpoint: string;
  timestamp: string;
  total_latency_ms: number;
  sql_latency_ms: number;
  analytics_latency_ms: number;
  retrieval_latency_ms: number;
  llm_latency_ms: number;
  llm_call_count: number;
  model_name?: string;
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  estimated_cost_usd: number;
  is_cache_hit: boolean;
}

export interface TelemetryOverviewResponse {
  latency_summary: {
    p50_total_ms: number;
    p95_total_ms: number;
    avg_sql_ms: number;
    avg_analytics_ms: number;
    avg_llm_ms: number;
  };
  token_economics: {
    total_input_tokens: number;
    total_output_tokens: number;
    total_tokens: number;
    total_estimated_cost_usd: number;
    model_name: string;
    input_price_per_m: number;
    output_price_per_m: number;
    cost_per_analysis_avg_usd: number;
  };
  cache_summary: {
    total_requests: number;
    cache_hits: number;
    cache_misses: number;
    cache_hit_rate_pct: number;
  };
  recent_spans: TelemetrySpanItem[];
}

export interface UserContext {
  id: string;
  email: string;
  full_name: string;
  role_id: 'CEO' | 'Marketing Manager' | 'Operations Manager';
  allowed_domains: string[];
  restricted_columns: string[];
  allowed_levers: string[];
}
