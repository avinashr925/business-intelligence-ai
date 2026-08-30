/**
 * Analysis & Intelligence State Context
 * Manages active KPI analysis, loading state, active tab, and one-click demo triggers.
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/client';
import { AnalysisResponse, KpiCardData, MaterialMovementItem } from '../types';
import { useAuth } from './AuthContext';

interface AnalysisContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedKpi: string;
  setSelectedKpi: (kpiId: string) => void;
  analysis: AnalysisResponse | null;
  isLoading: boolean;
  error: string | null;
  kpiCards: KpiCardData[];
  materialMovements: MaterialMovementItem[];
  runAnalysis: (kpiId?: string, scenarioOverride?: string, shouldSwitchTab?: boolean) => Promise<void>;
  runDemoScenario: (scenarioId: string) => Promise<any>;
  refreshOverview: () => Promise<void>;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export const AnalysisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentRole } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedKpi, setSelectedKpi] = useState<string>('revenue');
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [kpiCards, setKpiCards] = useState<KpiCardData[]>([]);
  const [materialMovements, setMaterialMovements] = useState<MaterialMovementItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const refreshOverview = async () => {
    try {
      const [cards, movements] = await Promise.all([
        api.getKpiCards().catch(() => []),
        api.getMaterialMovements().catch(() => [])
      ]);
      setKpiCards(cards);
      setMaterialMovements(movements);
    } catch (err: any) {
      console.error('Failed to load overview data:', err);
    }
  };

  const runAnalysis = async (kpiId?: string, scenarioOverride?: string, shouldSwitchTab: boolean = false) => {
    const targetKpi = kpiId || selectedKpi;
    setSelectedKpi(targetKpi);
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.runAnalysis({
        kpi_id: targetKpi,
        persona: currentRole,
        scenario_override: scenarioOverride
      });
      setAnalysis(res);
      if (shouldSwitchTab) {
        setActiveTab('insights');
      }
    } catch (err: any) {
      setError(err.message || 'Analysis failed to execute');
    } finally {
      setIsLoading(false);
    }
  };

  const runDemoScenario = async (scenarioId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (scenarioId === 'scenario-d') {
        const res = await api.runDemoScenario(scenarioId, currentRole);
        setActiveTab('governance');
        return res;
      }
      const res = await api.runDemoScenario(scenarioId, currentRole);
      if (res && (res.analysis_id || res.ranked_drivers)) {
        setAnalysis(res as AnalysisResponse);
        setActiveTab('insights');
      }
      return res;
    } catch (err: any) {
      setError(err.message || 'Demo scenario execution failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Re-run analysis on persona change if analysis already active
  useEffect(() => {
    if (analysis) {
      runAnalysis(selectedKpi, undefined, false);
    }
  }, [currentRole]);

  useEffect(() => {
    refreshOverview();
  }, []);

  return (
    <AnalysisContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedKpi,
        setSelectedKpi,
        analysis,
        isLoading,
        error,
        kpiCards,
        materialMovements,
        runAnalysis,
        runDemoScenario,
        refreshOverview
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
};
