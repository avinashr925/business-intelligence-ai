import React from 'react';
import { TrendingDown, TrendingUp, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { KpiCardData } from '../../types';
import { Badge } from '../common/Badge';
import { KPITrendChart } from '../charts/KPITrendChart';

interface KPICardProps {
  card: KpiCardData;
  onSelect: (kpiId: string) => void;
  isSelected?: boolean;
}

export const KPICard: React.FC<KPICardProps> = ({ card, onSelect, isSelected = false }) => {
  const isNegative = card.percentage_change < 0;
  const isCurrency = card.id === 'revenue' || card.id === 'aov';

  return (
    <div
      onClick={() => onSelect(card.id)}
      className={`bg-slate-900/90 backdrop-blur-md rounded-2xl border p-5 shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-1 ${
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500/20 bg-slate-850'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
            {card.display_name}
          </span>
          <span className="text-2xl font-bold font-mono text-slate-100 mt-1 block">
            {card.formatted_current}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <Badge
            variant={
              card.status === 'CRITICAL' ? 'danger' : card.status === 'WARNING' ? 'warning' : 'success'
            }
          >
            {card.status}
          </Badge>
          <span
            className={`inline-flex items-center text-xs font-mono font-bold ${
              isNegative ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {isNegative ? <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> : <TrendingUp className="w-3.5 h-3.5 mr-0.5" />}
            {card.formatted_change}
          </span>
        </div>
      </div>

      {/* Mini Trend Sparkline */}
      <div className="my-3">
        <KPITrendChart data={card.sparkline_data} height={60} color={isNegative ? '#f43f5e' : '#10b981'} />
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
        <span>Prev: {card.formatted_previous}</span>
        <span className="text-blue-400 flex items-center gap-1 font-semibold hover:underline">
          Investigate <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
};
