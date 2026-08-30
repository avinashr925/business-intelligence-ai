import React, { useState } from 'react';
import { Filter, Calendar, MapPin, Tag, Users, DollarSign, RotateCcw, Check } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';

interface GlobalFiltersBarProps {
  onApplyFilters?: () => void;
}

export const GlobalFiltersBar: React.FC<GlobalFiltersBarProps> = ({ onApplyFilters }) => {
  const { selectedKpi, runAnalysis } = useAnalysis();

  const [dateRange, setDateRange] = useState<string>('7d');
  const [region, setRegion] = useState<string>('ALL');
  const [category, setCategory] = useState<string>('ALL');
  const [segment, setSegment] = useState<string>('ALL');
  const [currency, setCurrency] = useState<string>('USD');

  const handleApply = () => {
    runAnalysis(selectedKpi, undefined, false);
    onApplyFilters?.();
  };

  const handleReset = () => {
    setDateRange('7d');
    setRegion('ALL');
    setCategory('ALL');
    setSegment('ALL');
    setCurrency('USD');
    runAnalysis(selectedKpi, undefined, false);
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#D8CBE5] p-4 sm:p-5 shadow-card space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-[#EEE4F9] border border-[#D8CBE5] flex items-center justify-center text-[#67379C]">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#261F33] block">Global Dimensional Slicers</span>
            <span className="text-[10px] text-[#696077] font-mono">Real-time dynamic SQL query scoping</span>
          </div>
        </div>

        {/* Filter Select Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 flex-1 max-w-4xl">
          {/* Date Range */}
          <div className="flex items-center gap-1.5 bg-[#F9F7FC] border border-[#D8CBE5] rounded-xl px-2.5 py-1.5 text-xs">
            <Calendar className="w-3.5 h-3.5 text-[#67379C] shrink-0" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-transparent text-[#261F33] font-medium text-xs focus:outline-none w-full cursor-pointer"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="ytd">Year to Date</option>
            </select>
          </div>

          {/* Region */}
          <div className="flex items-center gap-1.5 bg-[#F9F7FC] border border-[#D8CBE5] rounded-xl px-2.5 py-1.5 text-xs">
            <MapPin className="w-3.5 h-3.5 text-[#4676BE] shrink-0" />
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="bg-transparent text-[#261F33] font-medium text-xs focus:outline-none w-full cursor-pointer"
            >
              <option value="ALL">All Regions</option>
              <option value="NA">North America</option>
              <option value="EMEA">EMEA</option>
              <option value="APAC">APAC</option>
            </select>
          </div>

          {/* Product Category */}
          <div className="flex items-center gap-1.5 bg-[#F9F7FC] border border-[#D8CBE5] rounded-xl px-2.5 py-1.5 text-xs">
            <Tag className="w-3.5 h-3.5 text-[#894FBE] shrink-0" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-[#261F33] font-medium text-xs focus:outline-none w-full cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              <option value="HARDWARE">Hardware Laptops</option>
              <option value="ACCESSORIES">Accessories & Audio</option>
              <option value="SERVICES">Cloud Services</option>
            </select>
          </div>

          {/* Customer Segment */}
          <div className="flex items-center gap-1.5 bg-[#F9F7FC] border border-[#D8CBE5] rounded-xl px-2.5 py-1.5 text-xs">
            <Users className="w-3.5 h-3.5 text-[#359769] shrink-0" />
            <select
              value={segment}
              onChange={(e) => setSegment(e.target.value)}
              className="bg-transparent text-[#261F33] font-medium text-xs focus:outline-none w-full cursor-pointer"
            >
              <option value="ALL">All Segments</option>
              <option value="ENTERPRISE">Enterprise B2B</option>
              <option value="CONSUMER">Direct Consumer</option>
              <option value="SMB">Mid-Market SMB</option>
            </select>
          </div>

          {/* Currency */}
          <div className="flex items-center gap-1.5 bg-[#F9F7FC] border border-[#D8CBE5] rounded-xl px-2.5 py-1.5 text-xs">
            <DollarSign className="w-3.5 h-3.5 text-[#D6802B] shrink-0" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-[#261F33] font-medium text-xs focus:outline-none w-full cursor-pointer"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleApply}
            className="flex items-center gap-1 px-3.5 py-1.5 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-xl text-xs font-bold shadow-button-violet transition-all"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply Slicers</span>
          </button>

          <button
            onClick={handleReset}
            title="Reset Filters"
            className="p-1.5 text-[#696077] hover:text-[#261F33] hover:bg-[#EEE4F9] rounded-xl border border-[#D8CBE5] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
