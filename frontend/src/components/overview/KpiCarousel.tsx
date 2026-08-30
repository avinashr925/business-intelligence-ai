import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  DollarSign,
  Package,
  ShoppingCart,
  Percent,
  Truck,
  Sparkles
} from 'lucide-react';
import { KpiCardData, AnalysisResponse } from '../../types';
import { Badge } from '../common/Badge';
import { KpiLargeTrendChart } from '../charts/KpiLargeTrendChart';
import { MixDonutChart, DonutSegment } from '../charts/MixDonutChart';

interface KpiCarouselProps {
  cards: KpiCardData[];
  selectedKpiId: string;
  onSelectKpi: (kpiId: string) => void;
  onInvestigate: (kpiId: string) => void;
  analysis?: AnalysisResponse | null;
}

export const KpiCarousel: React.FC<KpiCarouselProps> = ({
  cards,
  selectedKpiId,
  onSelectKpi,
  onInvestigate,
  analysis
}) => {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartX, setDragStartX] = useState<number>(0);
  const [activeSegmentFilter, setActiveSegmentFilter] = useState<string | null>(null);

  // Derive active index
  const activeIndex = Math.max(0, cards.findIndex(c => c.id === selectedKpiId));
  const activeCard = cards[activeIndex] || cards[0];

  const getKpiIcon = (id: string) => {
    switch (id) {
      case 'revenue':
        return <DollarSign className="w-4 h-4" />;
      case 'units_sold':
        return <Package className="w-4 h-4" />;
      case 'aov':
        return <ShoppingCart className="w-4 h-4" />;
      case 'conversion_rate':
        return <Percent className="w-4 h-4" />;
      case 'fulfillment_rate':
        return <Truck className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const handlePrev = useCallback(() => {
    if (cards.length === 0) return;
    const nextIdx = (activeIndex - 1 + cards.length) % cards.length;
    onSelectKpi(cards[nextIdx].id);
  }, [activeIndex, cards, onSelectKpi]);

  const handleNext = useCallback(() => {
    if (cards.length === 0) return;
    const nextIdx = (activeIndex + 1) % cards.length;
    onSelectKpi(cards[nextIdx].id);
  }, [activeIndex, cards, onSelectKpi]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchEndX(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Mouse drag handlers for desktop swipe feel
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const distance = dragStartX - e.clientX;
    if (distance > 60) {
      handleNext();
    } else if (distance < -60) {
      handlePrev();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Derive composition mix segments using the mandated palette:
  // Segment 1: #67379C -> #894FBE
  // Segment 2: #4676BE -> #6BA3E8
  // Segment 3: #D6802B -> #F0A85D
  // Segment 4: #359769 -> #57C48F
  const getMixSegments = (): DonutSegment[] => {
    const colorPalettes = [
      { colorStart: '#67379C', colorEnd: '#894FBE' }, // Violet
      { colorStart: '#4676BE', colorEnd: '#6BA3E8' }, // Blue
      { colorStart: '#D6802B', colorEnd: '#F0A85D' }, // Orange
      { colorStart: '#359769', colorEnd: '#57C48F' }  // Green
    ];

    if (analysis && analysis.evidence && analysis.evidence.length > 0) {
      const topEvidence = analysis.evidence.slice(0, 4);
      const totalDelta = topEvidence.reduce((acc, ev) => acc + Math.abs(ev.after_value), 0) || 1;

      return topEvidence.map((ev, idx) => {
        const pal = colorPalettes[idx % colorPalettes.length];
        const pct = (Math.abs(ev.after_value) / totalDelta) * 100;
        return {
          id: ev.evidence_id,
          label: ev.dimension_value || ev.metric_name,
          value: ev.after_value,
          pct,
          colorStart: pal.colorStart,
          colorEnd: pal.colorEnd
        };
      });
    }

    if (activeCard) {
      return [
        { id: 'seg-1', label: 'Direct / Web', value: 48, pct: 48, colorStart: '#67379C', colorEnd: '#894FBE' },
        { id: 'seg-2', label: 'B2B Enterprise', value: 34, pct: 34, colorStart: '#4676BE', colorEnd: '#6BA3E8' },
        { id: 'seg-3', label: 'Retail Stores', value: 18, pct: 18, colorStart: '#D6802B', colorEnd: '#F0A85D' }
      ];
    }

    return [];
  };

  if (!activeCard) {
    return null;
  }

  const isNegative = activeCard.percentage_change < 0;
  const isCurrency = activeCard.id === 'revenue' || activeCard.id === 'aov';
  const unitSuffix = activeCard.id === 'conversion_rate' || activeCard.id === 'fulfillment_rate' ? '%' : '';

  return (
    <div
      className="space-y-6 select-none focus:outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="KPI Performance Carousel"
    >
      {/* 1. Horizontal Top KPI Navigation Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {cards.map((card) => {
          const isSelected = card.id === activeCard.id;
          const isCardNegative = card.percentage_change < 0;

          return (
            <button
              key={card.id}
              onClick={() => onSelectKpi(card.id)}
              className={`flex-1 min-w-[180px] flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 text-left ${
                isSelected
                  ? 'bg-[#EEE4F9] border-[#67379C] text-[#67379C] shadow-subtle'
                  : 'bg-white border-[#D8CBE5] text-[#696077] hover:bg-[#F9F7FC] hover:border-[#894FBE]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#67379C] text-white' : 'bg-[#F9F7FC] text-[#67379C] border border-[#D8CBE5]'
                  }`}
                >
                  {getKpiIcon(card.id)}
                </div>
                <div>
                  <span className={`text-[11px] font-mono uppercase tracking-wider block font-semibold ${
                    isSelected ? 'text-[#67379C]' : 'text-[#696077]'
                  }`}>
                    {card.display_name}
                  </span>
                  <span className={`text-sm font-bold font-mono block ${
                    isSelected ? 'text-[#261F33]' : 'text-[#261F33]'
                  }`}>
                    {card.formatted_current}
                  </span>
                </div>
              </div>

              <span
                className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full border ${
                  isCardNegative
                    ? 'bg-[#FDEEEF] text-[#CD495B] border-[#F7C2C9]'
                    : 'bg-[#EBF7F1] text-[#359769] border-[#B8E5CF]'
                }`}
              >
                {card.formatted_change}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Large Active KPI Carousel Panel */}
      <div
        className="relative bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card overflow-hidden transition-all duration-300"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        {/* Subtle Decorative Gradient Accent */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-40"
          style={{
            background: isNegative
              ? 'radial-gradient(circle, #FDEEEF 0%, transparent 70%)'
              : 'radial-gradient(circle, #EEE4F9 0%, transparent 70%)'
          }}
        />

        {/* Carousel Desktop Navigation Arrows */}
        <button
          onClick={handlePrev}
          aria-label="Previous KPI"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#67379C] border border-[#D8CBE5] hover:border-[#67379C] items-center justify-center text-[#696077] hover:text-white shadow-card transition-all hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next KPI"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#67379C] border border-[#D8CBE5] hover:border-[#67379C] items-center justify-center text-[#696077] hover:text-white shadow-card transition-all hover:scale-110 active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Main Active Panel Content */}
        <div className="space-y-6 md:px-8">
          {/* Top Metric Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E9E0F2] pb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-xs font-mono uppercase tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
                  Active Intelligence Scope
                </span>
                <Badge variant={activeCard.status === 'CRITICAL' ? 'danger' : activeCard.status === 'WARNING' ? 'warning' : 'success'}>
                  {activeCard.status}
                </Badge>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
                {activeCard.display_name}
              </h2>
            </div>

            {/* Current Value & Reference Delta */}
            <div className="flex items-baseline md:items-end flex-col">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#261F33] tracking-tight">
                  {activeCard.formatted_current}
                </span>

                <div
                  className={`inline-flex items-center gap-1 text-sm font-mono font-bold px-3 py-1 rounded-full border ${
                    isNegative
                      ? 'bg-[#FDEEEF] text-[#CD495B] border-[#F7C2C9]'
                      : 'bg-[#EBF7F1] text-[#359769] border-[#B8E5CF]'
                  }`}
                >
                  {isNegative ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  <span>{activeCard.formatted_change}</span>
                </div>
              </div>

              <span className="text-xs text-[#696077] font-mono mt-1">
                vs <strong className="text-[#261F33]">{activeCard.formatted_previous}</strong> previous 7-day period
              </span>
            </div>
          </div>

          {/* Grid Layout: Large Line Chart (Left) + Donut Composition Mix (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Large Trend Chart */}
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#696077] font-mono">
                  7-Day Reconciled Trend Trajectory
                </span>
                <span className="text-[11px] font-mono text-[#696077]">
                  Formula: <code className="text-[#67379C] font-semibold">{activeCard.formula}</code>
                </span>
              </div>

              <KpiLargeTrendChart
                data={activeCard.sparkline_data}
                height={220}
                color="#67379C"
                gradientId={`grad-${activeCard.id}`}
                isCurrency={isCurrency}
                unitSuffix={unitSuffix}
              />
            </div>

            {/* Mix Composition Donut Chart */}
            <div className="lg:col-span-4 bg-[#F9F7FC] p-5 rounded-2xl border border-[#D8CBE5]">
              <MixDonutChart
                title="Telemetry Composition"
                centerLabel={activeCard.name}
                centerValue={activeCard.formatted_current}
                segments={getMixSegments()}
                selectedSegmentId={activeSegmentFilter}
                onSelectSegment={(id) => setActiveSegmentFilter(id === activeSegmentFilter ? null : id)}
                size={160}
              />
            </div>
          </div>

          {/* Bottom Card Action Link */}
          <div className="pt-4 border-t border-[#E9E0F2] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#696077] font-mono">
              Grain: <strong className="text-[#261F33]">{activeCard.grain}</strong>
            </span>

            <button
              onClick={() => onInvestigate(activeCard.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-2xl text-xs font-bold shadow-button-violet transition-all hover:scale-105"
            >
              <span>Investigate Full {activeCard.display_name} Root-Cause</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Dot Pagination Indicators */}
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {cards.map((card) => {
          const isSelected = card.id === activeCard.id;
          return (
            <button
              key={card.id}
              onClick={() => onSelectKpi(card.id)}
              aria-label={`Go to ${card.display_name}`}
              className={`transition-all duration-300 rounded-full ${
                isSelected
                  ? 'w-8 h-2.5 bg-[#67379C] shadow-subtle'
                  : 'w-2.5 h-2.5 bg-[#D8CBE5] hover:bg-[#894FBE]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
