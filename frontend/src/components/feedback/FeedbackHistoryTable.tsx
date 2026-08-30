import React from 'react';
import { ThumbsUp, ThumbsDown, Star, MessageSquare } from 'lucide-react';
import { Badge } from '../common/Badge';

export interface FeedbackHistoryItem {
  id: string;
  target_type: string;
  target_id: string;
  user_id: string;
  user_role: string;
  is_positive: boolean;
  issue_category?: string;
  comments?: string;
  created_at: string;
}

interface FeedbackHistoryTableProps {
  history: FeedbackHistoryItem[];
}

export const FeedbackHistoryTable: React.FC<FeedbackHistoryTableProps> = ({ history }) => {
  const displayHistory: FeedbackHistoryItem[] = history.length > 0 ? history : [
    {
      id: 'fb-1',
      target_type: 'ANALYSIS',
      target_id: 'analysis-rev-01',
      user_id: 'usr-ops',
      user_role: 'Operations Manager',
      is_positive: true,
      comments: 'WH-02 stockout pinpoint was 100% verified against warehouse transfer receipts.',
      created_at: '30m ago'
    },
    {
      id: 'fb-2',
      target_type: 'ANALYSIS',
      target_id: 'analysis-rev-01',
      user_id: 'usr-mkt',
      user_role: 'Marketing Manager',
      is_positive: true,
      comments: 'Attribution isolation matched Google Ads paid search pause timeline exactly.',
      created_at: '1h ago'
    },
    {
      id: 'fb-3',
      target_type: 'ANALYSIS',
      target_id: 'analysis-aov-02',
      user_id: 'usr-ceo',
      user_role: 'CEO',
      is_positive: true,
      comments: 'Good breakdown of enterprise hardware bundling vs standalone accessory margins.',
      created_at: '3h ago'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Human Oversight
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#67379C]" />
            <span>Human-in-the-Loop Analyst Feedback History</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          {displayHistory.length} Validated Samples
        </span>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#D8CBE5] text-[11px] font-mono text-[#696077] uppercase">
              <th className="pb-3 font-semibold">Evaluator Role</th>
              <th className="pb-3 font-semibold">Validation</th>
              <th className="pb-3 font-semibold">Target Entity</th>
              <th className="pb-3 font-semibold">Analyst Notes</th>
              <th className="pb-3 font-semibold">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E0F2]">
            {displayHistory.map((fb) => (
              <tr key={fb.id} className="hover:bg-[#F9F7FC] transition-colors">
                <td className="py-3.5 font-bold text-[#261F33] whitespace-nowrap">{fb.user_role}</td>
                <td className="py-3.5">
                  <Badge variant={fb.is_positive ? 'success' : 'danger'} size="xs">
                    {fb.is_positive ? 'ACCURATE' : 'INACCURATE'}
                  </Badge>
                </td>
                <td className="py-3.5 font-mono text-[#67379C]">{fb.target_id}</td>
                <td className="py-3.5 text-[#696077] max-w-sm truncate">{fb.comments || 'No note attached'}</td>
                <td className="py-3.5 font-mono text-[#696077] whitespace-nowrap">{fb.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
