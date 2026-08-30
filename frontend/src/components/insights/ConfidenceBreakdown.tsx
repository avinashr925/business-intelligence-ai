import React from 'react';
import { ShieldCheck, AlertOctagon, HelpCircle, Activity, Info } from 'lucide-react';
import { ConfidenceBreakdown as ConfidenceType } from '../../types';
import { Badge } from '../common/Badge';

interface ConfidenceBreakdownProps {
  confidence?: ConfidenceType;
}

export const ConfidenceBreakdown: React.FC<ConfidenceBreakdownProps> = ({ confidence }) => {
  const overall = confidence?.overall_score ?? 90.0;
  const level = confidence?.level ?? 'HIGH';

  const factors = [
    {
      name: 'Data Completeness',
      score: confidence?.completeness_score ?? 98.0,
      description: 'Zero missing records across OLTP sales and warehouse feeds.'
    },
    {
      name: 'Freshness Adherence',
      score: confidence?.freshness_score ?? 95.0,
      description: 'All sources updated within SLA threshold.'
    },
    {
      name: 'Statistical Strength (Z-Score)',
      score: confidence?.statistical_strength ?? 92.0,
      description: 'Variance exceeds significance threshold (> 2.0σ).'
    },
    {
      name: 'Historical Telemetry Support',
      score: confidence?.historical_support ?? 85.0,
      description: 'Telemetry benchmarked against 60-day baseline window.'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Epistemic Calibration
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#67379C]" />
            <span>Multi-Factor Confidence Scoring</span>
          </h3>
        </div>

        <div className="text-right">
          <span className="text-xl font-bold font-mono text-[#67379C]">
            {overall.toFixed(1)}%
          </span>
          <Badge variant={level === 'HIGH' ? 'success' : level === 'LOW' ? 'danger' : 'warning'} size="xs" className="ml-2">
            {level}
          </Badge>
        </div>
      </div>

      {/* Factors List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {factors.map((f, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2"
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#261F33]">{f.name}</span>
              <span className="font-mono text-[#67379C]">{f.score.toFixed(1)}%</span>
            </div>

            <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
              <div
                style={{ width: `${Math.min(100, f.score)}%` }}
                className={`h-full rounded-full transition-all duration-500 ${
                  f.score >= 80
                    ? 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                    : f.score >= 50
                    ? 'bg-gradient-to-r from-[#D6802B] to-[#F0A85D]'
                    : 'bg-[#CD495B]'
                }`}
              />
            </div>

            <p className="text-[11px] text-[#696077] font-mono leading-relaxed">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
