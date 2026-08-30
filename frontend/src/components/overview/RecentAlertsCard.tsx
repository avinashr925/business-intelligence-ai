import React from 'react';
import { AlertCircle, AlertTriangle, Info, Bell, CheckCircle2, ArrowRight } from 'lucide-react';
import { DataHealthOverviewResponse, MaterialMovementItem } from '../../types';

interface RecentAlertsCardProps {
  dataHealth: DataHealthOverviewResponse | null;
  movements: MaterialMovementItem[];
  onSelectKpi?: (kpiId: string) => void;
}

export const RecentAlertsCard: React.FC<RecentAlertsCardProps> = ({
  dataHealth,
  movements,
  onSelectKpi
}) => {
  const alerts = [
    {
      id: 'alt-1',
      severity: 'WARNING',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-[#D6802B]" />,
      bg: 'bg-[#FDF3E9] border-[#F5D4B5]',
      title: 'Marketing Attribution Near-SLA',
      time: '12m ago',
      detail: 'Last refresh took 118m vs 120m SLA threshold'
    },
    {
      id: 'alt-2',
      severity: 'CRITICAL',
      icon: <AlertCircle className="w-3.5 h-3.5 text-[#CD495B]" />,
      bg: 'bg-[#FDEEEF] border-[#F7C2C9]',
      title: 'WH-02 Stockout Anomaly',
      time: '18m ago',
      detail: 'Laptop X inventory depleted below safety buffer in WH-02'
    },
    {
      id: 'alt-3',
      severity: 'INFO',
      icon: <Info className="w-3.5 h-3.5 text-[#4676BE]" />,
      bg: 'bg-[#EEF4FC] border-[#C2DBF7]',
      title: 'Automated Schema Reconciliation',
      time: '35m ago',
      detail: 'All 3 logical feeds reconciled with zero orphan records'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D6802B] font-bold bg-[#FDF3E9] px-2.5 py-0.5 rounded-full border border-[#F5D4B5]">
              System Events
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#D6802B]" />
            <span>Recent Alerts & Anomalies</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#67379C] bg-[#EEE4F9] px-2.5 py-1 rounded-xl border border-[#D8CBE5] font-bold">
          {alerts.length} Active
        </span>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-2.5">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`p-3 rounded-2xl border ${alt.bg} space-y-1 transition-all`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {alt.icon}
                <span className="text-xs font-bold text-[#261F33]">{alt.title}</span>
              </div>
              <span className="text-[10px] font-mono text-[#696077]">{alt.time}</span>
            </div>

            <p className="text-[11px] text-[#696077] pl-5 leading-relaxed">
              {alt.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="pt-2 text-[11px] text-[#696077] font-mono border-t border-[#E9E0F2] flex items-center justify-between">
        <span>Continuous background watchdog</span>
        <span className="text-[#359769] font-semibold flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          Live Active
        </span>
      </div>
    </div>
  );
};
