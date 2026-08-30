import React, { useState, useEffect } from 'react';
import { Cpu, RefreshCw, Clock, DollarSign, Zap } from 'lucide-react';
import { api } from '../api/client';
import { TelemetryOverviewResponse } from '../types';
import { LatencyBreakdownCard } from '../components/telemetry/LatencyBreakdownCard';
import { TokenEconomicsCard } from '../components/telemetry/TokenEconomicsCard';
import { CacheMetricsCard } from '../components/telemetry/CacheMetricsCard';
import { LoadingState } from '../components/common/LoadingState';

export const TelemetryPage: React.FC = () => {
  const [telemetry, setTelemetry] = useState<TelemetryOverviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const res = await api.getTelemetry();
      setTelemetry(res);
    } catch (err) {
      console.error('Failed to load telemetry metrics:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Page Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#67379C] bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
                Runtime Telemetry & Performance
              </span>
              <span className="text-xs font-mono text-[#359769] bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
                Sub-250ms SLA
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
              Telemetry, Latency Profiling & Token Economics
            </h1>

            <p className="text-xs sm:text-sm text-[#696077] leading-relaxed">
              Real-time monitoring of deterministic SQL execution times, Laspeyres attribution computation, Gemini token consumption, and cache hit efficiency.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={loadData}
              className="p-2.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] text-[#696077] hover:text-[#67379C] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Grid of Telemetry Cards */}
      {isLoading ? (
        <LoadingState message="Collecting Real-Time Runtime Metrics..." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LatencyBreakdownCard latency={telemetry?.latency_summary || null} />
          <TokenEconomicsCard tokenEconomics={telemetry?.token_economics || null} />
          <CacheMetricsCard cacheMetrics={telemetry?.cache_summary || null} />
        </div>
      )}
    </div>
  );
};
