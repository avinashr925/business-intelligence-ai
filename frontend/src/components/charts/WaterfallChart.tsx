import React from 'react';
import { DriverContributionItem } from '../../types';

interface WaterfallChartProps {
  drivers: DriverContributionItem[];
  totalPctChange: number;
  residualPct?: number;
  onSelectDriver?: (driver: DriverContributionItem) => void;
}

export const WaterfallChart: React.FC<WaterfallChartProps> = ({
  drivers,
  totalPctChange,
  residualPct = 0.0,
  onSelectDriver
}) => {
  if (!drivers || drivers.length === 0) {
    return <div className="text-xs text-[#696077] text-center py-4 font-mono">No driver decomposition data available</div>;
  }

  let runningTotal = 0;
  const items = drivers.map((d) => {
    const start = runningTotal;
    const end = runningTotal + d.contribution_pct;
    runningTotal = end;
    return {
      driver: d,
      name: d.driver_name,
      value: d.contribution_pct,
      start,
      end,
      isPositive: d.contribution_pct >= 0,
      direction: d.direction
    };
  });

  const maxVal = Math.max(10, Math.abs(totalPctChange) * 1.3);

  return (
    <div className="w-full py-2 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#696077] font-mono">
          Laspeyres & Paasche Decomposition Waterfall
        </h4>
        <span className="text-xs font-mono text-[#696077]">
          Net Observed Delta: <strong className={totalPctChange >= 0 ? 'text-[#359769]' : 'text-[#CD495B]'}>
            {totalPctChange != null ? `${totalPctChange > 0 ? '+' : ''}${totalPctChange.toFixed(1)}%` : '0%'}
          </strong>
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const widthPct = Math.min(100, (Math.abs(item.value) / maxVal) * 100);
          return (
            <div
              key={idx}
              onClick={() => onSelectDriver?.(item.driver)}
              className="space-y-1.5 p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] hover:border-[#894FBE] hover:bg-[#F5EEFC] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-[#261F33] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-lg bg-white text-[10px] flex items-center justify-center font-mono text-[#67379C] font-bold border border-[#D8CBE5]">
                    {idx + 1}
                  </span>
                  <span className="group-hover:text-[#67379C] transition-colors font-semibold">
                    {item.name}
                  </span>
                </span>
                <span
                  className={`font-mono font-bold ${
                    item.isPositive ? 'text-[#359769]' : 'text-[#CD495B]'
                  }`}
                >
                  {item.isPositive ? '+' : ''}
                  {item.value != null ? item.value.toFixed(2) : '0.00'}%
                </span>
              </div>

              {/* Visual Contribution Bar */}
              <div className="h-3 bg-[#EEE4F9] rounded-full overflow-hidden flex items-center p-0.5 border border-[#D8CBE5]">
                <div
                  style={{ width: `${widthPct}%` }}
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.isPositive
                      ? 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                      : 'bg-gradient-to-r from-[#67379C] to-[#894FBE]'
                  }`}
                />
              </div>
            </div>
          );
        })}

        {/* Reconciled Net Total Bar */}
        <div className="pt-3 border-t border-[#E9E0F2] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#261F33]">Net Reconciled KPI Movement</span>
            <span className={`font-mono ${totalPctChange >= 0 ? 'text-[#359769]' : 'text-[#CD495B]'}`}>
              {totalPctChange != null ? `${totalPctChange > 0 ? '+' : ''}${totalPctChange.toFixed(2)}%` : '0%'}
            </span>
          </div>
          <div className="h-3.5 bg-[#EEE4F9] rounded-full overflow-hidden flex items-center p-0.5 border border-[#D8CBE5]">
            <div
              style={{ width: `${Math.min(100, (Math.abs(totalPctChange) / maxVal) * 100)}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#67379C] to-[#894FBE] transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
