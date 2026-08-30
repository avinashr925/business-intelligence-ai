import React from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  icon
}) => {
  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-8 sm:p-12 text-center shadow-card flex flex-col items-center justify-center space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-[#EEE4F9] border border-[#D8CBE5] flex items-center justify-center text-[#67379C]">
        {icon || <HelpCircle className="w-6 h-6" />}
      </div>
      <h4 className="text-base font-bold text-[#261F33]">{title}</h4>
      <p className="text-xs text-[#696077] max-w-md font-mono leading-relaxed">{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-xl text-xs font-bold shadow-button-violet transition-all"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
