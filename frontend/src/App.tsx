import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { AnalysisProvider, useAnalysis } from './context/AnalysisContext';
import { Navbar } from './components/layout/Navbar';
import { GoldenDemoBar } from './components/demo/GoldenDemoBar';
import { OverviewPage } from './pages/OverviewPage';
import { InsightsPage } from './pages/InsightsPage';
import { ActionsPage } from './pages/ActionsPage';
import { DataHealthPage } from './pages/DataHealthPage';
import { GovernancePage } from './pages/GovernancePage';
import { FeedbackPage } from './pages/FeedbackPage';
import { TelemetryPage } from './pages/TelemetryPage';
import { Layers, ShieldCheck, Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeTab, setActiveTab, analysis } = useAnalysis();

  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPage />;
      case 'insights':
        return <InsightsPage />;
      case 'actions':
        return <ActionsPage />;
      case 'data-health':
        return <DataHealthPage />;
      case 'governance':
        return <GovernancePage />;
      case 'feedback':
        return <FeedbackPage />;
      case 'telemetry':
        return <TelemetryPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7FC] text-[#261F33] flex flex-col font-sans selection:bg-[#EEE4F9] selection:text-[#67379C]">
      {/* Top Main Navigation Bar */}
      <Navbar />

      {/* 1-Click Golden Demo Scenarios Header Bar */}
      <GoldenDemoBar />

      {/* Main Content Workspace (Max width 1440px with responsive padding) */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {renderPage()}
      </main>

      {/* Governed Enterprise Footer */}
      <footer className="bg-[#F5EEFC] border-t border-[#D8CBE5] py-8 text-xs text-[#696077]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-[#D8CBE5] flex items-center justify-center shadow-subtle">
                <Layers className="w-4 h-4 text-[#67379C]" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-[#261F33]">
                  BusinessIntelligence<span className="text-[#67379C]">.ai</span>
                </span>
                <p className="text-[11px] text-[#696077] font-mono">
                  Enterprise AI Decision Intelligence Platform
                </p>
              </div>
            </div>

            {/* Footer Navigation Links */}
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
              <button onClick={() => setActiveTab('overview')} className="hover:text-[#67379C] transition-colors">
                Product
              </button>
              <button onClick={() => setActiveTab('governance')} className="hover:text-[#67379C] transition-colors">
                Architecture & Semantics
              </button>
              <button onClick={() => setActiveTab('governance')} className="hover:text-[#67379C] transition-colors">
                Governance & Trust
              </button>
              <button onClick={() => setActiveTab('data-health')} className="hover:text-[#67379C] transition-colors">
                Security & SLAs
              </button>
              <button onClick={() => setActiveTab('telemetry')} className="hover:text-[#67379C] transition-colors">
                Telemetry & Economics
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E9E0F2] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono">
            <span className="text-[#696077]">
              Non-LLM Deterministic Analytics Core &bull; Governed Semantic Layer Contracts
            </span>
            {analysis?.is_llm_generated ? (
              <span className="text-[#67379C] font-semibold flex items-center gap-1.5 bg-[#EEE4F9] px-2.5 py-1 rounded-full border border-[#D8CBE5]">
                <span className="w-2 h-2 rounded-full bg-[#67379C] animate-pulse" />
                {analysis.generation_method || 'Gemini 3.7 Synthesis Active'}
              </span>
            ) : (
              <span className="text-[#359769] font-semibold flex items-center gap-1.5 bg-[#EBF7F1] px-2.5 py-1 rounded-full border border-[#B8E5CF]">
                <span className="w-2 h-2 rounded-full bg-[#359769]" />
                {analysis?.generation_method || 'Deterministic Offline Fallback Active'}
              </span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AnalysisProvider>
        <AppContent />
      </AnalysisProvider>
    </AuthProvider>
  );
};

export default App;
