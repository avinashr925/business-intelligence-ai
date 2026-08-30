import React, { useState, useEffect } from 'react';
import { MessageSquareHeart, Award, RefreshCw, ShieldCheck } from 'lucide-react';
import { api } from '../api/client';
import { EvaluationMetricsResponse } from '../types';
import { EvaluationMetricsCard } from '../components/feedback/EvaluationMetricsCard';
import { FeedbackHistoryTable, FeedbackHistoryItem } from '../components/feedback/FeedbackHistoryTable';
import { LoadingState } from '../components/common/LoadingState';

export const FeedbackPage: React.FC = () => {
  const [metrics, setMetrics] = useState<EvaluationMetricsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const mRes = await api.getEvaluationMetrics();
      setMetrics(mRes);
    } catch (err) {
      console.error('Failed to load feedback evaluation data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const historyItems: FeedbackHistoryItem[] = (metrics?.recent_feedback || []).map((rf) => ({
    id: rf.id,
    target_type: rf.target_type,
    target_id: rf.target_id,
    user_id: rf.user_id,
    user_role: rf.user_role,
    is_positive: rf.is_positive,
    comments: rf.comments,
    created_at: rf.created_at
  }));

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Page Header */}
      <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEE4F9] rounded-full blur-3xl pointer-events-none opacity-50" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#359769] bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
                Continuous Calibration
              </span>
              <span className="text-xs font-mono text-[#67379C] bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Active Learning Loop
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#261F33] tracking-tight">
              Evaluation Metrics & Continuous Learning Loop
            </h1>

            <p className="text-xs sm:text-sm text-[#696077] leading-relaxed">
              Every analyst feedback submission, review approval, or adjustment updates accuracy scores and continuously refines hypothesis ranking priors and rule adaptation thresholds.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={loadData}
              className="p-2.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] text-[#696077] hover:text-[#67379C] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Evaluation Metrics Card */}
      {isLoading ? (
        <LoadingState message="Calculating Evaluation Precision & Recall Benchmarks..." />
      ) : (
        <EvaluationMetricsCard metrics={metrics} />
      )}

      {/* 3. Feedback History Table */}
      <FeedbackHistoryTable history={historyItems} />
    </div>
  );
};
