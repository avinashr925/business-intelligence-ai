import React, { useState, useEffect } from 'react';
import { Sparkles, LayoutDashboard, BrainCircuit, Activity, ShieldCheck, RefreshCw, Zap } from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import { DataHealthOverviewResponse, RecommendedAction } from '../types';
import { HeroSection } from '../components/overview/HeroSection';
import { EvidenceFirstAiSection } from '../components/overview/EvidenceFirstAiSection';
import { EnterpriseStorySections } from '../components/overview/EnterpriseStorySections';
import { GlobalFiltersBar } from '../components/overview/GlobalFiltersBar';
import { KpiCarousel } from '../components/overview/KpiCarousel';
import { WhyDidChangeSection } from '../components/overview/WhyDidChangeSection';
import { BusinessPulseChart } from '../components/overview/BusinessPulseChart';
import { TopOpportunitiesCard } from '../components/overview/TopOpportunitiesCard';
import { DataHealthOverviewCard } from '../components/overview/DataHealthOverviewCard';
import { RecentAlertsCard } from '../components/overview/RecentAlertsCard';
import { RecommendedActionsOverviewCard } from '../components/overview/RecommendedActionsOverviewCard';
import { DataSourcesStatusCard } from '../components/overview/DataSourcesStatusCard';
import { LoadingState } from '../components/common/LoadingState';

export const OverviewPage: React.FC = () => {
  const {
    kpiCards,
    materialMovements,
    selectedKpi,
    setSelectedKpi,
    analysis,
    runAnalysis,
    setActiveTab,
    isLoading
  } = useAnalysis();

  const { currentRole } = useAuth();

  const [dataHealth, setDataHealth] = useState<DataHealthOverviewResponse | null>(null);
  const [actions, setActions] = useState<RecommendedAction[]>([]);

  // Fetch supporting overview data
  const loadSupportingData = async () => {
    try {
      const [healthRes, actionsRes] = await Promise.all([
        api.getDataHealth().catch(() => null),
        api.getActions().catch(() => [])
      ]);
      if (healthRes) setDataHealth(healthRes);
      if (actionsRes) setActions(actionsRes);
    } catch (err) {
      console.error('Failed to load supporting overview data:', err);
    }
  };

  useEffect(() => {
    loadSupportingData();
  }, []);

  // Ensure analysis is loaded for selected KPI without forcing a tab switch
  useEffect(() => {
    if (!analysis || analysis.kpi_id !== selectedKpi) {
      runAnalysis(selectedKpi, undefined, false);
    }
  }, [selectedKpi]);

  const activeCard = kpiCards.find(c => c.id === selectedKpi) || kpiCards[0];

  const handleInvestigate = (kpiId: string) => {
    runAnalysis(kpiId, undefined, true);
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* 1. Hero Section: Spacious 2-Column Headline + Live Preview + Data Flow */}
      <HeroSection
        onExplore={() => handleInvestigate(selectedKpi || 'revenue')}
        onSeeHowItWorks={() => setActiveTab('insights')}
      />

      {/* 2. Global Intelligence Slicers Bar */}
      <GlobalFiltersBar onApplyFilters={() => runAnalysis(selectedKpi, undefined, false)} />

      {/* 3. KPI Carousel — Top Navigation Tabs & Large Active KPI Panel */}
      {kpiCards.length > 0 ? (
        <KpiCarousel
          cards={kpiCards}
          selectedKpiId={selectedKpi}
          onSelectKpi={(kpiId) => setSelectedKpi(kpiId)}
          onInvestigate={(kpiId) => handleInvestigate(kpiId)}
          analysis={analysis}
        />
      ) : (
        <LoadingState message="Loading Core Governed KPIs..." />
      )}

      {/* 4. "Why Did This Change?" + Business Pulse (2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <WhyDidChangeSection
            analysis={analysis}
            selectedKpiName={activeCard?.display_name || 'Revenue'}
            onViewLineage={() => setActiveTab('insights')}
            isLoading={isLoading}
          />
        </div>

        <div className="lg:col-span-5">
          <BusinessPulseChart
            kpiName={activeCard?.display_name || 'Gross Revenue'}
            data={activeCard?.sparkline_data || []}
            formattedCurrent={activeCard?.formatted_current || '$0'}
            percentageChange={activeCard?.percentage_change || 0}
          />
        </div>
      </div>

      {/* 5. Evidence-First AI Section: Deterministic Truth vs Gemini Synthesis */}
      <EvidenceFirstAiSection />

      {/* 6. Top Opportunities + Data Health + Recent Alerts (3-Column Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TopOpportunitiesCard
          movements={materialMovements}
          evidence={analysis?.evidence || []}
          onSelectKpi={(kpiId) => {
            setSelectedKpi(kpiId);
            runAnalysis(kpiId, undefined, false);
          }}
        />

        <DataHealthOverviewCard
          dataHealth={dataHealth}
          onNavigateToHealth={() => setActiveTab('data-health')}
        />

        <RecentAlertsCard
          dataHealth={dataHealth}
          movements={materialMovements}
          onSelectKpi={(kpiId) => setSelectedKpi(kpiId)}
        />
      </div>

      {/* 7. Recommended Actions + Data Sources Status (2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <RecommendedActionsOverviewCard
            actions={actions}
            onNavigateToActions={() => setActiveTab('actions')}
            onSelectAction={() => setActiveTab('actions')}
          />
        </div>

        <div className="lg:col-span-6">
          <DataSourcesStatusCard
            sources={dataHealth?.sources || []}
            onNavigateToHealth={() => setActiveTab('data-health')}
          />
        </div>
      </div>

      {/* 8. Enterprise Storytelling & Workflow Section */}
      <EnterpriseStorySections />
    </div>
  );
};
