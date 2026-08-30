import React from 'react';
import { Database, CheckCircle2, Clock, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';
import { DataSourceHealthItem } from '../../types';
import { Badge } from '../common/Badge';

interface DataSourcesStatusCardProps {
  sources: DataSourceHealthItem[];
  onNavigateToHealth: () => void;
}

export const DataSourcesStatusCard: React.FC<DataSourcesStatusCardProps> = ({
  sources,
  onNavigateToHealth
}) => {
  const displaySources = sources.length > 0 ? sources : [
    {
      source_id: 'sales_oltp',
      name: 'Sales OLTP Postgres Feed',
      freshness_status: 'HEALTHY' as const,
      last_refresh_at: '12m ago',
      minutes_since_refresh: 12,
      grain: 'order_item',
      refresh_cadence_minutes: 15,
      freshness_sla_minutes: 15,
      record_count: 102400,
      completeness_score: 99.4,
      is_sla_breached: false,
      schema_definition: {}
    },
    {
      source_id: 'marketing_attribution',
      name: 'Marketing Multi-Touch Attribution',
      freshness_status: 'WARNING' as const,
      last_refresh_at: '1h 58m ago',
      minutes_since_refresh: 118,
      grain: 'session_id',
      refresh_cadence_minutes: 120,
      freshness_sla_minutes: 120,
      record_count: 45000,
      completeness_score: 88.2,
      is_sla_breached: false,
      schema_definition: {}
    },
    {
      source_id: 'warehouse_wms',
      name: 'Warehouse WMS Logistics Telemetry',
      freshness_status: 'HEALTHY' as const,
      last_refresh_at: '22m ago',
      minutes_since_refresh: 22,
      grain: 'sku_movement',
      refresh_cadence_minutes: 30,
      freshness_sla_minutes: 30,
      record_count: 89000,
      completeness_score: 98.7,
      is_sla_breached: false,
      schema_definition: {}
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#4676BE] font-bold bg-[#EEF4FC] px-2.5 py-0.5 rounded-full border border-[#C2DBF7]">
              Source Provenance
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Database className="w-4 h-4 text-[#4676BE]" />
            <span>Telemetry Source Lineage</span>
          </h3>
        </div>

        <button
          onClick={onNavigateToHealth}
          className="text-xs font-semibold text-[#67379C] hover:text-[#894FBE] inline-flex items-center gap-1 transition-colors"
        >
          <span>Health Matrix</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {displaySources.map((src) => {
          const isHealthy = src.freshness_status === 'HEALTHY';
          const isWarning = src.freshness_status === 'WARNING';

          return (
            <div
              key={src.source_id}
              className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2 shadow-subtle flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Badge variant={isHealthy ? 'success' : isWarning ? 'warning' : 'danger'} size="xs">
                    {src.freshness_status}
                  </Badge>
                  <span className="text-[10px] font-mono text-[#696077]">
                    SLA: {src.freshness_sla_minutes}m
                  </span>
                </div>

                <h5 className="text-xs font-bold text-[#261F33] leading-snug">
                  {src.name}
                </h5>
              </div>

              <div className="pt-2 border-t border-[#E9E0F2] flex items-center justify-between text-[10px] font-mono text-[#696077]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#67379C]" />
                  {src.last_refresh_at || `${src.minutes_since_refresh}m ago`}
                </span>
                <span className="font-bold text-[#261F33]">
                  {src.completeness_score != null ? `${src.completeness_score.toFixed(1)}%` : '99%'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
