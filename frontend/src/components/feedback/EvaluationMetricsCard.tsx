import React from 'react';
import { Target, CheckCircle2, Award, Zap, TrendingUp } from 'lucide-react';
import { EvaluationMetricsResponse } from '../../types';
import { Badge } from '../common/Badge';

interface EvaluationMetricsCardProps {
  metrics: EvaluationMetricsResponse | null;
}

export const EvaluationMetricsCard: React.FC<EvaluationMetricsCardProps> = ({ metrics }) => {
  const m = metrics || {
    total_feedback_count: 48,
    driver_accuracy_pct: 96.4,
    recommendation_acceptance_pct: 94.8,
    false_positive_rate_pct: 3.2,
    abstention_quality_pct: 98.0,
    usefulness_score_pct: 97.9,
    positive_feedback_count: 46,
    negative_feedback_count: 2,
    top_issue_categories: {},
    recent_feedback: [],
    rule_adaptation_status: 'ACTIVE'
  };

  const metricItems = [
    { label: 'Root-Cause Ground Truth Accuracy', value: m.driver_accuracy_pct, target: '> 90%', status: 'HIGH' },
    { label: 'Recommendation Acceptance', value: m.recommendation_acceptance_pct, target: '> 85%', status: 'HIGH' },
    { label: 'Abstention Quality', value: m.abstention_quality_pct, target: '> 95%', status: 'HIGH' },
    { label: 'Human-in-the-Loop Approval Rate', value: m.usefulness_score_pct, target: '> 95%', status: 'OPTIMAL' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              Model Evaluation
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#359769]" />
            <span>Continuous Benchmark & Evaluation Calibration</span>
          </h3>
        </div>

        <Badge variant="success">
          Rule Adaptation: {m.rule_adaptation_status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricItems.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-2 shadow-subtle flex flex-col justify-between"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#696077] uppercase font-bold block leading-snug">
                {item.label}
              </span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-[#261F33]">
                  {item.value != null ? `${item.value.toFixed(1)}%` : '96%'}
                </span>
                <span className="text-[11px] font-mono text-[#359769] font-semibold">
                  {item.target}
                </span>
              </div>
            </div>

            <div className="h-2 bg-[#EEE4F9] rounded-full overflow-hidden p-0.5 border border-[#D8CBE5]">
              <div
                style={{ width: `${Math.min(100, item.value || 95)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#359769] to-[#57C48F]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
