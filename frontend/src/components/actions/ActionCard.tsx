import React from 'react';
import { Zap, CheckCircle2, Clock, AlertTriangle, ShieldCheck, UserCheck, ArrowRight } from 'lucide-react';
import { RecommendedAction } from '../../types';
import { Badge } from '../common/Badge';

interface ActionCardProps {
  action: RecommendedAction;
  onUpdateStatus: (action: RecommendedAction) => void;
  canExecute: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  action,
  onUpdateStatus,
  canExecute
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
      case 'COMPLETED':
        return <Badge variant="success" size="xs">{status}</Badge>;
      case 'IN_PROGRESS':
        return <Badge variant="violet" size="xs">IN PROGRESS</Badge>;
      case 'REJECTED':
        return <Badge variant="danger" size="xs">REJECTED</Badge>;
      default:
        return <Badge variant="warning" size="xs">PROPOSED</Badge>;
    }
  };

  return (
    <div className="p-5 rounded-3xl bg-white border border-[#D8CBE5] shadow-card space-y-4 flex flex-col justify-between hover:border-[#894FBE] transition-all">
      <div className="space-y-3">
        {/* Top Badges Row */}
        <div className="flex items-center justify-between">
          <Badge
            variant={action.priority === 'CRITICAL' ? 'danger' : action.priority === 'HIGH' ? 'warning' : 'info'}
            size="xs"
          >
            {action.priority} PRIORITY
          </Badge>
          {getStatusBadge(action.status)}
        </div>

        {/* Title & Description */}
        <h4 className="text-sm font-bold text-[#261F33] leading-snug">
          {action.title}
        </h4>

        <p className="text-xs text-[#696077] leading-relaxed">
          {action.description}
        </p>
      </div>

      {/* Structured Details Matrix */}
      <div className="space-y-3 pt-3 border-t border-[#E9E0F2]">
        <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#F9F7FC] p-3 rounded-2xl border border-[#D8CBE5]">
          <div>
            <span className="text-[#696077] block text-[10px]">Target Driver:</span>
            <span className="text-[#261F33] font-bold truncate block">{action.driver_name}</span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">Decision Owner:</span>
            <span className="text-[#67379C] font-bold truncate block">{action.owner_role}</span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">Expected Impact:</span>
            <span className="text-[#359769] font-bold">
              {action.expected_impact_pct != null ? `+${action.expected_impact_pct.toFixed(1)}%` : 'Unavailable'}
            </span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">Confidence:</span>
            <span className="text-[#67379C] font-bold">
              {action.impact_confidence != null ? `${action.impact_confidence.toFixed(1)}%` : '90%'}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onUpdateStatus(action)}
          disabled={!canExecute}
          className={`w-full py-2.5 px-4 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            canExecute
              ? 'bg-[#67379C] hover:bg-[#894FBE] text-white shadow-button-violet hover:scale-102'
              : 'bg-[#F9F7FC] text-[#696077] border border-[#D8CBE5] cursor-not-allowed'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>{canExecute ? 'Manage Decision Rights' : `Requires ${action.owner_role}`}</span>
        </button>
      </div>
    </div>
  );
};
