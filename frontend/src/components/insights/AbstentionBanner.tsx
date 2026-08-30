import React from 'react';
import { AlertOctagon, RefreshCw, HelpCircle, ShieldAlert } from 'lucide-react';
import { AnalysisResponse } from '../../types';

interface AbstentionBannerProps {
  analysis: AnalysisResponse;
  onRetry?: () => void;
}

export const AbstentionBanner: React.FC<AbstentionBannerProps> = ({ analysis, onRetry }) => {
  if (!analysis.is_abstained) return null;

  return (
    <div className="bg-[#FDEEEF] rounded-3xl border-2 border-[#F7C2C9] p-6 sm:p-8 space-y-4 shadow-card animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F7C2C9] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#F7C2C9] flex items-center justify-center text-[#CD495B] shrink-0">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white text-[#CD495B] px-2.5 py-0.5 rounded-full border border-[#F7C2C9]">
                Principled Decision Guardrail
              </span>
              <span className="text-xs font-mono font-bold text-[#CD495B]">
                Confidence: {analysis.confidence?.overall_score != null ? `${analysis.confidence.overall_score.toFixed(1)}%` : '<50%'} (LOW)
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#261F33] tracking-tight mt-1">
              System Abstained: Cannot Determine Root Cause Reliably
            </h3>
          </div>
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#CD495B] hover:bg-[#B83E4F] text-white rounded-xl text-xs font-bold transition-all shadow-subtle self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-evaluate Signals</span>
          </button>
        )}
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-bold text-[#261F33] uppercase font-mono tracking-wider">
          Abstention Rationale & Contradiction Evidence:
        </h4>
        <p className="text-xs sm:text-sm text-[#696077] leading-relaxed bg-white p-4 rounded-2xl border border-[#F7C2C9]">
          {analysis.abstention_reason || 'Severe inter-source contradiction between Sales and Inventory systems combined with stale marketing attribution.'}
        </p>
      </div>

      {analysis.recommended_data_next_step && (
        <div className="flex items-center justify-between bg-white/80 p-3.5 rounded-2xl border border-[#F7C2C9] text-xs">
          <div className="flex items-center gap-2 text-[#261F33]">
            <HelpCircle className="w-4 h-4 text-[#CD495B]" />
            <span><strong>Recommended Action:</strong> {analysis.recommended_data_next_step}</span>
          </div>
        </div>
      )}
    </div>
  );
};
