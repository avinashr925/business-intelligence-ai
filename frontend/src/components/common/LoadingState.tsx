import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  subtext?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Calculating Reconciled Intelligence...',
  subtext = 'Running deterministic multi-factor decomposition & confidence calibration'
}) => {
  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-10 sm:p-14 text-center shadow-card flex flex-col items-center justify-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-[#EEE4F9] border border-[#D8CBE5] flex items-center justify-center relative shadow-sm">
        <Loader2 className="w-7 h-7 text-[#67379C] animate-spin" />
        <Sparkles className="w-3.5 h-3.5 text-[#894FBE] absolute -top-1 -right-1 animate-pulse" />
      </div>
      <div className="space-y-1 max-w-md">
        <h4 className="text-base font-bold text-[#261F33]">{message}</h4>
        <p className="text-xs text-[#696077] font-mono leading-relaxed">{subtext}</p>
      </div>
    </div>
  );
};
