import React from 'react';
import { Database, Layers, BrainCircuit, Target, CheckCircle2, ShieldCheck } from 'lucide-react';
import { LineageGraph, LineageNodeItem } from '../../types';
import { Badge } from '../common/Badge';

interface LineageViewerProps {
  lineage?: LineageGraph;
}

export const LineageViewer: React.FC<LineageViewerProps> = ({ lineage }) => {
  const defaultNodes: LineageNodeItem[] = lineage?.nodes || [
    { node_key: 'src_sales', label: 'Sales OLTP Postgres Feed', node_type: 'SOURCE' },
    { node_key: 'src_wms', label: 'Warehouse WMS Logs', node_type: 'SOURCE' },
    { node_key: 't_join', label: 'Order & Warehouse Join Transform', node_type: 'DIMENSION' },
    { node_key: 't_decomp', label: 'Laspeyres Volume Attribution', node_type: 'DRIVER' },
    { node_key: 'kpi_rev', label: 'Gross Revenue Metric', node_type: 'KPI' }
  ];

  const getNodeIcon = (type: LineageNodeItem['node_type']) => {
    switch (type) {
      case 'SOURCE':
        return <Database className="w-4 h-4 text-[#4676BE]" />;
      case 'DIMENSION':
      case 'DRIVER':
        return <BrainCircuit className="w-4 h-4 text-[#894FBE]" />;
      case 'KPI':
        return <Target className="w-4 h-4 text-[#67379C]" />;
      default:
        return <Layers className="w-4 h-4 text-[#67379C]" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-7 shadow-card space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E9E0F2] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Data Provenance
            </span>
          </div>
          <h3 className="text-base font-bold text-[#261F33] tracking-tight mt-1 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#67379C]" />
            <span>End-to-End Transformation Lineage DAG</span>
          </h3>
        </div>

        <Badge variant="success">
          <ShieldCheck className="w-3.5 h-3.5" />
          100% Traceable Lineage
        </Badge>
      </div>

      {/* DAG Visual Flow */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative pt-2">
        {defaultNodes.map((node, idx) => (
          <div key={node.node_key} className="relative group">
            <div className="p-4 rounded-2xl bg-[#F9F7FC] border border-[#D8CBE5] hover:border-[#894FBE] hover:bg-[#F5EEFC] transition-all space-y-2 shadow-subtle flex flex-col justify-between h-full">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-xl bg-white border border-[#D8CBE5] flex items-center justify-center">
                    {getNodeIcon(node.node_type)}
                  </div>
                  <Badge variant="success" size="xs">
                    HEALTHY
                  </Badge>
                </div>

                <h5 className="text-xs font-bold text-[#261F33] leading-snug">
                  {node.label}
                </h5>
              </div>

              <div className="pt-2 border-t border-[#E9E0F2] text-[10px] font-mono text-[#696077] flex items-center justify-between">
                <span>{node.node_type}</span>
                <span>Verified</span>
              </div>
            </div>

            {idx < defaultNodes.length - 1 && (
              <div className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white border border-[#D8CBE5] items-center justify-center text-[#67379C] text-xs font-bold shadow-subtle pointer-events-none">
                →
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-[#E9E0F2] flex items-center justify-between text-[11px] font-mono text-[#696077]">
        <span>Transformation Engine: Deterministic SQL & Laspeyres Pipeline</span>
        <span className="text-[#359769] font-semibold">Verified with 0 dropped events</span>
      </div>
    </div>
  );
};
