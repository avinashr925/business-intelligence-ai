import React from 'react';
import { ShieldAlert, Check, X, Lock } from 'lucide-react';
import { Badge } from '../common/Badge';

export const AccessPolicyMatrix: React.FC = () => {
  const policies = [
    { domain: 'Executive Top-Line (Gross Revenue & Strategy)', ceo: true, mkt: true, ops: true },
    { domain: 'Marketing Campaigns & Ad Spend Telemetry', ceo: true, mkt: true, ops: false },
    { domain: 'Warehouse WMS, Stockouts & Supplier Invoices', ceo: true, mkt: false, ops: true },
    { domain: 'Action Execution: Marketing Budget Reallocation', ceo: true, mkt: true, ops: false },
    { domain: 'Action Execution: Inter-Warehouse Stock Transfers', ceo: true, mkt: false, ops: true },
    { domain: 'Semantic Contract & Governance Modifications', ceo: true, mkt: false, ops: false }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#359769] font-bold bg-[#EBF7F1] px-2.5 py-0.5 rounded-full border border-[#B8E5CF]">
              Security Policy
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#359769]" />
            <span>Server-Side Role-Based Access Control (RBAC) Matrix</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          Enforced via HTTP 403 Guards
        </span>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#D8CBE5] text-[11px] font-mono text-[#696077] uppercase">
              <th className="pb-3 font-semibold">Protected Domain / Action Scope</th>
              <th className="pb-3 font-semibold text-center">CEO</th>
              <th className="pb-3 font-semibold text-center">Marketing Manager</th>
              <th className="pb-3 font-semibold text-center">Operations Manager</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E0F2]">
            {policies.map((p, idx) => (
              <tr key={idx} className="hover:bg-[#F9F7FC] transition-colors">
                <td className="py-3.5 font-medium text-[#261F33]">{p.domain}</td>
                <td className="py-3.5 text-center">
                  {p.ceo ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EBF7F1] text-[#359769] border border-[#B8E5CF]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FDEEEF] text-[#CD495B] border border-[#F7C2C9]">
                      <X className="w-3.5 h-3.5" />
                    </span>
                  )}
                </td>
                <td className="py-3.5 text-center">
                  {p.mkt ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EBF7F1] text-[#359769] border border-[#B8E5CF]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FDEEEF] text-[#CD495B] border border-[#F7C2C9]">
                      <X className="w-3.5 h-3.5" />
                    </span>
                  )}
                </td>
                <td className="py-3.5 text-center">
                  {p.ops ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EBF7F1] text-[#359769] border border-[#B8E5CF]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FDEEEF] text-[#CD495B] border border-[#F7C2C9]">
                      <X className="w-3.5 h-3.5" />
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
