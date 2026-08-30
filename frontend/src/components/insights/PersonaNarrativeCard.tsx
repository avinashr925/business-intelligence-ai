import React from 'react';
import { Sparkles, Shield, Briefcase, Truck, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnalysisResponse } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../common/Badge';

interface PersonaNarrativeCardProps {
  analysis: AnalysisResponse;
  selectedPersona?: string;
  onSelectPersona?: (role: string) => void;
}

export const PersonaNarrativeCard: React.FC<PersonaNarrativeCardProps> = ({
  analysis,
  selectedPersona,
  onSelectPersona
}) => {
  const { currentRole, switchPersona } = useAuth();
  const activeRole = selectedPersona || currentRole;

  const narrativeText = analysis.persona_narrative || analysis.executive_summary;

  const personaList = [
    { role: 'CEO', label: 'CEO', title: 'Top-Line Strategy', icon: <Shield className="w-4 h-4" /> },
    { role: 'Marketing Manager', label: 'Marketing', title: 'Attribution & Promos', icon: <Briefcase className="w-4 h-4" /> },
    { role: 'Operations Manager', label: 'Operations', title: 'Supply Chain & WH-02', icon: <Truck className="w-4 h-4" /> }
  ];

  const handlePersonaClick = (role: string) => {
    switchPersona(role as any);
    onSelectPersona?.(role);
  };

  const getStrategicImplications = () => {
    if (activeRole === 'CEO') {
      return [
        'Protect top-line growth by prioritizing inventory allocations to high-margin accounts.',
        'Evaluate supplier lead time SLAs to reduce unexpected logistics stockouts.'
      ];
    }
    if (activeRole === 'Marketing Manager') {
      return [
        'Reallocate ad spend away from stockout SKUs to prevent wasted customer acquisition spend.',
        'Synchronize promotional campaigns with warehouse stock availability in real time.'
      ];
    }
    return [
      'Expedite inter-warehouse transfers from WH-01 to WH-02 to replenish AI Laptop X buffer.',
      'Audit safety stock parameters across regional distribution hubs.'
    ];
  };

  const getRecommendedInterventions = () => {
    if (activeRole === 'CEO') {
      return [
        'Authorize expedited inter-warehouse stock replenishment.',
        'Initiate executive review of distribution partner delivery performance.'
      ];
    }
    if (activeRole === 'Marketing Manager') {
      return [
        'Pause paid search acquisition campaigns for out-of-stock SKUs.',
        'Direct promo traffic toward alternative high-stock hardware categories.'
      ];
    }
    return [
      'Issue transfer order: 500 units from WH-01 to WH-02.',
      'Adjust automated reorder trigger points to prevent recurring stockouts.'
    ];
  };

  return (
    <div className="bg-white rounded-3xl border border-[#D8CBE5] p-6 sm:p-8 shadow-card space-y-6">
      {/* Header with Persona Switcher Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E9E0F2] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#67379C] font-bold bg-[#EEE4F9] px-2.5 py-0.5 rounded-full border border-[#D8CBE5]">
              Cross-Persona Synthesis
            </span>
            <Badge variant="violet">
              <Sparkles className="w-3.5 h-3.5" />
              Role-Adapted Intelligence
            </Badge>
          </div>
          <h3 className="text-xl font-bold text-[#261F33] tracking-tight mt-1.5">
            Executive Narrative Briefing
          </h3>
        </div>

        {/* 3 Persona Pills */}
        <div className="flex items-center gap-2 bg-[#F9F7FC] p-1.5 rounded-2xl border border-[#D8CBE5] overflow-x-auto scrollbar-thin">
          {personaList.map((p) => {
            const isSelected = activeRole === p.role;
            return (
              <button
                key={p.role}
                onClick={() => handlePersonaClick(p.role)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#67379C] text-white shadow-button-violet font-bold'
                    : 'text-[#696077] hover:text-[#261F33] hover:bg-[#EEE4F9]'
                }`}
              >
                {p.icon}
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Narrative Body */}
      <div className="space-y-4">
        <div className="bg-[#F9F7FC] p-5 rounded-2xl border border-[#D8CBE5] space-y-2">
          <span className="text-xs font-bold text-[#67379C] uppercase font-mono tracking-wider block">
            {activeRole} Briefing Summary
          </span>
          <p className="text-sm sm:text-base text-[#261F33] leading-relaxed font-sans font-medium">
            {narrativeText}
          </p>
        </div>

        {/* 2-Column: Strategic Implications + Recommended Interventions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strategic Implications */}
          <div className="p-4 rounded-2xl bg-white border border-[#D8CBE5] space-y-2 shadow-subtle">
            <h4 className="text-xs font-bold uppercase font-mono text-[#4676BE] tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#4676BE]" />
              Strategic Implications
            </h4>
            <ul className="space-y-2 text-xs text-[#696077]">
              {getStrategicImplications().map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#4676BE] font-bold mt-0.5">•</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Interventions */}
          <div className="p-4 rounded-2xl bg-white border border-[#D8CBE5] space-y-2 shadow-subtle">
            <h4 className="text-xs font-bold uppercase font-mono text-[#359769] tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#359769]" />
              Recommended Interventions
            </h4>
            <ul className="space-y-2 text-xs text-[#696077]">
              {getRecommendedInterventions().map((action, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#359769] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#261F33]">{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
