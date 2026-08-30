import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DataQualityCheckItem } from '../../types';
import { Badge } from '../common/Badge';

interface DataQualityIssuesTableProps {
  issues: DataQualityCheckItem[];
}

export const DataQualityIssuesTable: React.FC<DataQualityIssuesTableProps> = ({ issues }) => {
  const displayIssues: DataQualityCheckItem[] = issues.length > 0 ? issues : [
    {
      id: 1,
      source_id: 'marketing_attribution',
      check_name: 'SLA Freshness Breach Warning',
      check_type: 'FRESHNESS',
      severity: 'MEDIUM',
      details: { message: 'Marketing attribution batch elapsed 118m (threshold: 120m)' },
      status: 'WARNING',
      executed_at: '15m ago'
    },
    {
      id: 2,
      source_id: 'sales_orders_fct',
      check_name: 'Null Price Rejection Check',
      check_type: 'INTEGRITY',
      severity: 'LOW',
      details: { message: 'Passed 0 out of 102,400 orders with null/negative values' },
      status: 'PASSED',
      executed_at: '1h ago'
    },
    {
      id: 3,
      source_id: 'wms_fulfillment_log',
      check_name: 'Orphan SKU ID Verification',
      check_type: 'FOREIGN_KEY',
      severity: 'LOW',
      details: { message: 'Zero orphan SKU IDs detected in WH-02 inventory ledger' },
      status: 'PASSED',
      executed_at: '2h ago'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D6802B] font-bold bg-[#FDF3E9] px-2.5 py-0.5 rounded-full border border-[#F5D4B5]">
              Automated Telemetry Checks
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#67379C]" />
            <span>Data Quality & Integrity Watchdogs</span>
          </h3>
        </div>

        <span className="text-xs font-mono text-[#696077]">
          Continuous Validation Rules
        </span>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#D8CBE5] text-[11px] font-mono text-[#696077] uppercase">
              <th className="pb-3 font-semibold">Rule / Check</th>
              <th className="pb-3 font-semibold">Source</th>
              <th className="pb-3 font-semibold">Type</th>
              <th className="pb-3 font-semibold">Severity</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold">Executed At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E0F2]">
            {displayIssues.map((iss) => (
              <tr key={iss.id} className="hover:bg-[#F9F7FC] transition-colors">
                <td className="py-3.5 font-bold text-[#261F33]">{iss.check_name}</td>
                <td className="py-3.5 font-mono text-[#67379C]">{iss.source_id}</td>
                <td className="py-3.5 font-mono text-[#696077]">{iss.check_type}</td>
                <td className="py-3.5">
                  <Badge variant={iss.severity === 'HIGH' ? 'danger' : iss.severity === 'MEDIUM' ? 'warning' : 'info'} size="xs">
                    {iss.severity}
                  </Badge>
                </td>
                <td className="py-3.5">
                  <Badge variant={iss.status === 'PASSED' ? 'success' : 'warning'} size="xs">
                    {iss.status}
                  </Badge>
                </td>
                <td className="py-3.5 font-mono text-[#696077]">{iss.executed_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
