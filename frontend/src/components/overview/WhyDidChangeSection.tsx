import React, { useState } from 'react';
import { BrainCircuit, ArrowRight, ShieldCheck, HelpCircle, ChevronRight, Info } from 'lucide-react';
import { DriverContributionItem, AnalysisResponse } from '../../types';
import { DriverDetailDrawer } from './DriverDetailDrawer';
import { Badge } from '../common/Badge';

interface WhyDidChangeSectionProps {
  analysis: AnalysisResponse | null;
  selectedKpiName: string;
  onViewLineage?: () => void;
  isLoading?: boolean;
}

export const WhyDidChangeSection: React.FC<WhyDidChangeSectionProps> = ({
  analysis,
  selectedKpiName,
  onViewLineage,
  isLoading = false
}) => {
  const [selectedDriver, setSelectedDriver] = useState<DriverContributionItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-7 shadow-card space-y-4 animate-pulse">
        <div className="h-6 w-48 bg-[#EEE4F9] rounded-lg" />
        <div className="space-y-3 pt-2">
          <div className="h-12 bg-[#F9F7FC] rounded-2xl" />
          <div className="h-12 bg-[#F9F7FC] rounded-2xl" />
          <div className="h-12 bg-[#F9F7FC] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!analysis || !analysis.ranked_drivers || analysis.ranked_drivers.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-7 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#261F33] flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-[#67379C]" />
            <span>Why Did {selectedKpiName} Change?</span>
          </h3>
        </div>
        <p className="text-xs text-[#696077]">
          Select an active KPI above to execute mathematical Laspeyres & Paasche decomposition.
        </p>
      </div>
    );
  }

  const drivers = analysis.ranked_drivers;
  const maxContribution = Math.max(...drivers.map(d => Math.abs(d.contribution_pct)), 1);

  const handleRowClick = (driver: DriverContributionItem) => {
    setSelectedDriver(driver);
    setIsDrawerOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9E0F2] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
                Mathematical Decomposition
              </span>
              {analysis.decomposition_reconciled && (
                <Badge variant="success" size="xs">
                  <ShieldCheck className="w-3 h-3" />
                  100% Reconciled
                </Badge>
              )}
            </div>
            <h3 className="text-lg font-bold text-[#261F33] tracking-tight mt-1">
              Why Did {analysis.kpi_name} Move {analysis.formatted_change}?
            </h3>
          </div>

          <span className="text-xs font-mono text-[#696077] bg-[#F9F7FC] px-3 py-1.5 rounded-xl border border-[#D8CBE5] self-start sm:self-auto">
            Residual: <strong className="text-[#67379C]">{analysis.reconciliation_residual_pct}%</strong>
          </span>
        </div>

        {/* Contribution Rows */}
        <div className="space-y-3">
          {drivers.map((d) => {
            const isPositive = d.contribution_pct >= 0;
            const barWidthPct = Math.min(100, (Math.abs(d.contribution_pct) / maxContribution) * 100);

            return (
              <div
                key={d.driver_name}
                onClick={() => handleRowClick(d)}
                className="group p-4 rounded-2xl bg-[#F9F7FC] hover:bg-[#F5EEFC] border border-[#D8CBE5] hover:border-[#894FBE] transition-all duration-200 cursor-pointer space-y-2 shadow-subtle"
              >
                {/* Row Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-white border border-[#D8CBE5] flex items-center justify-center text-xs font-bold font-mono text-[#67379C]">
                      {d.rank}
                    </span>
                    <div>
                      <span className="text-sm font-bold text-[#261F33] group-hover:text-[#67379C] transition-colors">
                        {d.driver_name}
                      </span>
                      <span className="text-[10px] font-mono text-[#696077] ml-2 uppercase">
                        ({d.driver_category})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-sm font-mono font-bold ${
                        isPositive ? 'text-[#359769]' : 'text-[#CD495B]'
                      }`}
                    >
                      {isPositive ? '+' : ''}{d.contribution_pct.toFixed(2)}%
                    </span>
                    <span className="text-xs text-[#67379C] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 font-semibold">
                      Details <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Horizontal Bar */}
                <div className="h-3 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
                  <div
                    style={{ width: `${barWidthPct}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      isPositive
                        ? 'bg-gradient-to-r from-[#359769] to-[#57C48F]'
                        : 'bg-gradient-to-r from-[#67379C] to-[#894FBE]'
                    }`}
                  />
                </div>

                {/* Short Snippet */}
                <p className="text-[11px] text-[#696077] leading-relaxed line-clamp-1">
                  {d.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Explanatory Footer Banner */}
        <div className="pt-2 flex items-center justify-between text-xs text-[#696077] font-mono border-t border-[#E9E0F2]">
          <span className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#67379C]" />
            Click any driver bar to inspect SKU, warehouse, and evidence lineage
          </span>
          <span className="text-[#67379C] font-semibold">
            {analysis.materiality_priority} Priority Event
          </span>
        </div>
      </div>

      {/* Driver Detail Drawer */}
      <DriverDetailDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        driver={selectedDriver}
        kpiName={analysis.kpi_name}
        evidence={analysis.evidence || []}
        drilldownPath={analysis.drilldown_path || []}
        confidence={analysis.confidence}
        onViewLineage={onViewLineage}
      />
    </>
  );
};
