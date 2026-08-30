import React from 'react';
import { BrainCircuit, Binary, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AnalyticalMethodItem } from '../../types';
import { Badge } from '../common/Badge';

interface MethodRegistryProps {
  methods: AnalyticalMethodItem[];
}

export const MethodRegistry: React.FC<MethodRegistryProps> = ({ methods }) => {
  const displayMethods: AnalyticalMethodItem[] = methods.length > 0 ? methods : [
    {
      method_id: 'laspeyres_volume',
      name: 'Laspeyres Price-Fixed Volume Decomposition',
      category: 'DECOMPOSITION',
      formula_or_logic: 'ΔV = SUM((Q1 - Q0) * P0)',
      is_deterministic: true,
      assumptions: ['Price held constant at baseline P0'],
      strengths: 'Exact additive decomposition with zero arbitrary weights',
      limitations: 'Sensitive to large baseline price shifts'
    },
    {
      method_id: 'paasche_price',
      name: 'Paasche Quantity-Weighted Price Decomposition',
      category: 'DECOMPOSITION',
      formula_or_logic: 'ΔP = SUM(Q1 * (P1 - P0))',
      is_deterministic: true,
      assumptions: ['Quantity weighted at observed Q1'],
      strengths: 'Reflects actual realized commercial price realization',
      limitations: 'Depends on end-period volume'
    },
    {
      method_id: 'zscore_outlier',
      name: 'Z-Score Statistical Anomaly Detector',
      category: 'ANOMALY_DETECTION',
      formula_or_logic: 'Z = (X_t - μ_60d) / σ_60d',
      is_deterministic: true,
      assumptions: ['Rolling 60-day baseline normal distribution'],
      strengths: 'Standardized significance thresholding across heterogeneous KPIs',
      limitations: 'Assumes stationary variance'
    },
    {
      method_id: 'signal_coherence',
      name: 'Inter-Source Signal Coherence Validator',
      category: 'CONFIDENCE',
      formula_or_logic: 'Score = 1.0 - (W_contra * Contradiction_Penalty)',
      is_deterministic: true,
      assumptions: ['Sales, marketing, and fulfillment directional alignment'],
      strengths: 'Prevents confidently generating insights from contradictory feeds',
      limitations: 'Requires cross-domain feeds'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#894FBE] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Algorithmic Core
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-[#894FBE]" />
            <span>Deterministic Analytical Method Registry</span>
          </h3>
        </div>

        <Badge variant="violet">
          <Binary className="w-3.5 h-3.5" />
          Zero Non-Deterministic Math
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayMethods.map((m) => (
          <div
            key={m.method_id}
            className="p-4 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2.5 shadow-subtle"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#261F33] leading-snug">{m.name}</span>
              <Badge variant="success" size="xs">
                {m.category}
              </Badge>
            </div>

            <div className="bg-white p-2.5 rounded-xl border border-[#D8CBE5] text-[11px] font-mono text-[#67379C] font-bold">
              <code>{m.formula_or_logic}</code>
            </div>

            <p className="text-[11px] text-[#696077] leading-relaxed">
              {m.strengths}
            </p>

            <div className="flex items-center justify-between text-[10px] font-mono text-[#696077] pt-1 border-t border-[#E9E0F2]">
              <span>ID: {m.method_id}</span>
              <span className="text-[#359769] font-semibold">
                Deterministic: {m.is_deterministic ? 'True' : 'False'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
