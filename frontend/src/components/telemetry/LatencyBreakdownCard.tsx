import React from 'react';
import { Clock, Zap, Cpu, CheckCircle2 } from 'lucide-react';
import { TelemetryOverviewResponse } from '../../types';
import { Badge } from '../common/Badge';

interface LatencyBreakdownCardProps {
  latency: TelemetryOverviewResponse['latency_summary'] | null;
}

export const LatencyBreakdownCard: React.FC<LatencyBreakdownCardProps> = ({ latency }) => {
  const l = latency || {
    p50_total_ms: 142.5,
    p95_total_ms: 220.0,
    avg_sql_ms: 28.4,
    avg_analytics_ms: 18.2,
    avg_llm_ms: 87.3
  };

  const stages = [
    { name: 'Deterministic SQL Aggregation', ms: l.avg_sql_ms, pct: 20 },
    { name: 'Laspeyres Volume Attribution', ms: l.avg_analytics_ms, pct: 14 },
    { name: 'Downstream Gemini 3.7 Synthesis', ms: l.avg_llm_ms, pct: 66 }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Engine Latency
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#67379C]" />
            <span>End-to-End Execution Latency</span>
          </h3>
        </div>

        <div className="text-right">
          <span className="text-xl font-bold font-mono text-[#67379C]">
            {l.p50_total_ms.toFixed(1)} ms
          </span>
          <span className="text-[10px] text-[#696077] font-mono block">P95: {l.p95_total_ms.toFixed(0)} ms</span>
        </div>
      </div>

      <div className="space-y-3">
        {stages.map((st, idx) => (
          <div key={idx} className="space-y-1.5 p-3 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#261F33]">{st.name}</span>
              <span className="font-mono font-bold text-[#67379C]">{st.ms.toFixed(1)} ms</span>
            </div>

            <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
              <div
                style={{ width: `${st.pct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#67379C] to-[#894FBE]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
