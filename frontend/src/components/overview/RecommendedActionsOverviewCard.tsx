import React from 'react';
import { Zap, ArrowRight, CheckCircle, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import { RecommendedAction } from '../../types';
import { Badge } from '../common/Badge';

interface RecommendedActionsOverviewCardProps {
  actions: RecommendedAction[];
  onNavigateToActions: () => void;
  onSelectAction?: (action: RecommendedAction) => void;
}

export const RecommendedActionsOverviewCard: React.FC<RecommendedActionsOverviewCardProps> = ({
  actions,
  onNavigateToActions,
  onSelectAction
}) => {
  const displayActions = (actions || []).slice(0, 2);

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D6802B] font-bold bg-[#FDF3E9] px-2.5 py-0.5 rounded-full border border-[#F5D4B5]">
              Governed Decision Rights
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#D6802B]" />
            <span>Recommended Business Interventions</span>
          </h3>
        </div>

        <button
          onClick={onNavigateToActions}
          className="text-xs font-semibold text-[#67379C] hover:text-[#894FBE] inline-flex items-center gap-1 transition-colors"
        >
          <span>All Actions ({(actions || []).length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayActions.map((act) => (
          <div
            key={act.id}
            onClick={() => onSelectAction?.(act)}
            className="p-4 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all cursor-pointer space-y-2.5 flex flex-col justify-between shadow-subtle"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant={act.priority === 'CRITICAL' ? 'danger' : act.priority === 'HIGH' ? 'warning' : 'info'} size="xs">
                  {act.priority} PRIORITY
                </Badge>
                <span className="text-[10px] font-mono text-[#696077] bg-white px-2 py-0.5 rounded-full border border-[#D8CBE5]">
                  Status: {act.status}
                </span>
              </div>

              <h4 className="text-xs font-bold text-[#261F33] leading-snug">
                {act.title}
              </h4>

              <p className="text-[11px] text-[#696077] line-clamp-2 leading-relaxed">
                {act.description}
              </p>
            </div>

            {/* Metadata Footer */}
            <div className="pt-2 border-t border-[#E9E0F2] grid grid-cols-2 gap-2 text-[10px] font-mono text-[#696077]">
              <div>
                <span className="text-[#696077] block text-[9px] uppercase">Driver:</span>
                <span className="text-[#261F33] truncate block font-sans font-medium">{act.driver_name}</span>
              </div>
              <div>
                <span className="text-[#696077] block text-[9px] uppercase">Owner:</span>
                <span className="text-[#67379C] truncate block font-sans font-semibold">{act.owner_role}</span>
              </div>
              <div>
                <span className="text-[#696077] block text-[9px] uppercase">Confidence:</span>
                <span className="text-[#359769] block font-bold">{act.impact_confidence != null ? `${act.impact_confidence.toFixed(1)}%` : '90%'}</span>
              </div>
              <div>
                <span className="text-[#696077] block text-[9px] uppercase">Expected Impact:</span>
                <span className="text-[#261F33] font-bold block">
                  {act.expected_impact_pct != null ? `+${act.expected_impact_pct.toFixed(1)}%` : 'Unavailable'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
