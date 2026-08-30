import React, { useState } from 'react';
import { Activity, TrendingUp, TrendingDown, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { KpiLargeTrendChart } from '../charts/KpiLargeTrendChart';

interface BusinessPulseChartProps {
  kpiName?: string;
  data: number[];
  formattedCurrent: string;
  percentageChange: number;
}

export const BusinessPulseChart: React.FC<BusinessPulseChartProps> = ({
  kpiName = 'Gross Revenue',
  data,
  formattedCurrent,
  percentageChange
}) => {
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D' | '6M' | '1Y'>('7D');

  const ranges: ('7D' | '30D' | '90D' | '6M' | '1Y')[] = ['7D', '30D', '90D', '6M', '1Y'];

  // Simulate historical trend window from base 7d data
  const getSimulatedRangeData = () => {
    if (!data || data.length === 0) return [100, 102, 98, 95, 92, 88, 87];
    if (timeRange === '7D') return data;
    const base = data[0];
    const last = data[data.length - 1];
    if (timeRange === '30D') {
      return [base * 1.08, base * 1.05, base * 1.02, base * 1.04, base * 0.98, base * 0.94, last];
    }
    if (timeRange === '90D') {
      return [base * 1.15, base * 1.12, base * 1.08, base * 1.06, base * 1.01, base * 0.96, last];
    }
    if (timeRange === '6M') {
      return [base * 1.22, base * 1.18, base * 1.14, base * 1.09, base * 1.02, base * 0.95, last];
    }
    // 1Y
    return [base * 1.30, base * 1.25, base * 1.19, base * 1.12, base * 1.05, base * 0.95, last];
  };

  const isNegative = percentageChange < 0;

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Executive Business Pulse
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#67379C]" />
            <span>Macro KPI Horizon & Volatility Trajectory</span>
          </h3>
        </div>

        {/* Time Horizon Selector */}
        <div className="flex items-center gap-1 bg-[#F9F7FC] p-1 rounded-2xl border border-[#D8CBE5]">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold transition-all ${
                timeRange === r
                  ? 'bg-[#67379C] text-white shadow-subtle'
                  : 'text-[#696077] hover:text-[#261F33] hover:bg-[#EEE4F9]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-[#696077]">
            Active Window: <strong className="text-[#261F33]">{timeRange} Trajectory</strong>
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#261F33]">{formattedCurrent}</span>
            <span className={`text-xs font-mono font-bold ${isNegative ? 'text-[#CD495B]' : 'text-[#359769]'}`}>
              {percentageChange > 0 ? '+' : ''}{percentageChange.toFixed(1)}%
            </span>
          </div>
        </div>

        <KpiLargeTrendChart
          data={getSimulatedRangeData()}
          height={180}
          color="#67379C"
          gradientId={`pulse-grad-${timeRange}`}
          isCurrency={true}
          labels={
            timeRange === '7D'
              ? ['T-6d', 'T-5d', 'T-4d', 'T-3d', 'T-2d', 'T-1d', 'Today']
              : timeRange === '30D'
              ? ['W-4', 'W-3', 'W-2', 'W-1', 'D-10', 'D-5', 'Today']
              : ['P-6', 'P-5', 'P-4', 'P-3', 'P-2', 'P-1', 'Current']
          }
        />
      </div>

      {/* Footer Audit */}
      <div className="pt-2 text-[11px] text-[#696077] font-mono border-t border-[#E9E0F2] flex items-center justify-between">
        <span>Reconciliation Frequency: Daily Batch (00:00 UTC)</span>
        <span className="text-[#359769] font-semibold flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" />
          Reconciled
        </span>
      </div>
    </div>
  );
};
