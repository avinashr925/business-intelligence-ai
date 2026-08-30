import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Database,
  Target,
  BrainCircuit,
  FileCheck2,
  Zap,
  TrendingDown,
  ShieldCheck,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { Badge } from '../common/Badge';

interface HeroSectionProps {
  onExplore: () => void;
  onSeeHowItWorks: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onSeeHowItWorks }) => {
  const { kpiCards, analysis } = useAnalysis();

  const revenueCard = kpiCards.find(c => c.id === 'revenue') || kpiCards[0];

  const dataFlowSteps = [
    { id: '1', title: 'Data', desc: 'Sales, Mkt & WMS', icon: <Database className="w-4 h-4 text-[#4676BE]" />, bg: 'bg-[#EEF4FC]', border: 'border-[#C2DBF7]' },
    { id: '2', title: 'KPI', desc: 'Reconciled Metric', icon: <Target className="w-4 h-4 text-[#67379C]" />, bg: 'bg-[#EEE4F9]', border: 'border-[#D8CBE5]' },
    { id: '3', title: 'Driver', desc: 'Laspeyres Math', icon: <BrainCircuit className="w-4 h-4 text-[#894FBE]" />, bg: 'bg-[#F5EEFC]', border: 'border-[#E2D4F2]' },
    { id: '4', title: 'Evidence', desc: 'Traceable Provenance', icon: <FileCheck2 className="w-4 h-4 text-[#359769]" />, bg: 'bg-[#EBF7F1]', border: 'border-[#B8E5CF]' },
    { id: '5', title: 'Action', desc: 'Governed Levers', icon: <Zap className="w-4 h-4 text-[#D6802B]" />, bg: 'bg-[#FDF3E9]', border: 'border-[#F5D4B5]' }
  ];

  return (
    <div className="space-y-8">
      {/* 2-Column Hero Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-10 lg:p-12 shadow-card relative overflow-hidden">
        {/* Subtle background lavender gradient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#EEE4F9] to-transparent rounded-full blur-3xl pointer-events-none opacity-60" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEE4F9] text-[#67379C] border border-[#D8CBE5] text-xs font-mono font-bold tracking-tight">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Evidence-First Decision Intelligence</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#261F33] tracking-tight leading-[1.15]">
              Turn Business Data Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#67379C] to-[#894FBE]">
                Confident Decisions.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#696077] leading-relaxed max-w-2xl">
              BusinessIntelligence.ai connects KPI movement, analytical drivers, evidence, confidence, and action in one guided decision-intelligence workflow. Grounded in deterministic mathematics, governed semantic contracts, and verifiable data provenance.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={onExplore}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-2xl text-xs sm:text-sm font-bold shadow-button-violet transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Intelligence</span>
              </button>

              <button
                onClick={onSeeHowItWorks}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F9F7FC] hover:bg-[#EEE4F9] text-[#261F33] border border-[#D8CBE5] rounded-2xl text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>See How It Works</span>
                <ArrowRight className="w-4 h-4 text-[#67379C]" />
              </button>
            </div>

            {/* Micro Feature Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#E9E0F2] text-xs font-mono text-[#696077]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
                <span className="truncate">Non-LLM Math Core</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
                <span className="truncate">100% Traceable</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0" />
                <span className="truncate">Principled Abstention</span>
              </div>
            </div>
          </div>

          {/* Right Column: Miniature BI Dashboard Preview */}
          <div className="lg:col-span-5 bg-[#F9F7FC] rounded-2xl sm:rounded-3xl border border-[#D8CBE5] p-5 sm:p-6 shadow-subtle space-y-4">
            <div className="flex items-center justify-between border-b border-[#D8CBE5] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#359769] animate-pulse" />
                <span className="text-xs font-bold text-[#261F33] font-mono">Live KPI Preview</span>
              </div>
              <Badge variant="violet" size="xs">
                {revenueCard?.status || 'CRITICAL'}
              </Badge>
            </div>

            {/* Metric Snippet */}
            <div className="bg-white p-4 rounded-2xl border border-[#D8CBE5] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#696077] font-semibold">
                  {revenueCard?.display_name || 'Gross Revenue'}
                </span>
                <span className="text-xs font-mono font-bold text-[#CD495B] bg-[#FDEEEF] px-2 py-0.5 rounded-full border border-[#F7C2C9]">
                  {revenueCard?.formatted_change || '-12.6%'}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-[#261F33]">
                  {revenueCard?.formatted_current || '$17,470,386'}
                </span>
                <span className="text-[11px] text-[#696077] font-mono">
                  vs {revenueCard?.formatted_previous || '$19.98M'}
                </span>
              </div>

              {/* Sparkline Visual Bar */}
              <div className="h-1.5 bg-[#EEE4F9] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#67379C] to-[#894FBE] rounded-full w-3/4" />
              </div>
            </div>

            {/* Top Driver Preview Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D8CBE5] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#261F33] flex items-center gap-1.5">
                  <BrainCircuit className="w-3.5 h-3.5 text-[#67379C]" />
                  <span>Primary Driver: Volume Contraction</span>
                </span>
                <span className="font-mono font-bold text-[#67379C]">-10.78%</span>
              </div>

              <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#67379C] to-[#894FBE] rounded-full w-[82%]" />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-[#696077] pt-1">
                <span>Confidence: <strong className="text-[#359769]">90.0% HIGH</strong></span>
                <span>Root Cause: WH-02 Stockout</span>
              </div>
            </div>

            {/* Quick Action Preview */}
            <button
              onClick={onExplore}
              className="w-full py-2.5 bg-[#EEE4F9] hover:bg-[#E2D4F2] text-[#67379C] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-[#D8CBE5]"
            >
              <span>Inspect Full Root-Cause Decomposition</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Connected Data Flow (DATA -> KPI -> DRIVER -> EVIDENCE -> ACTION) */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Guided Analytical Architecture
            </span>
          </div>
          <span className="text-xs font-mono text-[#696077]">Deterministic Decision Pipeline</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
          {dataFlowSteps.map((step, idx) => (
            <div key={step.id} className="relative group">
              <div
                className={`p-4 rounded-2xl bg-white border ${step.border} hover:border-[#67379C] transition-all space-y-2 shadow-subtle hover:shadow-card-hover cursor-default`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-xl ${step.bg} flex items-center justify-center`}>
                    {step.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#696077]">
                    0{step.id}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#261F33]">{step.title}</h4>
                  <p className="text-[11px] text-[#696077] font-mono mt-0.5">{step.desc}</p>
                </div>
              </div>

              {idx < dataFlowSteps.length - 1 && (
                <div className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-[#EEE4F9] border border-[#D8CBE5] items-center justify-center text-[#67379C] text-[10px] pointer-events-none">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
