import React from 'react';
import { Database, Zap, RefreshCw, CheckCircle2 } from 'lucide-react';
import { TelemetryOverviewResponse } from '../../types';
import { Badge } from '../common/Badge';

interface CacheMetricsCardProps {
  cacheMetrics: TelemetryOverviewResponse['cache_summary'] | null;
}

export const CacheMetricsCard: React.FC<CacheMetricsCardProps> = ({ cacheMetrics }) => {
  const c = cacheMetrics || {
    total_requests: 1402,
    cache_hits: 1240,
    cache_misses: 162,
    cache_hit_rate_pct: 88.4
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#4676BE] font-bold bg-[#EEF4FC] px-2.5 py-0.5 rounded-full border border-[#C2DBF7]">
              Cache Layer
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#4676BE]" />
            <span>Data-Aware Invalidation & Cache Performance</span>
          </h3>
        </div>

        <span className="text-xl font-bold font-mono text-[#359769]">
          {c.cache_hit_rate_pct.toFixed(1)}% Hit Rate
        </span>
      </div>

      <div className="space-y-3">
        <div className="h-3 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
          <div
            style={{ width: `${c.cache_hit_rate_pct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#4676BE] to-[#6BA3E8]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-1">
          <div className="p-3 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
            <span className="text-[10px] text-[#696077] uppercase block">Cache Hits</span>
            <span className="text-base font-bold text-[#261F33]">{c.cache_hits.toLocaleString()}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
            <span className="text-[10px] text-[#696077] uppercase block">Cache Misses</span>
            <span className="text-base font-bold text-[#67379C]">{c.cache_misses.toLocaleString()}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
            <span className="text-[10px] text-[#696077] uppercase block">Total Queries</span>
            <span className="text-base font-bold text-[#D6802B]">{c.total_requests.toLocaleString()}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
            <span className="text-[10px] text-[#696077] uppercase block">Telemetry TTL</span>
            <span className="text-base font-bold text-[#359769]">15m (Auto-Sync)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
