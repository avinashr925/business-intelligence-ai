import React from 'react';
import { ShieldCheck, Sparkles, Binary, CheckCircle2, AlertOctagon, Lock } from 'lucide-react';
import { Badge } from '../common/Badge';

export const EvidenceFirstAiSection: React.FC = () => {
  const pipelineSteps = [
    { title: 'Deterministic Analysis', desc: 'Laspeyres & Paasche SQL attribution', icon: <Binary className="w-4 h-4 text-[#67379C]" /> },
    { title: 'Evidence Attached', desc: 'Lineage-verified before/after facts', icon: <CheckCircle2 className="w-4 h-4 text-[#359769]" /> },
    { title: 'Confidence Calibration', desc: 'Statistical z-score & contradiction check', icon: <ShieldCheck className="w-4 h-4 text-[#4676BE]" /> },
    { title: 'Structured Context', desc: 'Server-side RBAC authorized scope', icon: <Lock className="w-4 h-4 text-[#D6802B]" /> },
    { title: 'Gemini Synthesis', desc: 'Persona-adapted strategic narrative', icon: <Sparkles className="w-4 h-4 text-[#894FBE]" /> },
    { title: 'Validated Explanation', desc: 'Auditable & explainable briefing', icon: <CheckCircle2 className="w-4 h-4 text-[#67379C]" /> }
  ];

  const rules = [
    'AI cannot invent numbers or calculations.',
    'AI cannot fabricate causes or hallucinate evidence.',
    'AI cannot override deterministic analytics or confidence.',
    'AI cannot bypass server-side role authorization.',
    'If evidence is degraded or contradictory: ABSTAIN.'
  ];

  return (
    <div className="bg-gradient-to-br from-white via-[#F9F7FC] to-[#F5EEFC] rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D8CBE5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Evidence-First AI Architecture
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#261F33] tracking-tight mt-1.5 flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-[#67379C]" />
            <span>AI is Downstream of Analytical Truth</span>
          </h3>
        </div>

        <Badge variant="violet">
          <Sparkles className="w-3.5 h-3.5" />
          Governed Analytical Boundary
        </Badge>
      </div>

      <p className="text-xs sm:text-sm text-[#696077] leading-relaxed max-w-3xl">
        In BusinessIntelligence.ai, LLM synthesis never manufactures quantitative truth. The deterministic core executes exact SQL aggregation, statistical tests, and multi-factor decomposition. The AI layer contextualizes and frames pre-verified structured facts for each persona.
      </p>

      {/* 6-Step Pipeline Visual */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {pipelineSteps.map((step, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-white rounded-2xl border border-[#D8CBE5] space-y-1.5 shadow-subtle flex flex-col justify-between"
          >
            <div className="w-7 h-7 rounded-xl bg-[#EEE4F9] flex items-center justify-center">
              {step.icon}
            </div>
            <div>
              <h5 className="text-[11px] font-bold text-[#261F33] leading-snug">{step.title}</h5>
              <p className="text-[10px] text-[#696077] font-mono mt-0.5 leading-tight">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Strict Non-Negotiable AI Rules */}
      <div className="bg-[#EEE4F9]/60 p-4 sm:p-5 rounded-2xl border border-[#D8CBE5] space-y-2.5">
        <span className="text-[11px] font-bold uppercase font-mono text-[#67379C] block tracking-wider">
          Non-Negotiable Enterprise AI Guardrails:
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
          {rules.map((rule, idx) => (
            <div key={idx} className="flex items-center gap-2 text-[#261F33]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
              <span className="text-[11px] font-medium">{rule}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
