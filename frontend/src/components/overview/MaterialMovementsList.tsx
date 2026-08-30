import React from 'react';
import { AlertCircle, TrendingDown, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { MaterialMovementItem } from '../../types';
import { Badge } from '../common/Badge';

interface MaterialMovementsListProps {
  movements: MaterialMovementItem[];
  onSelectMovement: (kpiId: string) => void;
}

export const MaterialMovementsList: React.FC<MaterialMovementsListProps> = ({
  movements,
  onSelectMovement
}) => {
  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            Prioritized Material KPI Movements
          </h3>
          <p className="text-xs text-slate-400">
            Detected via dual-filter business threshold (&plusmn;5%) and statistical Z-score abnormality.
          </p>
        </div>
        <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
          {movements.length} Material Events
        </span>
      </div>

      <div className="space-y-3">
        {movements.map((m) => (
          <div
            key={m.kpi_id}
            onClick={() => onSelectMovement(m.kpi_id)}
            className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/80 transition-all cursor-pointer group space-y-2"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <Badge variant={m.priority === 'CRITICAL' ? 'danger' : 'warning'}>
                  {m.priority} PRIORITY
                </Badge>
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-blue-300 transition-colors">
                  {m.kpi_name}
                </h4>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-mono font-bold text-rose-400">
                  {m.formatted_change}
                </span>
                <span className="text-[11px] font-mono text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  Z = {m.z_score.toFixed(1)} &sigma;
                </span>
                <span className="text-xs text-blue-400 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Analyze <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300 font-medium">Dominant Driver Signal:</strong>{' '}
              {m.primary_driver_summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
