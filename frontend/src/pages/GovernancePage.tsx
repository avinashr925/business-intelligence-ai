import React, { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw, Lock, Database, Binary, CheckCircle2, History } from 'lucide-react';
import { api } from '../api/client';
import { GovernanceOverviewResponse, AuditLogItem } from '../types';
import { SemanticContractTable } from '../components/governance/SemanticContractTable';
import { MethodRegistry } from '../components/governance/MethodRegistry';
import { AccessPolicyMatrix } from '../components/governance/AccessPolicyMatrix';
import { AuditLogTable } from '../components/governance/AuditLogTable';
import { LoadingState } from '../components/common/LoadingState';
import { Badge } from '../components/common/Badge';

export const GovernancePage: React.FC = () => {
  const [govData, setGovData] = useState<GovernanceOverviewResponse | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [govRes, logsRes] = await Promise.all([
        api.getGovernance().catch(() => null),
        api.getAuditLogs().catch(() => [])
      ]);
      if (govRes) setGovData(govRes);
      if (logsRes) setAuditLogs(logsRes);
    } catch (err) {
      console.error('Failed to load governance overview:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const trustPrinciples = [
    { title: 'Trace Claims to Source Data', desc: 'Every analytical assertion links directly to primary OLTP orders or WMS events.' },
    { title: 'Expose Uncertainty & Abstain', desc: 'If signals are contradictory or stale, the system transparently refrains from overclaiming.' },
    { title: 'Server-Side Authorization', desc: 'Domain boundaries are enforced in the API gateway, not solely in frontend rendering.' },
    { title: 'Non-LLM Mathematical Core', desc: 'Calculations rely strictly on deterministic Laspeyres and Paasche SQL transformations.' },
    { title: 'Immutable Audit Trail', desc: 'All state transitions, feedback submissions, and overrides are logged permanently.' }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Top Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#67379C] bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
                Governed Enterprise Trust
              </span>
              <span className="text-xs font-mono text-[#359769] bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Deterministic Rigor
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
              Governance, Semantic Contracts & Security Policies
            </h1>

            <p className="text-xs sm:text-sm text-[#696077] leading-relaxed">
              BusinessIntelligence.ai guarantees that every metric is defined by a single version of truth, computed through registered deterministic algorithms, protected by server-side RBAC, and permanently audited.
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

      {/* 2. Trust Principles Grid */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-[#261F33] uppercase font-mono tracking-wider">
          Enterprise Trust Principles:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {trustPrinciples.map((tp, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#67379C]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
                <span className="leading-snug">{tp.title}</span>
              </div>
              <p className="text-[11px] text-[#696077] font-mono leading-relaxed">{tp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Semantic Contracts Table */}
      <SemanticContractTable contracts={govData?.semantic_contracts || []} />

      {/* 4. Deterministic Method Registry */}
      <MethodRegistry methods={govData?.methods || []} />

      {/* 5. Access Policy Matrix */}
      <AccessPolicyMatrix />

      {/* 6. Audit Log Table */}
      <AuditLogTable logs={auditLogs} />
    </div>
  );
};
