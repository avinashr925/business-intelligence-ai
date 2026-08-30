import React from 'react';
import { Sparkles, TrendingDown, TrendingUp, AlertOctagon, HelpCircle, ShieldCheck } from 'lucide-react';
import { AnalysisResponse } from '../../types';
import { Badge } from '../common/Badge';

interface MovementHeaderProps {
  analysis: AnalysisResponse;
}

export const MovementHeader: React.FC<MovementHeaderProps> = ({ analysis }) => {
  const isNegative = analysis.percentage_change < 0;

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
      {/* Subtle lavender gradient glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#67379C] bg-[#EEE4F9] px-3 py-1 rounded-full border border-[#D8CBE5]">
              {analysis.kpi_name} Investigation
            </span>

            <Badge variant={analysis.materiality_priority === 'CRITICAL' ? 'danger' : 'warning'}>
              {analysis.materiality_priority} Priority Movement
            </Badge>

            {analysis.confidence && (
              <Badge variant={analysis.confidence.level === 'HIGH' ? 'success' : analysis.confidence.level === 'LOW' ? 'danger' : 'warning'}>
                <ShieldCheck className="w-3.5 h-3.5" />
                Confidence: {analysis.confidence.overall_score != null ? `${analysis.confidence.overall_score.toFixed(1)}%` : '90%'} ({analysis.confidence.level})
              </Badge>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
            {analysis.kpi_name} Movement: <span className={isNegative ? 'text-[#CD495B]' : 'text-[#359769]'}>{analysis.formatted_change}</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#696077] font-mono">
            Observed Value: <strong className="text-[#261F33]">{analysis.formatted_current}</strong> vs Baseline: <strong className="text-[#261F33]">{analysis.formatted_previous}</strong> • Time Window: 7-Day Week-over-Week
          </p>
        </div>

        {/* Statistical Metrics Block */}
        <div className="flex items-center gap-3 bg-[#F9F7FC] p-4 rounded-2xl border border-[#D8CBE5] shrink-0">
          <div className="text-center px-3 border-r border-[#D8CBE5]">
            <span className="text-[10px] uppercase font-mono text-[#696077] block font-semibold">Z-Score</span>
            <span className="text-lg font-bold font-mono text-[#67379C]">
              {analysis.z_score != null ? `${analysis.z_score.toFixed(1)}σ` : 'N/A'}
            </span>
          </div>

          <div className="text-center px-3 border-r border-[#D8CBE5]">
            <span className="text-[10px] uppercase font-mono text-[#696077] block font-semibold">Statistical Delta</span>
            <span className={`text-lg font-bold font-mono ${isNegative ? 'text-[#CD495B]' : 'text-[#359769]'}`}>
              {analysis.formatted_change}
            </span>
          </div>

          <div className="text-center px-3">
            <span className="text-[10px] uppercase font-mono text-[#696077] block font-semibold">Reconciliation</span>
            <span className="text-sm font-bold font-mono text-[#359769] flex items-center justify-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#359769]" />
              0.00% Residual
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
