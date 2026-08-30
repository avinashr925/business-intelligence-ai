import React from 'react';
import { Database, Clock, ShieldCheck, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { EvidenceItem } from '../../types';
import { Badge } from '../common/Badge';

interface EvidenceInspectorProps {
  evidence: EvidenceItem[];
  onSelectEvidence?: (item: EvidenceItem) => void;
}

export const EvidenceInspector: React.FC<EvidenceInspectorProps> = ({
  evidence,
  onSelectEvidence
}) => {
  if (!evidence || evidence.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-7 shadow-card text-center space-y-2">
        <Database className="w-8 h-8 text-[#696077] mx-auto" />
        <h4 className="text-sm font-bold text-[#261F33]">No Traceable Evidence Attached</h4>
        <p className="text-xs text-[#696077] font-mono">
          Run an investigation on an active KPI to inspect source facts and reconciliation logs.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              Lineage Verification
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Database className="w-4 h-4 text-[#359769]" />
            <span>Traceable Evidence & Provenance</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#359769] bg-[#EBF7F1] px-2.5 py-1 rounded-xl border border-[#B8E5CF] font-bold">
          {evidence.length} Ground Truth Facts
        </span>
      </div>

      {/* Evidence List */}
      <div className="space-y-3">
        {evidence.map((item) => {
          const isNegative = item.percentage_change < 0;

          return (
            <div
              key={item.evidence_id}
              onClick={() => onSelectEvidence?.(item)}
              className="p-4 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all cursor-pointer space-y-2.5 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#261F33] font-mono">
                    {item.metric_name}
                  </span>
                  {item.dimension_value && (
                    <span className="text-xs font-mono text-[#67379C] font-semibold">
                      [{item.dimension_value}]
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="violet" size="xs">
                    {item.source_system}
                  </Badge>
                  <span className="text-[11px] font-mono text-[#696077]">
                    Conf: {item.confidence_score != null ? `${item.confidence_score.toFixed(0)}%` : '90%'}
                  </span>
                </div>
              </div>

              {/* Numerical comparison grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono bg-white p-3 rounded-xl border border-[#D8CBE5]">
                <div>
                  <span className="text-[#696077] block text-[10px]">Baseline:</span>
                  <span className="text-[#261F33] font-bold">{item.before_value.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Observed:</span>
                  <span className="text-[#261F33] font-bold">{item.after_value.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Absolute Delta:</span>
                  <span className={item.absolute_change < 0 ? 'text-[#CD495B] font-bold' : 'text-[#359769] font-bold'}>
                    {item.absolute_change > 0 ? '+' : ''}{item.absolute_change.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Percentage Delta:</span>
                  <span className={item.percentage_change < 0 ? 'text-[#CD495B] font-bold' : 'text-[#359769] font-bold'}>
                    {item.percentage_change > 0 ? '+' : ''}{item.percentage_change != null ? item.percentage_change.toFixed(1) : '0.0'}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#696077] font-mono pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#67379C]" />
                  Freshness: <strong className="text-[#261F33]">{item.freshness_status}</strong>
                </span>
                <span>UUID: {item.evidence_id}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
