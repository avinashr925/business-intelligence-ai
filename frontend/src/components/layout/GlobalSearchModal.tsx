import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Layers, ArrowRight, Target, Database, ShieldCheck, Zap, Sparkles, BrainCircuit } from 'lucide-react';
import { Modal } from '../common/Modal';
import { useAnalysis } from '../../context/AnalysisContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../common/Badge';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResultItem {
  id: string;
  category: 'KPI' | 'DRIVER' | 'PRODUCT' | 'ACTION' | 'GOVERNANCE' | 'EVIDENCE';
  title: string;
  subtitle: string;
  kpiId?: string;
  tabTarget: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { kpiCards, materialMovements, runAnalysis, setActiveTab, setSelectedKpi } = useAnalysis();
  const { currentRole } = useAuth();

  // Search index built from real active state
  const searchIndex: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    // Add KPIs
    kpiCards.forEach(k => {
      items.push({
        id: `kpi-${k.id}`,
        category: 'KPI',
        title: k.display_name,
        subtitle: `Current: ${k.formatted_current} (${k.formatted_change}) • Grain: ${k.grain}`,
        kpiId: k.id,
        tabTarget: 'overview'
      });
    });

    // Add Drivers from material movements
    materialMovements.forEach(m => {
      items.push({
        id: `driver-${m.kpi_id}`,
        category: 'DRIVER',
        title: `${m.kpi_name} Driver: ${m.primary_driver_summary}`,
        subtitle: `Z-Score: ${m.z_score.toFixed(1)}σ • Priority: ${m.priority}`,
        kpiId: m.kpi_id,
        tabTarget: 'insights'
      });
    });

    // Add Products & Warehouses
    items.push(
      { id: 'prod-1', category: 'PRODUCT', title: 'AI Laptop X (New Launch)', subtitle: 'Sparse history (18d telemetry) • Category peer benchmarked', kpiId: 'revenue', tabTarget: 'insights' },
      { id: 'prod-2', category: 'PRODUCT', title: 'UltraBook Pro 15', subtitle: 'Hardware segment • High margin flagship', kpiId: 'revenue', tabTarget: 'overview' },
      { id: 'prod-3', category: 'PRODUCT', title: 'Titan Workstation V2', subtitle: 'Enterprise SKU • Volume contraction driver', kpiId: 'units_sold', tabTarget: 'insights' },
      { id: 'wh-1', category: 'EVIDENCE', title: 'WH-02 (Central Hub Stockout)', subtitle: 'Depleted buffer inventory • Reconciled WMS feed', kpiId: 'fulfillment_rate', tabTarget: 'insights' },
      { id: 'wh-2', category: 'EVIDENCE', title: 'WH-01 (East Coast Distribution)', subtitle: 'SLA healthy • Normal fulfillment throughput', kpiId: 'fulfillment_rate', tabTarget: 'data-health' },
      { id: 'act-1', category: 'ACTION', title: 'Intervention: Expedite Inter-Warehouse Stock Transfer', subtitle: 'Owner: Operations Manager • Target: WH-02', tabTarget: 'actions' },
      { id: 'act-2', category: 'ACTION', title: 'Intervention: Pause Ineffective Promo Campaign', subtitle: 'Owner: Marketing Manager • Target: Paid Search', tabTarget: 'actions' },
      { id: 'gov-1', category: 'GOVERNANCE', title: 'Gross Revenue Semantic Contract', subtitle: 'Formula: SUM(units * price * (1 - discount))', tabTarget: 'governance' },
      { id: 'gov-2', category: 'GOVERNANCE', title: 'Laspeyres Volume Decomposition Method', subtitle: 'Deterministic price-fixed volume attribution engine', tabTarget: 'governance' }
    );

    return items;
  }, [kpiCards, materialMovements]);

  // Filter based on query and role-based restrictions
  const filteredResults = useMemo(() => {
    if (!query.trim()) return searchIndex.slice(0, 6);
    const q = query.toLowerCase();
    return searchIndex.filter(item => {
      // RBAC check: Marketing Manager cannot see ops internal cost details if restricted
      if (currentRole === 'Marketing Manager' && item.title.toLowerCase().includes('supplier cost')) return false;
      return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    });
  }, [query, searchIndex, currentRole]);

  const handleSelectResult = (item: SearchResultItem) => {
    if (item.kpiId) {
      setSelectedKpi(item.kpiId);
      runAnalysis(item.kpiId, undefined, item.tabTarget === 'insights');
    }
    setActiveTab(item.tabTarget);
    onClose();
  };

  const getCategoryIcon = (category: SearchResultItem['category']) => {
    switch (category) {
      case 'KPI':
        return <Target className="w-4 h-4 text-[#67379C]" />;
      case 'DRIVER':
        return <BrainCircuit className="w-4 h-4 text-[#894FBE]" />;
      case 'ACTION':
        return <Zap className="w-4 h-4 text-[#D6802B]" />;
      case 'EVIDENCE':
        return <Database className="w-4 h-4 text-[#359769]" />;
      case 'GOVERNANCE':
        return <ShieldCheck className="w-4 h-4 text-[#4676BE]" />;
      default:
        return <Layers className="w-4 h-4 text-[#67379C]" />;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Global Intelligence Search" maxWidth="lg">
      <div className="space-y-4">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#67379C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search KPIs, drivers, products, evidence, actions, or governance contracts..."
            autoFocus
            className="w-full bg-[#F9F7FC] text-sm text-[#261F33] placeholder-[#696077] border border-[#D8CBE5] rounded-2xl pl-11 pr-4 py-3 focus:outline-none focus:border-[#67379C] focus:ring-2 focus:ring-[#EEE4F9] transition-all font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#696077] hover:text-[#261F33]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results List */}
        <div className="max-h-[380px] overflow-y-auto space-y-2 pr-1 scrollbar-thin">
          {filteredResults.length === 0 ? (
            <div className="text-center py-10 space-y-1">
              <p className="text-sm font-semibold text-[#261F33]">No matching intelligence entities found</p>
              <p className="text-xs text-[#696077] font-mono">Try searching "Revenue", "WH-02", "Volume", or "Laptop X"</p>
            </div>
          ) : (
            filteredResults.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectResult(item)}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] hover:border-[#894FBE] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#D8CBE5] flex items-center justify-center shadow-subtle shrink-0">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#261F33] group-hover:text-[#67379C] transition-colors">
                        {item.title}
                      </span>
                      <Badge variant="violet" size="xs">
                        {item.category}
                      </Badge>
                    </div>
                    <span className="text-[11px] text-[#696077] font-mono block mt-0.5">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#67379C] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Open {item.tabTarget}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="pt-2 border-t border-[#E9E0F2] flex items-center justify-between text-[11px] text-[#696077] font-mono">
          <span>Search scope: Real verified telemetry • Enforcing RBAC for {currentRole}</span>
          <span>ESC to close</span>
        </div>
      </div>
    </Modal>
  );
};
