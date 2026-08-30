import React from 'react';
import { ShieldCheck, Database, Code, CheckCircle2 } from 'lucide-react';
import { KpiDefinition } from '../../types';
import { Badge } from '../common/Badge';

interface SemanticContractTableProps {
  contracts: KpiDefinition[];
}

export const SemanticContractTable: React.FC<SemanticContractTableProps> = ({ contracts }) => {
  const displayContracts: KpiDefinition[] = contracts.length > 0 ? contracts : [
    {
      id: 'revenue',
      name: 'revenue',
      display_name: 'Gross Revenue',
      definition: 'Total monetary value from completed customer purchase orders.',
      formula: 'SUM(units_sold * unit_price * (1 - discount_rate))',
      source_systems: ['sales_oltp'],
      grain: 'order_item_id, timestamp',
      dimensions: ['category', 'region', 'segment'],
      hierarchy: ['region', 'category', 'product_sku'],
      known_drivers: ['Volume', 'Price', 'Mix', 'Discount', 'Marketing'],
      materiality_threshold_pct: 5.0,
      statistical_threshold_z: 2.0,
      freshness_sla_minutes: 15,
      allowed_roles: ['CEO', 'Marketing Manager', 'Operations Manager'],
      sensitivity_level: 'HIGH',
      calculation_method: 'LASPEYRES_DECOMPOSITION',
      created_at: '2026-01-01'
    },
    {
      id: 'units_sold',
      name: 'units_sold',
      display_name: 'Units Sold (Volume)',
      definition: 'Aggregate quantity of physical products successfully dispatched.',
      formula: 'SUM(quantity_ordered)',
      source_systems: ['sales_oltp'],
      grain: 'order_item_id',
      dimensions: ['category', 'region', 'warehouse'],
      hierarchy: ['region', 'warehouse', 'product_sku'],
      known_drivers: ['Stock Availability', 'Price', 'Promotions'],
      materiality_threshold_pct: 5.0,
      statistical_threshold_z: 2.0,
      freshness_sla_minutes: 15,
      allowed_roles: ['CEO', 'Marketing Manager', 'Operations Manager'],
      sensitivity_level: 'MEDIUM',
      calculation_method: 'SUM_AGGREGATE',
      created_at: '2026-01-01'
    },
    {
      id: 'aov',
      name: 'aov',
      display_name: 'Average Order Value (AOV)',
      definition: 'Average gross currency spend generated per distinct customer checkout order.',
      formula: 'SUM(net_revenue) / COUNT(DISTINCT order_id)',
      source_systems: ['sales_oltp'],
      grain: 'order_id',
      dimensions: ['category', 'segment'],
      hierarchy: ['segment', 'category'],
      known_drivers: ['Product Bundling', 'High-Tier Hardware', 'Discounts'],
      materiality_threshold_pct: 5.0,
      statistical_threshold_z: 2.0,
      freshness_sla_minutes: 15,
      allowed_roles: ['CEO', 'Marketing Manager'],
      sensitivity_level: 'MEDIUM',
      calculation_method: 'RATIO_AGGREGATE',
      created_at: '2026-01-01'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-4">
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Semantic Layer
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#67379C]" />
            <span>Governed Metric Semantic Contracts</span>
          </h3>
        </div>

        <Badge variant="success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {displayContracts.length} Active Contracts
        </Badge>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#D8CBE5] text-[11px] font-mono text-[#696077] uppercase">
              <th className="pb-3 font-semibold">KPI / Metric</th>
              <th className="pb-3 font-semibold">Formula SQL Definition</th>
              <th className="pb-3 font-semibold">Grain</th>
              <th className="pb-3 font-semibold">Allowed Roles</th>
              <th className="pb-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E0F2]">
            {displayContracts.map((c) => (
              <tr key={c.id} className="hover:bg-[#F9F7FC] transition-colors">
                <td className="py-3.5 font-bold text-[#261F33] whitespace-nowrap">{c.display_name}</td>
                <td className="py-3.5 font-mono text-[#67379C] text-[11px] max-w-xs truncate">
                  <code>{c.formula}</code>
                </td>
                <td className="py-3.5 font-mono text-[#696077] text-[11px]">{c.grain}</td>
                <td className="py-3.5 font-sans text-[#261F33] text-[11px]">{c.allowed_roles.join(', ')}</td>
                <td className="py-3.5">
                  <Badge variant="success" size="xs">
                    VERIFIED
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
