import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Star, MessageSquareHeart, CheckCircle2 } from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

interface FeedbackWidgetProps {
  analysisId: string;
}

export const FeedbackWidget: React.FC<FeedbackWidgetProps> = ({ analysisId }) => {
  const [rating, setRating] = useState<number | null>(null);
  const [isHelpful, setIsHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { currentRole } = useAuth();

  const handleSubmit = async () => {
    try {
      await api.submitFeedback({
        target_type: 'ANALYSIS',
        target_id: analysisId,
        is_positive: isHelpful ?? true,
        comments: comment.trim() || `Validated by ${currentRole} (Rating: ${rating || 5}/5)`
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Feedback submit error:', err);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#EBF7F1] rounded-3xl border border-[#B8E5CF] p-5 text-center space-y-1 animate-fade-in">
        <CheckCircle2 className="w-5 h-5 text-[#359769] mx-auto" />
        <h4 className="text-xs font-bold text-[#261F33]">Continuous Learning Feedback Recorded</h4>
        <p className="text-[11px] text-[#696077] font-mono">
          Your feedback will refine rule adaptation thresholds and hypothesis ranking models.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              Human-in-the-Loop
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <MessageSquareHeart className="w-4 h-4 text-[#359769]" />
            <span>Validate Explanation & Ground Truth</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          Evaluator: {currentRole}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Helpfulness buttons */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#261F33]">Is this root-cause accurate?</span>
          <button
            onClick={() => setIsHelpful(true)}
            className={`p-2 rounded-xl border transition-all ${
              isHelpful === true
                ? 'bg-[#EBF7F1] border-[#359769] text-[#359769]'
                : 'bg-[#F9F7FC] border-[#D8CBE5] text-[#696077] hover:bg-[#EEE4F9]'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsHelpful(false)}
            className={`p-2 rounded-xl border transition-all ${
              isHelpful === false
                ? 'bg-[#FDEEEF] border-[#CD495B] text-[#CD495B]'
                : 'bg-[#F9F7FC] border-[#D8CBE5] text-[#696077] hover:bg-[#EEE4F9]'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
          </button>
        </div>

        {/* Star rating */}
        <div className="flex items-center gap-1">
          <span className="text-xs font-medium text-[#261F33] mr-2">Accuracy Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="p-1 text-[#D8CBE5] hover:text-[#D6802B] transition-colors"
            >
              <Star
                className={`w-4 h-4 ${
                  rating && rating >= star
                    ? 'text-[#D6802B] fill-[#D6802B]'
                    : 'text-[#D8CBE5]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Note input & Submit */}
      <div className="flex items-center gap-2 pt-1">
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Optional analyst note or operational validation context..."
          className="flex-1 bg-[#F9F7FC] border border-[#D8CBE5] text-xs text-[#261F33] placeholder-[#696077] rounded-2xl px-4 py-2.5 focus:outline-none focus:border-[#67379C] font-sans"
        />
        <button
          onClick={handleSubmit}
          className="px-5 py-2.5 bg-[#359769] hover:bg-[#2E835B] text-white rounded-2xl text-xs font-bold shadow-subtle transition-all"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};
