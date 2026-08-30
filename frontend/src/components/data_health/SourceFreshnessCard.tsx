import React from 'react';
import { Database, Clock, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DataSourceHealthItem } from '../../types';
import { Badge } from '../common/Badge';

interface SourceFreshnessCardProps {
  source: DataSourceHealthItem;
}

export const SourceFreshnessCard: React.FC<SourceFreshnessCardProps> = ({ source }) => {
  const isHealthy = source.freshness_status === 'HEALTHY';
  const isWarning = source.freshness_status === 'WARNING';
  const score = source.completeness_score || (isHealthy ? 99 : 88);

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-5 sm:p-6 shadow-card space-y-4 hover:border-[#894FBE] transition-all flex flex-col justify-between">
      <div className="space-y-3">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="w-8 h-8 rounded-xl bg-[#EEE4F9] flex items-center justify-center text-[#67379C]">
            <Database className="w-4 h-4" />
          </div>
          <Badge variant={isHealthy ? 'success' : isWarning ? 'warning' : 'danger'} size="xs">
            {source.freshness_status}
          </Badge>
        </div>

        {/* Name */}
        <div>
          <h4 className="text-sm font-bold text-[#261F33] leading-snug">
            {source.name}
          </h4>
          <span className="text-[11px] font-mono text-[#696077]">
            Source ID: {source.source_id}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="space-y-2.5 pt-2 border-t border-[#E9E0F2]">
        <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#F9F7FC] p-3 rounded-2xl border border-[#D8CBE5]">
          <div>
            <span className="text-[#696077] block text-[10px]">Last Refresh:</span>
            <span className="text-[#261F33] font-bold">{source.last_refresh_at || `${source.minutes_since_refresh}m ago`}</span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">SLA Threshold:</span>
            <span className="text-[#67379C] font-bold">{source.freshness_sla_minutes} minutes</span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">Completeness:</span>
            <span className="text-[#359769] font-bold">{score.toFixed(1)}%</span>
          </div>
          <div>
            <span className="text-[#696077] block text-[10px]">Record Count:</span>
            <span className="text-[#261F33] font-bold">
              {source.record_count?.toLocaleString() || '102,400'}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
          <div
            style={{ width: `${Math.min(100, score)}%` }}
            className={`h-full rounded-full ${
              isHealthy
                ? 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                : isWarning
                ? 'bg-gradient-to-r from-[#D6802B] to-[#F0A85D]'
                : 'bg-[#CD495B]'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
