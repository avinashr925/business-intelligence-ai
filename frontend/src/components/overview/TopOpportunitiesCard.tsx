import React from 'react';
import { Target, ArrowRight, Package, AlertCircle, TrendingDown, Sparkles } from 'lucide-react';
import { MaterialMovementItem, EvidenceItem } from '../../types';
import { Badge } from '../common/Badge';

interface TopOpportunitiesCardProps {
  movements: MaterialMovementItem[];
  evidence?: EvidenceItem[];
  onSelectKpi: (kpiId: string) => void;
}

export const TopOpportunitiesCard: React.FC<TopOpportunitiesCardProps> = ({
  movements,
  evidence = [],
  onSelectKpi
}) => {
  const items = movements.slice(0, 3).map((m) => ({
    id: m.kpi_id,
    title: m.kpi_name,
    subtitle: m.primary_driver_summary,
    impact: m.formatted_change,
    isNegative: m.percentage_change < 0,
    priority: m.priority,
    zScore: m.z_score
  }));

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#894FBE] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Actionable Levers
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#67379C]" />
            <span>Top Strategic Opportunities</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#67379C] bg-[#EEE4F9] px-2.5 py-1 rounded-xl border border-[#D8CBE5] font-bold">
          {items.length} Priority Levers
        </span>
      </div>

      {/* List */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectKpi(item.id)}
            className="group p-3.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all cursor-pointer space-y-1.5 shadow-subtle"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant={item.priority === 'CRITICAL' ? 'danger' : 'warning'} size="xs">
                  {item.priority}
                </Badge>
                <span className="text-xs font-bold text-[#261F33] group-hover:text-[#67379C] transition-colors">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono font-bold ${
                    item.isNegative ? 'text-[#CD495B]' : 'text-[#359769]'
                  }`}
                >
                  {item.impact}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#696077] group-hover:text-[#67379C] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>

            <p className="text-[11px] text-[#696077] line-clamp-2 leading-relaxed">
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-2 text-[11px] text-[#696077] font-mono border-t border-[#E9E0F2] flex items-center justify-between">
        <span>Click item to switch intelligence context</span>
        <span className="text-[#67379C] font-semibold">Dual-filter verified</span>
      </div>
    </div>
  );
};
