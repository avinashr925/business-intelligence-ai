import React from 'react';
import { Sparkles, BrainCircuit, RefreshCw, AlertOctagon, HelpCircle } from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';
import { MovementHeader } from '../components/insights/MovementHeader';
import { LLMVsNonLLMExplanation } from '../components/insights/LLMVsNonLLMExplanation';
import { AbstentionBanner } from '../components/insights/AbstentionBanner';
import { PersonaNarrativeCard } from '../components/insights/PersonaNarrativeCard';
import { WaterfallChart } from '../components/charts/WaterfallChart';
import { DriverDrilldownTree } from '../components/insights/DriverDrilldownTree';
import { EvidenceInspector } from '../components/insights/EvidenceInspector';
import { LineageViewer } from '../components/insights/LineageViewer';
import { ConfidenceBreakdown } from '../components/insights/ConfidenceBreakdown';
import { ClarificationWidget } from '../components/insights/ClarificationWidget';
import { FeedbackWidget } from '../components/insights/FeedbackWidget';
import { LoadingState } from '../components/common/LoadingState';

export const InsightsPage: React.FC = () => {
  const { analysis, selectedKpi, runAnalysis, isLoading } = useAnalysis();

  if (isLoading) {
    return <LoadingState message="Executing Laspeyres Decomposition & Calibration..." />;
  }

  if (!analysis) {
    return (
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-10 text-center space-y-4 shadow-card">
        <BrainCircuit className="w-10 h-10 text-[#67379C] mx-auto" />
        <h3 className="text-base font-bold text-[#261F33]">No Active KPI Analysis</h3>
        <p className="text-xs text-[#696077] font-mono">
          Select a KPI on the Overview tab to initialize multi-factor decomposition.
        </p>
        <button
          onClick={() => runAnalysis(selectedKpi || 'revenue')}
          className="px-5 py-2.5 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-2xl text-xs font-bold shadow-button-violet transition-all"
        >
          Run Analysis on {selectedKpi || 'Gross Revenue'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Movement Executive Header */}
      <MovementHeader analysis={analysis} />

      {/* 2. Deterministic Math vs AI Boundary */}
      <LLMVsNonLLMExplanation analysis={analysis} />

      {/* 3. Scenario B Abstention Guardrail Banner */}
      {analysis.is_abstained && (
        <AbstentionBanner analysis={analysis} onRetry={() => runAnalysis(selectedKpi)} />
      )}

      {/* 4. Persona Executive Narrative Briefing */}
      <PersonaNarrativeCard analysis={analysis} />

      {/* 5. Waterfall Decomposition + Dimensional Tree (2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card">
          <WaterfallChart
            drivers={analysis.ranked_drivers || []}
            totalPctChange={analysis.percentage_change}
            residualPct={analysis.reconciliation_residual_pct}
          />
        </div>

        <div className="lg:col-span-6">
          <DriverDrilldownTree drilldownPath={analysis.drilldown_path || []} />
        </div>
      </div>

      {/* 6. Traceable Evidence Facts */}
      <EvidenceInspector evidence={analysis.evidence || []} />

      {/* 7. Transformation Lineage DAG */}
      <LineageViewer lineage={analysis.lineage} />

      {/* 8. Confidence Breakdown */}
      <ConfidenceBreakdown confidence={analysis.confidence} />

      {/* 9. Clarification & Human-in-the-Loop Feedback (2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <ClarificationWidget analysisId={analysis.analysis_id} />
        </div>

        <div className="lg:col-span-6">
          <FeedbackWidget analysisId={analysis.analysis_id} />
        </div>
      </div>
    </div>
  );
};
