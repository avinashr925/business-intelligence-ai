import React from 'react';
import { Layers, ChevronRight, ArrowDownRight, TrendingDown, TrendingUp } from 'lucide-react';
import { DrilldownLevel } from '../../types';
import { Badge } from '../common/Badge';

interface DriverDrilldownTreeProps {
  drilldownPath: DrilldownLevel[];
  onSelectNode?: (node: DrilldownLevel) => void;
}

export const DriverDrilldownTree: React.FC<DriverDrilldownTreeProps> = ({
  drilldownPath,
  onSelectNode
}) => {
  if (!drilldownPath || drilldownPath.length === 0) {
    return <div className="text-xs text-[#696077] py-4 font-mono">No drilldown path computed</div>;
  }

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Dimensional Path
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#67379C]" />
            <span>Root-Cause Drilldown Hierarchy</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          {drilldownPath.length} Levels Isolated
        </span>
      </div>

      {/* Drilldown Steps */}
      <div className="space-y-3">
        {drilldownPath.map((step, idx) => {
          const isNegative = step.impact_pct < 0;
          return (
            <div
              key={idx}
              onClick={() => onSelectNode?.(step)}
              className="p-4 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all cursor-pointer space-y-2 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-white border border-[#D8CBE5] text-[11px] font-mono font-bold text-[#67379C] flex items-center justify-center">
                    L{idx + 1}
                  </span>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#696077] block font-semibold">
                      {step.dimension}
                    </span>
                    <span className="text-xs font-bold text-[#261F33]">
                      {step.value}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isNegative ? 'text-[#CD495B]' : 'text-[#359769]'
                    }`}
                  >
                    {step.impact_pct > 0 ? '+' : ''}{step.impact_pct.toFixed(1)}%
                  </span>
                  <Badge variant={isNegative ? 'danger' : 'success'} size="xs">
                    ${Math.abs(step.impact_absolute).toLocaleString()}
                  </Badge>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
                <div
                  style={{ width: `${Math.min(100, Math.abs(step.impact_pct) * 8)}%` }}
                  className={`h-full rounded-full ${
                    isNegative
                      ? 'bg-gradient-to-r from-[#67379C] to-[#894FBE]'
                      : 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                  }`}
                />
              </div>

              <p className="text-[11px] text-[#696077] leading-relaxed font-sans">
                {step.details}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
