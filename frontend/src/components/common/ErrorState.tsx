import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'An unexpected error occurred while executing the analytical workflow.',
  onRetry
}) => {
  return (
    <div className="bg-white rounded-3xl border border-[#F7C2C9] p-8 sm:p-12 text-center shadow-card flex flex-col items-center justify-center space-y-4 max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-[#FDEEEF] border border-[#F7C2C9] flex items-center justify-center text-[#CD495B]">
        <AlertCircle className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <h4 className="text-base font-bold text-[#261F33]">Analytical Query Error</h4>
        <p className="text-xs text-[#696077] font-mono leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-xl text-xs font-bold shadow-button-violet transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Operation</span>
        </button>
      )}
    </div>
  );
};
