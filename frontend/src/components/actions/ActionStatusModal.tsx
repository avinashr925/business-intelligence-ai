import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, XCircle, Play } from 'lucide-react';
import { RecommendedAction } from '../../types';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';

interface ActionStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: RecommendedAction | null;
  onSave: (actionId: string, newStatus: RecommendedAction['status'], notes?: string) => Promise<void>;
}

export const ActionStatusModal: React.FC<ActionStatusModalProps> = ({
  isOpen,
  onClose,
  action,
  onSave
}) => {
  if (!action) return null;

  const [status, setStatus] = useState<RecommendedAction['status']>(action.status);
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { currentRole } = useAuth();

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      await onSave(action.id, status, notes);
      onClose();
    } catch (err) {
      console.error('Failed to update action status:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusOptions: { value: RecommendedAction['status']; label: string; icon: React.ReactNode; desc: string }[] = [
    { value: 'RECOMMENDED', label: 'Recommended', icon: <AlertTriangle className="w-4 h-4 text-[#D6802B]" />, desc: 'Intervention queued for managerial review.' },
    { value: 'ACCEPTED', label: 'Accepted / Approved', icon: <CheckCircle2 className="w-4 h-4 text-[#359769]" />, desc: 'Authorized by designated role authority.' },
    { value: 'IN_PROGRESS', label: 'In Progress', icon: <Play className="w-4 h-4 text-[#67379C]" />, desc: 'Logistics or commercial execution underway.' },
    { value: 'COMPLETED', label: 'Completed', icon: <ShieldCheck className="w-4 h-4 text-[#359769]" />, desc: 'Intervention verified against follow-up telemetry.' },
    { value: 'REJECTED', label: 'Rejected', icon: <XCircle className="w-4 h-4 text-[#CD495B]" />, desc: 'Dismissed due to commercial or operational constraints.' }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Manage Decision Lifecycle">
      <div className="space-y-5">
        {/* Action Header Banner */}
        <div className="bg-[#F9F7FC] p-4 rounded-2xl border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#67379C] font-bold">
            Target Intervention:
          </span>
          <h4 className="text-xs font-bold text-[#261F33]">{action.title}</h4>
          <p className="text-[11px] text-[#696077] font-mono">
            Owner Role: <strong className="text-[#261F33]">{action.owner_role}</strong> • Actor: <strong className="text-[#67379C]">{currentRole}</strong>
          </p>
        </div>

        {/* Status Selection Cards */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#261F33] uppercase font-mono tracking-wider block">
            Update Workflow State:
          </label>
          <div className="space-y-1.5">
            {statusOptions.map((opt) => (
              <label
                key={opt.value}
                className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                  status === opt.value
                    ? 'bg-[#EEE4F9] border-[#67379C] text-[#67379C]'
                    : 'bg-white border-[#D8CBE5] text-[#261F33] hover:bg-[#F9F7FC]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="status"
                    value={opt.value}
                    checked={status === opt.value}
                    onChange={() => setStatus(opt.value)}
                    className="accent-[#67379C]"
                  />
                  <div className="flex items-center gap-2">
                    {opt.icon}
                    <div>
                      <span className="text-xs font-bold block">{opt.label}</span>
                      <span className="text-[10px] text-[#696077] font-mono">{opt.desc}</span>
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Audit Notes */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#261F33] uppercase font-mono tracking-wider block">
            Decision Audit Trail Notes:
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Record justification, PO number, or warehouse transfer ticket ID..."
            className="w-full bg-[#F9F7FC] border border-[#D8CBE5] rounded-2xl p-3 text-xs text-[#261F33] placeholder-[#696077] focus:outline-none focus:border-[#67379C] font-sans"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E9E0F2]">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#F9F7FC] hover:bg-[#EEE4F9] text-[#261F33] border border-[#D8CBE5] rounded-xl text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSubmitting}
            className="px-5 py-2 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-xl text-xs font-bold shadow-button-violet transition-all disabled:opacity-50"
          >
            {isSubmitting ? 'Recording Audit...' : 'Confirm Decision State'}
          </button>
        </div>
      </div>
    </Modal>
  );
};
