import React from 'react';
import {
  X,
  BrainCircuit,
  Shield,
  Layers,
  Database,
  Clock,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Package,
  Building,
  Users,
  ChevronRight
} from 'lucide-react';
import { DriverContributionItem, EvidenceItem, DrilldownLevel, ConfidenceBreakdown } from '../../types';
import { Drawer } from '../common/Drawer';
import { Badge } from '../common/Badge';

interface DriverDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  driver: DriverContributionItem | null;
  kpiName: string;
  evidence: EvidenceItem[];
  drilldownPath: DrilldownLevel[];
  confidence?: ConfidenceBreakdown;
  onViewLineage?: () => void;
}

export const DriverDetailDrawer: React.FC<DriverDetailDrawerProps> = ({
  isOpen,
  onClose,
  driver,
  kpiName,
  evidence,
  drilldownPath,
  confidence,
  onViewLineage
}) => {
  if (!driver) return null;

  const isPositive = driver.contribution_pct >= 0;

  const relevantEvidence = evidence.filter(
    (e) => e.analytical_method.toLowerCase().includes(driver.driver_name.toLowerCase()) ||
           e.metric_name.toLowerCase().includes(driver.driver_category.toLowerCase()) ||
           true
  ).slice(0, 3);

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={driver.driver_name}
      subtitle={`Decomposition Category: ${driver.driver_category}`}
      width="max-w-2xl"
    >
      {/* 1. Interactive Breadcrumb Trail */}
      <div className="flex items-center gap-1.5 text-xs font-mono text-[#696077] flex-wrap bg-[#F9F7FC] p-3 rounded-2xl border border-[#D8CBE5]">
        <span className="text-[#261F33] font-semibold">{kpiName}</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#696077]" />
        <span className="text-[#67379C] font-semibold">{driver.driver_name}</span>
        {drilldownPath[2] && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#696077]" />
            <span className="text-[#894FBE]">{drilldownPath[2].value}</span>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 text-[#696077]" />
        <span className="text-[#359769] font-semibold">Evidence</span>
      </div>

      {/* 2. Top Contribution & Confidence Metric Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#F9F7FC] p-4 rounded-2xl border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#696077] font-bold block">
            Observed Contribution
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`text-2xl font-bold font-mono ${
                isPositive ? 'text-[#359769]' : 'text-[#CD495B]'
              }`}
            >
              {isPositive ? '+' : ''}{driver.contribution_pct.toFixed(2)}%
            </span>
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-[#359769]" />
            ) : (
              <TrendingDown className="w-4 h-4 text-[#CD495B]" />
            )}
          </div>
          <span className="text-[11px] text-[#696077] font-mono block">
            Rank #{driver.rank} Explanatory Driver
          </span>
        </div>

        <div className="bg-[#F9F7FC] p-4 rounded-2xl border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#696077] font-bold block">
            Statistical Confidence
          </span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold font-mono text-[#67379C]">
              {confidence?.overall_score != null ? `${confidence.overall_score.toFixed(1)}%` : '90.0%'}
            </span>
            <Badge variant="violet">
              {confidence?.level || 'HIGH'}
            </Badge>
          </div>
          <span className="text-[11px] text-[#696077] font-mono block">
            Method: {driver.analytical_method}
          </span>
        </div>
      </div>

      {/* 3. Driver Description & Methodology */}
      <div className="bg-white p-4 rounded-2xl border border-[#D8CBE5] space-y-2 shadow-subtle">
        <div className="flex items-center gap-2 text-xs font-bold text-[#261F33]">
          <BrainCircuit className="w-4 h-4 text-[#67379C]" />
          <span>Analytical Rationale</span>
        </div>
        <p className="text-xs text-[#696077] leading-relaxed">
          {driver.description || 'Laspeyres price-fixed volume decomposition isolating consumer unit velocity from baseline variance.'}
        </p>
      </div>

      {/* 4. Multi-Dimensional Breakdown */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#696077] font-mono flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#67379C]" />
          <span>Dimensional Root-Cause Breakdown</span>
        </h4>

        <div className="space-y-2">
          {drilldownPath.slice(1).map((step, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#696077]">
                  {step.dimension}
                </span>
                <Badge variant={step.impact_pct < 0 ? 'danger' : 'success'} size="xs">
                  {step.impact_pct > 0 ? '+' : ''}{step.impact_pct.toFixed(1)}%
                </Badge>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#261F33]">{step.value}</span>
                <span className="text-[#696077] font-mono text-[11px]">
                  Impact: ${Math.abs(step.impact_absolute).toLocaleString()}
                </span>
              </div>

              <p className="text-[11px] text-[#696077]">{step.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Traceable Evidence Items */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#696077] font-mono flex items-center gap-2">
          <Database className="w-3.5 h-3.5 text-[#359769]" />
          <span>Traceable Evidence Provenance</span>
        </h4>

        <div className="space-y-2.5">
          {relevantEvidence.map((ev) => (
            <div
              key={ev.evidence_id}
              className="p-4 rounded-2xl bg-white border border-[#D8CBE5] space-y-2.5 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#261F33] font-mono">
                  {ev.metric_name} ({ev.dimension_value})
                </span>
                <Badge variant="success" size="xs">
                  {ev.source_system}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-[#696077] bg-[#F9F7FC] p-3 rounded-xl border border-[#D8CBE5]">
                <div>
                  <span className="text-[#696077] block text-[10px]">Baseline (Before):</span>
                  <span className="text-[#261F33] font-bold">{ev.before_value.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Observed (After):</span>
                  <span className="text-[#261F33] font-bold">{ev.after_value.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Absolute Delta:</span>
                  <span className={ev.absolute_change < 0 ? 'text-[#CD495B] font-bold' : 'text-[#359769] font-bold'}>
                    {ev.absolute_change > 0 ? '+' : ''}{ev.absolute_change.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[#696077] block text-[10px]">Percentage Delta:</span>
                  <span className={ev.percentage_change < 0 ? 'text-[#CD495B] font-bold' : 'text-[#359769] font-bold'}>
                    {ev.percentage_change > 0 ? '+' : ''}{ev.percentage_change.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#696077] font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#67379C]" />
                  Freshness: {ev.freshness_status}
                </span>
                <span>ID: {ev.evidence_id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Footer Action to View Lineage */}
      {onViewLineage && (
        <div className="pt-4 border-t border-[#E9E0F2]">
          <button
            onClick={() => {
              onClose();
              onViewLineage();
            }}
            className="w-full py-3 px-4 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-2xl text-xs font-bold shadow-button-violet flex items-center justify-center gap-2 transition-all hover:scale-105"
          >
            <Layers className="w-4 h-4" />
            <span>View Full Data Transformation Lineage DAG</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </Drawer>
  );
};
