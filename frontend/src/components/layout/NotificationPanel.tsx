import React, { useState } from 'react';
import { Bell, AlertTriangle, AlertCircle, CheckCircle2, Info, ArrowRight, Check, Trash2 } from 'lucide-react';
import { Drawer } from '../common/Drawer';
import { useAnalysis } from '../../context/AnalysisContext';
import { Badge } from '../common/Badge';

interface NotificationItem {
  id: string;
  type: 'ALERT' | 'WARNING' | 'ACTION' | 'INFO';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  tabTarget?: string;
  kpiId?: string;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const { setActiveTab, setSelectedKpi, runAnalysis } = useAnalysis();

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      type: 'ALERT',
      title: 'Material KPI Movement Detected: Gross Revenue',
      message: 'Weekly revenue moved -12.6% (Z = -4.9σ). Primary driver identified as Volume Contraction.',
      time: '10m ago',
      isRead: false,
      tabTarget: 'insights',
      kpiId: 'revenue'
    },
    {
      id: 'notif-2',
      type: 'WARNING',
      title: 'Marketing Attribution Near-SLA Threshold',
      message: 'Attribution pipeline elapsed 118m (SLA threshold: 120m). Quality checks passing.',
      time: '25m ago',
      isRead: false,
      tabTarget: 'data-health'
    },
    {
      id: 'notif-3',
      type: 'ACTION',
      title: 'Recommended Action Awaiting Authorization',
      message: 'Expedite inter-warehouse stock replenishment from WH-01 to WH-02 for AI Laptop X.',
      time: '45m ago',
      isRead: false,
      tabTarget: 'actions'
    },
    {
      id: 'notif-4',
      type: 'INFO',
      title: 'Continuous Evaluation Calibration Completed',
      message: 'Analyst ground-truth feedback recorded. Rule adaptation status updated to ACTIVE.',
      time: '1h ago',
      isRead: true,
      tabTarget: 'feedback'
    }
  ]);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleSelectNotification = (notif: NotificationItem) => {
    setNotifications(prev =>
      prev.map(n => (n.id === notif.id ? { ...n, isRead: true } : n))
    );
    if (notif.kpiId) {
      setSelectedKpi(notif.kpiId);
      runAnalysis(notif.kpiId, undefined, notif.tabTarget === 'insights');
    }
    if (notif.tabTarget) {
      setActiveTab(notif.tabTarget);
    }
    onClose();
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getTypeIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'ALERT':
        return <AlertCircle className="w-4 h-4 text-[#CD495B]" />;
      case 'WARNING':
        return <AlertTriangle className="w-4 h-4 text-[#D6802B]" />;
      case 'ACTION':
        return <CheckCircle2 className="w-4 h-4 text-[#67379C]" />;
      case 'INFO':
        return <Info className="w-4 h-4 text-[#4676BE]" />;
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="System Notifications & Alerts"
      subtitle={`${unreadCount} unread system events & intelligence triggers`}
      width="max-w-md"
    >
      <div className="space-y-4">
        {/* Actions Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-[#E9E0F2]">
          <span className="text-xs font-mono text-[#696077]">Real-time telemetry watchdogs</span>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-xs font-semibold text-[#67379C] hover:text-[#894FBE] flex items-center gap-1 transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark all as read</span>
            </button>
          )}
        </div>

        {/* Notification List */}
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleSelectNotification(notif)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                notif.isRead
                  ? 'bg-white border-[#D8CBE5] hover:bg-[#F9F7FC]'
                  : 'bg-[#F5EEFC] border-[#894FBE] shadow-subtle'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getTypeIcon(notif.type)}
                  <span className="text-xs font-bold text-[#261F33] leading-snug">
                    {notif.title}
                  </span>
                </div>
                {!notif.isRead && (
                  <span className="w-2 h-2 rounded-full bg-[#67379C] shrink-0" />
                )}
              </div>

              <p className="text-xs text-[#696077] pl-6 leading-relaxed">
                {notif.message}
              </p>

              <div className="flex items-center justify-between pl-6 pt-1 text-[10px] font-mono text-[#696077]">
                <span>{notif.time}</span>
                {notif.tabTarget && (
                  <span className="text-[#67379C] font-semibold flex items-center gap-0.5">
                    View {notif.tabTarget} <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  );
};
