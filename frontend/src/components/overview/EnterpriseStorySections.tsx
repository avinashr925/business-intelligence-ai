import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  ShieldCheck,
  Zap,
  TrendingDown,
  TrendingUp,
  Cpu,
  Users,
  Target,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const EnterpriseStorySections: React.FC = () => {
  const [activeStoryTab, setActiveStoryTab] = useState<'problem' | 'workflow' | 'users' | 'impact' | 'architecture' | 'roadmap'>('workflow');

  const problemSteps = [
    { num: '01', title: 'Fragmented Telemetry', desc: 'Siloed data across OLTP orders, ad networks, and warehouse WMS with inconsistent timestamps.' },
    { num: '02', title: 'Multiple Dashboard Sprawl', desc: 'Contradictory numbers between marketing dashboards and finance reports leading to meeting paralysis.' },
    { num: '03', title: 'Manual SQL Investigation', desc: 'Analysts spend days writing bespoke ad-hoc queries to isolate volume vs price vs mix shifts.' },
    { num: '04', title: 'Unclear Explanatory Drivers', desc: 'Correlations mistaken for causes; missing evidence provenance and lack of statistical significance.' },
    { num: '05', title: 'Delayed Business Decisions', desc: 'Stockouts and campaign budget inefficiencies persist for weeks before root causes are identified.' }
  ];

  const workflowSteps = [
    { title: 'Business Telemetry Ingest', subtitle: 'Sales (15m), Marketing (120m), WMS (30m)', icon: <Database className="w-4 h-4 text-[#4676BE]" /> },
    { title: 'Reconciliation & Integrity', subtitle: 'Zero duplicate orders or negative prices', icon: <ShieldCheck className="w-4 h-4 text-[#359769]" /> },
    { title: 'Semantic Metric Calculation', subtitle: 'Formula: SUM(units * price * (1-disc))', icon: <Target className="w-4 h-4 text-[#67379C]" /> },
    { title: 'Statistical Anomaly Flagging', subtitle: 'Z-Score thresholding (> 2.0σ significance)', icon: <AlertTriangle className="w-4 h-4 text-[#D6802B]" /> },
    { title: 'Laspeyres Math Decomposition', subtitle: 'Exact Volume, Price, Mix & Marketing attribution', icon: <Layers className="w-4 h-4 text-[#894FBE]" /> },
    { title: 'Traceable Evidence Binding', subtitle: 'Before/after facts with source UUIDs', icon: <CheckCircle2 className="w-4 h-4 text-[#359769]" /> },
    { title: 'Epistemic Calibration', subtitle: 'Completeness + freshness + contradiction check', icon: <Award className="w-4 h-4 text-[#67379C]" /> },
    { title: 'Principled Abstention', subtitle: 'Refuses to guess if evidence is degraded (<50%)', icon: <ShieldCheck className="w-4 h-4 text-[#CD495B]" /> },
    { title: 'Governed Human Action', subtitle: 'Owner-authorized interventions with audit trail', icon: <Zap className="w-4 h-4 text-[#D6802B]" /> }
  ];

  const userRoles = [
    { role: 'CEO / Business Leader', desc: 'Focuses on top-line revenue, gross margins, and high-impact interventions across operational units.', icon: <Users className="w-5 h-5 text-[#67379C]" /> },
    { role: 'Marketing Manager', desc: 'Investigates conversion rates, multi-touch attribution, and aligns ad spend with warehouse stock availability.', icon: <Target className="w-5 h-5 text-[#4676BE]" /> },
    { role: 'Operations Manager', desc: 'Monitors regional fulfillment SLAs, warehouse stockouts (e.g. WH-02), and executes inventory transfers.', icon: <Zap className="w-5 h-5 text-[#D6802B]" /> },
    { role: 'Business Analyst', desc: 'Audits Laspeyres decomposition math, queries evidence provenance, and validates root-cause hypotheses.', icon: <Layers className="w-5 h-5 text-[#359769]" /> },
    { role: 'BI & Data Platform Team', desc: 'Maintains semantic layer contracts, monitors feed SLAs, and enforces server-side role access policies.', icon: <Cpu className="w-5 h-5 text-[#894FBE]" /> }
  ];

  const beforeVsAfter = [
    { before: 'Multiple fragmented dashboards with competing definitions', after: 'Single guided decision-intelligence workflow with governed semantic contracts' },
    { before: 'Manual multi-day SQL slicing to determine volume vs price impact', after: 'Instant automated Laspeyres and Paasche mathematical decomposition' },
    { before: 'Generic correlation guesses without evidence lineage', after: '100% traceable before/after fact provenance linked directly to source tables' },
    { before: 'AI hallucinations and ungrounded confident explanations', after: 'Non-LLM deterministic math core with LLM strictly downstream of verified truth' },
    { before: 'Premature actions taken on stale or contradictory data', after: 'Principled epistemic abstention whenever confidence drops below 50%' }
  ];

  const roadmapPhases = [
    { phase: '01', title: 'Prototype & MVP Validation', status: 'COMPLETED', desc: 'Deterministic Laspeyres engine, Golden Demo competition scenarios, and role-based narrative synthesis.' },
    { phase: '02', title: 'Production Enterprise Integration', status: 'IN_PROGRESS', desc: 'Real-time OLTP CDC connectors, dbt/Dataform semantic contract sync, and enterprise SSO SAML/OIDC.' },
    { phase: '03', title: 'Autonomous Decision Intelligence', status: 'PLANNED', desc: 'Automated reverse-ETL intervention triggers, bidirectional ERP syncing, and multi-agent causal inference.' },
    { phase: '04', title: 'Continuous Enterprise Orchestration', status: 'VISION', desc: 'Cross-enterprise supply network optimization with self-healing data contract reconciliation.' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card space-y-6">
      {/* Top Header with Tab Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E9E0F2] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Enterprise Deep-Dive
            </span>
          </div>
          <h3 className="text-xl font-bold text-[#261F33] tracking-tight mt-1.5">
            Architecture, Workflow & Business Impact
          </h3>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 bg-[#F9F7FC] p-1.5 rounded-2xl border border-[#D8CBE5] overflow-x-auto scrollbar-thin">
          {[
            { id: 'workflow', label: 'Solution Workflow' },
            { id: 'problem', label: 'The Problem' },
            { id: 'impact', label: 'Business Impact' },
            { id: 'users', label: 'Target Personas' },
            { id: 'roadmap', label: 'Platform Roadmap' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveStoryTab(t.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                activeStoryTab === t.id
                  ? 'bg-[#67379C] text-white shadow-button-violet font-bold'
                  : 'text-[#696077] hover:text-[#261F33] hover:bg-[#EEE4F9]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Solution Workflow Tab */}
      {activeStoryTab === 'workflow' && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-xs text-[#696077]">
            From raw event logs to governed business action: each step is strictly verified, mathematically deterministic, and audited.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all space-y-1.5 shadow-subtle flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-white border border-[#D8CBE5] flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#67379C] bg-[#EEE4F9] px-2 py-0.5 rounded-full border border-[#D8CBE5]">
                    Step 0{idx + 1}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#261F33] leading-snug">{step.title}</h4>
                  <p className="text-[11px] text-[#696077] font-mono mt-0.5 leading-relaxed">{step.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Problem Tab */}
      {activeStoryTab === 'problem' && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-xs text-[#696077]">
            Why conventional BI dashboards fail enterprise decision makers:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {problemSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FDF3E9] border border-[#F5D4B5] space-y-2 shadow-subtle"
              >
                <span className="text-xs font-mono font-bold text-[#D6802B] block">
                  {step.num}
                </span>
                <h4 className="text-xs font-bold text-[#261F33] leading-snug">{step.title}</h4>
                <p className="text-[11px] text-[#696077] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Business Impact Comparison Tab */}
      {activeStoryTab === 'impact' && (
        <div className="space-y-4 animate-fade-in">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#D8CBE5] text-[11px] font-mono uppercase">
                  <th className="pb-3 text-[#CD495B] font-bold w-1/2">Conventional Legacy BI</th>
                  <th className="pb-3 text-[#359769] font-bold w-1/2">With BusinessIntelligence.ai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E0F2]">
                {beforeVsAfter.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#F9F7FC] transition-colors">
                    <td className="py-3.5 pr-4 text-[#696077] font-medium flex items-start gap-2">
                      <span className="text-[#CD495B] font-bold mt-0.5">✕</span>
                      <span>{item.before}</span>
                    </td>
                    <td className="py-3.5 pl-4 text-[#261F33] font-semibold">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#359769] shrink-0 mt-0.5" />
                        <span>{item.after}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Target Personas Tab */}
      {activeStoryTab === 'users' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {userRoles.map((role, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2 shadow-subtle"
              >
                <div className="w-10 h-10 rounded-2xl bg-white border border-[#D8CBE5] flex items-center justify-center shadow-subtle">
                  {role.icon}
                </div>
                <h4 className="text-sm font-bold text-[#261F33]">{role.role}</h4>
                <p className="text-xs text-[#696077] leading-relaxed">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Roadmap Tab */}
      {activeStoryTab === 'roadmap' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmapPhases.map((phase) => (
              <div
                key={phase.phase}
                className="p-5 rounded-2xl bg-white border border-[#D8CBE5] space-y-2.5 shadow-subtle flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-[#67379C]">
                      {phase.phase}
                    </span>
                    <Badge variant={phase.status === 'COMPLETED' ? 'success' : phase.status === 'IN_PROGRESS' ? 'violet' : 'default'} size="xs">
                      {phase.status}
                    </Badge>
                  </div>

                  <h4 className="text-xs font-bold text-[#261F33] leading-snug">{phase.title}</h4>
                </div>

                <p className="text-[11px] text-[#696077] leading-relaxed pt-2 border-t border-[#E9E0F2]">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
