import React from 'react';
import { History, ShieldCheck, Clock } from 'lucide-react';
import { AuditLogItem } from '../../types';
import { Badge } from '../common/Badge';

interface AuditLogTableProps {
  logs: AuditLogItem[];
}

export const AuditLogTable: React.FC<AuditLogTableProps> = ({ logs }) => {
  const displayLogs: AuditLogItem[] = logs.length > 0 ? logs : [
    {
      id: 1,
      action: 'ACTION_APPROVED',
      role_id: 'Operations Manager',
      user_id: 'usr-ops',
      resource_type: 'INTERVENTION',
      resource_id: 'act-1',
      authorization_result: 'ALLOWED',
      is_llm_used: false,
      timestamp: '25m ago'
    },
    {
      id: 2,
      action: 'ANALYSIS_EXECUTED',
      role_id: 'CEO',
      user_id: 'usr-ceo',
      resource_type: 'KPI_ANALYSIS',
      resource_id: 'revenue',
      authorization_result: 'ALLOWED',
      is_llm_used: true,
      timestamp: '42m ago'
    },
    {
      id: 3,
      action: 'ACCESS_REJECTED',
      role_id: 'Marketing Manager',
      user_id: 'usr-mkt',
      resource_type: 'OPS_LOGISTICS',
      resource_id: 'warehouse_internal_costs',
      authorization_result: 'DENIED',
      denial_reason: 'Role Marketing Manager restricted from Ops domain',
      is_llm_used: false,
      timestamp: '1h 10m ago'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Immutable Ledger
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <History className="w-4 h-4 text-[#67379C]" />
            <span>Decision Governance Audit Trail</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          Append-Only Event Store
        </span>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#D8CBE5] text-[11px] font-mono text-[#696077] uppercase">
              <th className="pb-3 font-semibold">Event Action</th>
              <th className="pb-3 font-semibold">Actor Role</th>
              <th className="pb-3 font-semibold">Resource</th>
              <th className="pb-3 font-semibold">Auth Result</th>
              <th className="pb-3 font-semibold">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E0F2]">
            {displayLogs.map((log) => (
              <tr key={log.id} className="hover:bg-[#F9F7FC] transition-colors">
                <td className="py-3.5">
                  <Badge variant={log.authorization_result === 'DENIED' ? 'danger' : 'success'} size="xs">
                    {log.action}
                  </Badge>
                </td>
                <td className="py-3.5 font-semibold text-[#261F33]">{log.role_id}</td>
                <td className="py-3.5 font-mono text-[#67379C] text-[11px]">{log.resource_type} {log.resource_id && `(${log.resource_id})`}</td>
                <td className="py-3.5">
                  <span className={`font-mono text-[11px] font-bold ${log.authorization_result === 'ALLOWED' ? 'text-[#359769]' : 'text-[#CD495B]'}`}>
                    {log.authorization_result} {log.denial_reason && `— ${log.denial_reason}`}
                  </span>
                </td>
                <td className="py-3.5 font-mono text-[#696077]">{log.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
