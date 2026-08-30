import React, { useState } from 'react';
import { Play, Sparkles, AlertOctagon, HelpCircle, ShieldAlert, Users, Info } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export const GoldenDemoBar: React.FC = () => {
  const { runDemoScenario, isLoading } = useAnalysis();
  const { currentRole } = useAuth();
  const [activeScenario, setActiveScenario] = useState<string>('scenario-a');
  const [demoFeedback, setDemoFeedback] = useState<string | null>(null);

  const scenarios = [
    {
      id: 'scenario-a',
      name: 'Scenario A: High-Confidence Hero',
      tag: 'Multi-Factor Laspeyres',
      icon: <Sparkles className="w-3.5 h-3.5 text-[#67379C]" />,
      activeStyle: 'bg-[#67379C] text-white border-[#67379C] shadow-button-violet',
      description: 'Revenue movement decomposed into Volume, Price, Mix, Marketing, and Seasonality, drilling down to WH-02 stockout with 90% confidence.'
    },
    {
      id: 'scenario-b',
      name: 'Scenario B: Low Confidence & Abstention',
      tag: 'Abstain (<50%)',
      icon: <AlertOctagon className="w-3.5 h-3.5 text-[#CD495B]" />,
      activeStyle: 'bg-[#CD495B] text-white border-[#CD495B]',
      description: 'Stale marketing (> 4h) + incomplete WMS + contradictory signals -> System explicitly ABSTAINS from overclaiming.'
    },
    {
      id: 'scenario-c',
      name: 'Scenario C: Sparse History',
      tag: 'AI Laptop X (18d)',
      icon: <HelpCircle className="w-3.5 h-3.5 text-[#D6802B]" />,
      activeStyle: 'bg-[#D6802B] text-white border-[#D6802B]',
      description: 'New product with 18 days history (vs 60d standard baseline) -> Evaluated via Category Peer Benchmark.'
    },
    {
      id: 'scenario-d',
      name: 'Scenario D: Server-Side RBAC',
      tag: 'Security & 403',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-[#359769]" />,
      activeStyle: 'bg-[#359769] text-white border-[#359769]',
      description: 'Demonstrates server-side domain access checks. Attempt unauthorized access to verify HTTP 403 Forbidden.'
    },
    {
      id: 'scenario-e',
      name: 'Scenario E: Persona Comparison',
      tag: 'CEO / Mkt / Ops',
      icon: <Users className="w-3.5 h-3.5 text-[#894FBE]" />,
      activeStyle: 'bg-[#894FBE] text-white border-[#894FBE] shadow-button-violet',
      description: 'The SAME verified root cause presented through CEO, Marketing Manager, and Operations Manager lenses.'
    }
  ];

  const handleRun = async (scenarioId: string) => {
    setActiveScenario(scenarioId);
    setDemoFeedback(null);
    try {
      if (scenarioId === 'scenario-d') {
        // Test RBAC
        try {
          if (currentRole === 'Marketing Manager') {
            await api.testRestrictedOps();
            setDemoFeedback('Authorized as Marketing Manager.');
          } else if (currentRole === 'Operations Manager') {
            await api.testRestrictedMkt();
            setDemoFeedback('Authorized as Operations Manager.');
          } else {
            setDemoFeedback('CEO has full access across all domains.');
          }
        } catch (err: any) {
          setDemoFeedback(`[SERVER-SIDE 403 REJECTION]: ${err.message}`);
        }
        await runDemoScenario(scenarioId);
      } else {
        await runDemoScenario(scenarioId);
      }
    } catch (err: any) {
      setDemoFeedback(`Error running scenario: ${err.message}`);
    }
  };

  return (
    <div className="bg-[#F5EEFC] border-b border-[#D8CBE5] px-4 py-2.5">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#67379C] flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-[#D8CBE5] shadow-subtle">
            <Play className="w-3 h-3 text-[#67379C] fill-[#67379C]" />
            Golden Demo Scenarios:
          </span>
        </div>

        {/* Scenario Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {scenarios.map((sc) => {
            const isSelected = activeScenario === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => handleRun(sc.id)}
                disabled={isLoading}
                title={sc.description}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 ${
                  isSelected
                    ? sc.activeStyle
                    : 'bg-white border-[#D8CBE5] text-[#261F33] hover:text-[#67379C] hover:border-[#894FBE] hover:bg-[#F9F7FC] shadow-subtle'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {sc.icon}
                <span>{sc.name.split(':')[1] || sc.name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                  isSelected ? 'bg-white/20 text-white border-white/30' : 'bg-[#EEE4F9] text-[#67379C] border-[#D8CBE5]'
                }`}>
                  {sc.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {demoFeedback && (
        <div className="max-w-[1440px] mx-auto mt-2 text-xs p-2.5 rounded-xl bg-white border border-[#894FBE] flex items-center gap-2 text-[#261F33] font-mono shadow-subtle animate-slide-up">
          <Info className="w-4 h-4 text-[#67379C] shrink-0" />
          <span>{demoFeedback}</span>
        </div>
      )}
    </div>
  );
};
