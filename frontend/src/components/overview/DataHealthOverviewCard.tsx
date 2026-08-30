import React from 'react';
import { Activity, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { DataHealthOverviewResponse } from '../../types';
import { Badge } from '../common/Badge';

interface DataHealthOverviewCardProps {
  dataHealth: DataHealthOverviewResponse | null;
  onNavigateToHealth: () => void;
}

export const DataHealthOverviewCard: React.FC<DataHealthOverviewCardProps> = ({
  dataHealth,
  onNavigateToHealth
}) => {
  const sources = dataHealth?.sources || [
    { source_id: 'sales', name: 'Sales Pipeline (OLTP)', freshness_status: 'HEALTHY', completeness_score: 99.2 },
    { source_id: 'marketing', name: 'Marketing Attribution', freshness_status: 'WARNING', completeness_score: 87.4 },
    { source_id: 'inventory', name: 'Warehouse WMS', freshness_status: 'HEALTHY', completeness_score: 98.1 },
  ];

  const overallScore = dataHealth?.overall_health_score || 94.8;

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              SLA Monitoring
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#359769]" />
            <span>Data Health & Freshness</span>
          </h3>
        </div>

        <div className="text-right">
          <span className="text-xl font-bold font-mono text-[#359769]">
            {overallScore != null ? `${overallScore.toFixed(1)}%` : '94.8%'}
          </span>
          <span className="text-[10px] text-[#696077] font-mono block">Overall Index</span>
        </div>
      </div>

      {/* Progress Bars for Sources */}
      <div className="space-y-3.5">
        {sources.map((src) => {
          const isHealthy = src.freshness_status === 'HEALTHY';
          const isWarning = src.freshness_status === 'WARNING';
          const score = src.completeness_score || (isHealthy ? 98 : 86);

          return (
            <div key={src.source_id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#261F33]">{src.name.split('(')[0]}</span>
                <div className="flex items-center gap-2">
                  <Badge variant={isHealthy ? 'success' : isWarning ? 'warning' : 'danger'} size="xs">
                    {src.freshness_status}
                  </Badge>
                  <span className="font-mono text-[11px] font-bold text-[#696077]">
                    {score != null ? `${score.toFixed(0)}%` : '98%'}
                  </span>
                </div>
              </div>

              {/* Progress track */}
              <div className="h-2.5 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
                <div
                  style={{ width: `${Math.min(100, score)}%` }}
                  className={`h-full rounded-full transition-all duration-500 ${
                    isHealthy
                      ? 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                      : isWarning
                      ? 'bg-gradient-to-r from-[#D6802B] to-[#F0A85D]'
                      : 'bg-[#CD495B]'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="pt-2 border-t border-[#E9E0F2] flex items-center justify-between">
        <span className="text-[11px] text-[#696077] font-mono">
          Feed: {dataHealth?.reconciliation_status || 'Reconciled'}
        </span>
        <button
          onClick={onNavigateToHealth}
          className="text-xs font-semibold text-[#67379C] hover:text-[#894FBE] inline-flex items-center gap-1 transition-colors"
        >
          <span>View Source Health</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
