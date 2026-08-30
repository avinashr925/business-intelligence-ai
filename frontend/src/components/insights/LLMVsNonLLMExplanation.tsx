import React from 'react';
import { ShieldCheck, Sparkles, Binary, CheckCircle2, Lock } from 'lucide-react';
import { AnalysisResponse } from '../../types';
import { Badge } from '../common/Badge';

interface LLMVsNonLLMExplanationProps {
  analysis: AnalysisResponse;
}

export const LLMVsNonLLMExplanation: React.FC<LLMVsNonLLMExplanationProps> = ({ analysis }) => {
  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9E0F2] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#EEE4F9] flex items-center justify-center text-[#67379C]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#261F33]">Architectural Boundary: Deterministic Math vs AI Synthesis</h3>
            <span className="text-[11px] text-[#696077] font-mono">
              Ensuring zero arithmetic hallucination and full auditability
            </span>
          </div>
        </div>

        <Badge variant={analysis.is_llm_generated ? 'violet' : 'success'}>
          {analysis.is_llm_generated ? 'Gemini Synthesis Active' : 'Deterministic Fallback Active'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Left Column: Non-LLM Mathematical Core */}
        <div className="p-4 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#261F33]">
            <Binary className="w-4 h-4 text-[#67379C]" />
            <span>Deterministic Analytics Engine (Source of Truth)</span>
          </div>
          <ul className="space-y-1.5 text-[#696077] text-[11px] font-mono">
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
              <span>Exact Laspeyres & Paasche volume decomposition</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
              <span>Z-score anomaly scoring & hypothesis ranking</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
              <span>Multi-system timestamp & contradiction checks</span>
            </li>
          </ul>
        </div>

        {/* Right Column: LLM Narrative Framing */}
        <div className="p-4 rounded-2xl bg-[#F5EEFC] border border-[#E2D4F2] space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#67379C]">
            <Sparkles className="w-4 h-4 text-[#894FBE]" />
            <span>AI Narrative Synthesis (Downstream Framing)</span>
          </div>
          <ul className="space-y-1.5 text-[#696077] text-[11px] font-mono">
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#894FBE] shrink-0" />
              <span>Frames pre-computed facts for CEO/Marketing/Ops</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#894FBE] shrink-0" />
              <span>Proposes concrete governed action levers</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#894FBE] shrink-0" />
              <span>Strictly restricted to authorized context payloads</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
