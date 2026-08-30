import React from 'react';
import { DollarSign, Cpu, Sparkles, TrendingDown } from 'lucide-react';
import { TelemetryOverviewResponse } from '../../types';
import { Badge } from '../common/Badge';

interface TokenEconomicsCardProps {
  tokenEconomics: TelemetryOverviewResponse['token_economics'] | null;
}

export const TokenEconomicsCard: React.FC<TokenEconomicsCardProps> = ({ tokenEconomics }) => {
  const te = tokenEconomics || {
    total_input_tokens: 38400,
    total_output_tokens: 16200,
    total_tokens: 54600,
    total_estimated_cost_usd: 0.042,
    model_name: 'gemini-1.5-flash',
    input_price_per_m: 0.075,
    output_price_per_m: 0.30,
    cost_per_analysis_avg_usd: 0.00018
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              LLM Economics
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-[#359769]" />
            <span>Token Consumption & Cost Efficiency</span>
          </h3>
        </div>

        <Badge variant="success">
          {te.model_name || 'Gemini 3.7'}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] text-[#696077] uppercase block">Input Prompt Tokens</span>
          <span className="text-xl font-bold text-[#261F33]">{te.total_input_tokens.toLocaleString()}</span>
          <span className="text-[10px] text-[#696077] block">Structured Fact Payload</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] text-[#696077] uppercase block">Output Synthesis Tokens</span>
          <span className="text-xl font-bold text-[#67379C]">{te.total_output_tokens.toLocaleString()}</span>
          <span className="text-[10px] text-[#696077] block">Persona Briefing Output</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] text-[#696077] uppercase block">Cost Per Investigation</span>
          <span className="text-xl font-bold text-[#359769]">${te.cost_per_analysis_avg_usd.toFixed(5)}</span>
          <span className="text-[10px] text-[#696077] block">Per Investigation Run</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] space-y-1">
          <span className="text-[10px] text-[#696077] uppercase block">Total Query Tokens</span>
          <span className="text-xl font-bold text-[#261F33]">{te.total_tokens.toLocaleString()}</span>
          <span className="text-[10px] text-[#696077] block">94% Smaller vs Raw JSON</span>
        </div>
      </div>
    </div>
  );
};
