/**
 * API Client for BusinessIntelligence.ai
 * Provides typed methods for all backend intelligence services with active persona context injection.
 */
import {
  KpiCardData,
  MaterialMovementItem,
  AnalysisResponse,
  RecommendedAction,
  DataHealthOverviewResponse,
  GovernanceOverviewResponse,
  AuditLogItem,
  EvaluationMetricsResponse,
  TelemetryOverviewResponse,
  KpiDefinition
} from '../types';

const BASE_URL = '/api';

// Current session persona state (passed via headers to enforce server-side RBAC)
let currentUserId = 'usr-ceo';
let currentPersona = 'CEO';

export const setAuthContext = (userId: string, persona: string) => {
  currentUserId = userId;
  currentPersona = persona;
};

const fetchJson = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const headers = {
    'Content-Type': 'application/json',
    'x-user-id': currentUserId,
    'x-persona': currentPersona,
    ...(options.headers || {})
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || `Request failed with status ${response.status}`);
  }

  return response.json();
};

export const api = {
  // KPIs
  getKpiDefinitions: () => fetchJson<KpiDefinition[]>('/kpis'),
  getKpiCards: () => fetchJson<KpiCardData[]>('/kpis/cards'),
  getMaterialMovements: () => fetchJson<MaterialMovementItem[]>('/kpis/movements'),
  getKpiMovement: (kpiId: string) => fetchJson<any>(`/kpis/${kpiId}/movement`),

  // Intelligence Analysis
  runAnalysis: (payload: { kpi_id: string; persona?: string; scope?: Record<string, string>; scenario_override?: string }) =>
    fetchJson<AnalysisResponse>('/analysis', {
      method: 'POST',
      body: JSON.stringify({ ...payload, persona: payload.persona || currentPersona })
    }),
  getClarification: (kpiId: string = 'revenue') => fetchJson<any>(`/analysis/clarification?kpi_id=${kpiId}`),

  // Actions
  getActions: () => fetchJson<RecommendedAction[]>('/actions'),
  updateActionStatus: (actionId: string, status: string, notes?: string, rejectionReason?: string) =>
    fetchJson<RecommendedAction>(`/actions/${actionId}/status`, {
      method: 'POST',
      body: JSON.stringify({ new_status: status, notes, rejection_reason: rejectionReason })
    }),

  // Data Health & Freshness
  getDataHealth: () => fetchJson<DataHealthOverviewResponse>('/data-health'),

  // Governance & Audit
  getGovernance: () => fetchJson<GovernanceOverviewResponse>('/governance'),
  getAuditLogs: () => fetchJson<AuditLogItem[]>('/governance/audit-logs'),

  // Feedback & Evaluation
  submitFeedback: (payload: { target_type: string; target_id: string; is_positive: boolean; issue_category?: string; comments?: string }) =>
    fetchJson<any>('/feedback', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getEvaluationMetrics: () => fetchJson<EvaluationMetricsResponse>('/feedback/metrics'),

  // Telemetry & Economics
  getTelemetry: () => fetchJson<TelemetryOverviewResponse>('/telemetry'),

  // Security Context & RBAC Testing
  getSecurityContext: () => fetchJson<any>('/security/context'),
  testRestrictedOps: () => fetchJson<any>('/security/test-restricted-ops'),
  testRestrictedMkt: () => fetchJson<any>('/security/test-restricted-mkt'),

  // Demo Scenarios
  getDemoScenarios: () => fetchJson<any[]>('/demo/scenarios'),
  runDemoScenario: (scenarioId: string, persona: string = currentPersona) =>
    fetchJson<any>(`/demo/run/${scenarioId}?persona=${persona}`, { method: 'POST' })
};
