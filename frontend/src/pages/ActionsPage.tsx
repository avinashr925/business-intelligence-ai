import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Filter, Plus, RefreshCw, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client';
import { RecommendedAction } from '../types';
import { ActionCard } from '../components/actions/ActionCard';
import { ActionStatusModal } from '../components/actions/ActionStatusModal';
import { useAuth } from '../context/AuthContext';
import { LoadingState } from '../components/common/LoadingState';

export const ActionsPage: React.FC = () => {
  const [actions, setActions] = useState<RecommendedAction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedAction, setSelectedAction] = useState<RecommendedAction | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterRole, setFilterRole] = useState<string>('ALL');

  const { currentRole } = useAuth();

  const loadActions = async () => {
    setIsLoading(true);
    try {
      const data = await api.getActions();
      setActions(data);
    } catch (err) {
      console.error('Failed to load actions:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadActions();
  }, []);

  const handleUpdateStatus = (action: RecommendedAction) => {
    setSelectedAction(action);
    setIsModalOpen(true);
  };

  const handleSaveStatus = async (
    actionId: string,
    newStatus: RecommendedAction['status'],
    notes?: string
  ) => {
    try {
      await api.updateActionStatus(actionId, newStatus, currentRole, notes);
      setActions((prev) =>
        prev.map((a) => (a.id === actionId ? { ...a, status: newStatus } : a))
      );
    } catch (err) {
      console.error('Failed to update action status:', err);
    }
  };

  const filteredActions = actions.filter((a) => {
    if (filterRole === 'ALL') return true;
    return a.owner_role === filterRole;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Page Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D6802B] bg-[#FDF3E9] px-2.5 py-0.5 rounded-full border border-[#F5D4B5]">
                Governed Decision Rights
              </span>
              <span className="text-xs font-mono text-[#359769] bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                RBAC Enforced
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
              Action Execution & Intervention Governance
            </h1>

            <p className="text-xs sm:text-sm text-[#696077] leading-relaxed">
              Every recommended action is strictly tied to an analytical driver, epistemic confidence score, and governed role authority. Actions cannot be executed across domain boundaries without role authorization.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={loadActions}
              className="p-2.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] text-[#696077] hover:text-[#67379C] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl sm:rounded-3xl border border-[#D8CBE5] shadow-card">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#67379C]" />
          <span className="text-xs font-bold text-[#261F33]">Filter by Decision Authority:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'CEO', 'Marketing Manager', 'Operations Manager'].map((role) => (
            <button
              key={role}
              onClick={() => setFilterRole(role)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                filterRole === role
                  ? 'bg-[#67379C] text-white shadow-subtle'
                  : 'bg-[#F9F7FC] text-[#696077] border border-[#D8CBE5] hover:bg-[#EEE4F9] hover:text-[#261F33]'
              }`}
            >
              {role === 'ALL' ? 'All Roles' : role}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Actions Grid */}
      {isLoading ? (
        <LoadingState message="Loading Governed Action Registry..." />
      ) : filteredActions.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#D8CBE5] p-10 text-center space-y-2 shadow-card">
          <Zap className="w-8 h-8 text-[#696077] mx-auto" />
          <h4 className="text-sm font-bold text-[#261F33]">No Action Recommendations in this View</h4>
          <p className="text-xs text-[#696077] font-mono">Select a different role filter or trigger an active KPI investigation.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActions.map((action) => {
            const canExecute = currentRole === 'CEO' || currentRole === action.owner_role;
            return (
              <ActionCard
                key={action.id}
                action={action}
                onUpdateStatus={handleUpdateStatus}
                canExecute={canExecute}
              />
            );
          })}
        </div>
      )}

      {/* 4. Action Status Modal */}
      <ActionStatusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        action={selectedAction}
        onSave={handleSaveStatus}
      />
    </div>
  );
};
