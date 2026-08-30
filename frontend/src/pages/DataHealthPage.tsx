import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Database, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client';
import { DataHealthOverviewResponse } from '../types';
import { SourceFreshnessCard } from '../components/data_health/SourceFreshnessCard';
import { DataQualityIssuesTable } from '../components/data_health/DataQualityIssuesTable';
import { LoadingState } from '../components/common/LoadingState';

export const DataHealthPage: React.FC = () => {
  const [healthData, setHealthData] = useState<DataHealthOverviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const res = await api.getDataHealth();
      setHealthData(res);
    } catch (err) {
      console.error('Failed to load data health:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Top Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#359769] bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
                Continuous Telemetry SLAs
              </span>
              <span className="text-xs font-mono text-[#67379C] bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Zero Contradictions
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
              Data Health, Freshness & Quality Watchdogs
            </h1>

            <p className="text-xs sm:text-sm text-[#696077] leading-relaxed">
              Monitoring real-time ingestion pipelines across Sales OLTP (15m SLA), Marketing Attribution (120m SLA), and Warehouse WMS (30m SLA). Feeds are reconciled to prevent invalid or misleading downstream AI insights.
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

      {/* 2. Sources Health Grid */}
      {isLoading ? (
        <LoadingState message="Probing Telemetry Feed Health & SLAs..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(healthData?.sources || []).map((source) => (
            <SourceFreshnessCard key={source.source_id} source={source} />
          ))}
        </div>
      )}

      {/* 3. Data Quality Issues Table */}
      <DataQualityIssuesTable issues={healthData?.quality_checks || []} />
    </div>
  );
};
