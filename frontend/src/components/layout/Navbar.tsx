import React, { useState } from 'react';
import {
  LayoutDashboard,
  BrainCircuit,
  Zap,
  Activity,
  ShieldCheck,
  MessageSquareHeart,
  Cpu,
  Layers,
  Search,
  Bell,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useAuth } from '../../context/AuthContext';
import { RoleBadge } from './RoleBadge';
import { GlobalSearchModal } from './GlobalSearchModal';
import { NotificationPanel } from './NotificationPanel';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, selectedKpi, runAnalysis } = useAnalysis();
  const { currentRole, switchPersona } = useAuth();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'insights', label: 'Insights & Root-Cause', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'actions', label: 'Actions', icon: <Zap className="w-4 h-4" /> },
    { id: 'data-health', label: 'Data Health', icon: <Activity className="w-4 h-4" /> },
    { id: 'governance', label: 'Governance', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquareHeart className="w-4 h-4" /> },
    { id: 'telemetry', label: 'Telemetry', icon: <Cpu className="w-4 h-4" /> }
  ];

  const handleExploreIntelligence = () => {
    runAnalysis(selectedKpi || 'revenue', undefined, true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D8CBE5] shadow-card">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row: Brand, Search, Persona, Notifications, Primary CTA */}
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Brand Logo & Name */}
            <div
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#67379C] to-[#894FBE] p-0.5 shadow-button-violet flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <Layers className="w-5 h-5 text-[#67379C]" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight text-[#261F33]">
                    BusinessIntelligence<span className="text-[#67379C]">.ai</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#EEE4F9] text-[#67379C] border border-[#D8CBE5]">
                    Enterprise
                  </span>
                </div>
                <p className="text-[11px] text-[#696077] font-mono hidden sm:block">
                  Governed Decision Intelligence
                </p>
              </div>
            </div>

            {/* Persona Switcher & Controls */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              {/* Search Trigger */}
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Global Search"
                className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] text-[#696077] hover:text-[#67379C] text-xs font-medium transition-all"
              >
                <Search className="w-4 h-4 text-[#67379C]" />
                <span className="hidden md:inline">Search...</span>
                <kbd className="hidden md:inline font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-[#D8CBE5]">⌘K</kbd>
              </button>

              {/* Notification Bell */}
              <button
                onClick={() => setIsNotificationsOpen(true)}
                aria-label="Notifications"
                className="relative p-2 rounded-2xl bg-[#F9F7FC] hover:bg-[#EEE4F9] border border-[#D8CBE5] text-[#696077] hover:text-[#67379C] transition-colors"
              >
                <Bell className="w-4 h-4 text-[#67379C]" />
                <span className="w-2 h-2 rounded-full bg-[#CD495B] absolute top-1.5 right-1.5" />
              </button>

              {/* Persona Switcher Dropdown */}
              <div className="flex items-center gap-1.5 bg-[#F9F7FC] p-1.5 rounded-2xl border border-[#D8CBE5]">
                <span className="text-[11px] text-[#696077] font-mono font-medium px-1 hidden lg:inline">
                  Persona:
                </span>
                <select
                  value={currentRole}
                  onChange={(e) => switchPersona(e.target.value as any)}
                  aria-label="Active Persona Selector"
                  className="bg-white text-xs font-bold text-[#261F33] border border-[#D8CBE5] rounded-xl px-2.5 py-1 focus:outline-none focus:border-[#67379C] cursor-pointer"
                >
                  <option value="CEO">CEO (Eleanor Vance)</option>
                  <option value="Marketing Manager">Marketing Manager (Marcus Chen)</option>
                  <option value="Operations Manager">Operations Manager (Sarah Jenkins)</option>
                </select>
              </div>

              <RoleBadge />

              {/* Primary CTA Button */}
              <button
                onClick={handleExploreIntelligence}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#67379C] hover:bg-[#894FBE] text-white rounded-2xl text-xs font-bold shadow-button-violet transition-all hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explore Intelligence</span>
              </button>
            </div>
          </div>

          {/* Bottom Row: Tab Navigation */}
          <nav className="flex space-x-1 border-t border-[#E9E0F2] pt-1 pb-2 overflow-x-auto scrollbar-thin">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EEE4F9] text-[#67379C] font-bold border border-[#D8CBE5] shadow-subtle'
                      : 'text-[#696077] hover:text-[#261F33] hover:bg-[#F9F7FC]'
                  }`}
                >
                  <span className={isActive ? 'text-[#67379C]' : 'text-[#696077]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Notification Drawer */}
      <NotificationPanel isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
    </>
  );
};
