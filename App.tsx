
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Architecture from './components/Architecture';
import Team from './components/Team';
import AIAgents from './components/AIAgents';
import Footer from './components/Footer';
import GuidedTour from './components/GuidedTour';
import LiveAgentChat from './components/LiveAgentChat';
import ValidationConsole from './components/ValidationConsole';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import FunctionRegistry from './components/FunctionRegistry';
import MVPDashboard from './components/MVPDashboard';
import PitchDeck from './components/PitchDeck';
import LoginPortal from './components/LoginPortal';
import AppPortal from './components/AppPortal';
import ReviewerResources from './components/ReviewerResources';
import SovereignWorkbench from './components/SovereignWorkbench';

type View = 'home' | 'privacy' | 'terms' | 'registry' | 'mvp' | 'pitch' | 'login' | 'app' | 'resources' | 'workbench';

const App: React.FC = () => {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour && currentView === 'home') {
      setIsTourOpen(true);
    }
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderContent = () => {
    switch (currentView) {
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      case 'registry':
        return <FunctionRegistry />;
      case 'mvp':
        return <MVPDashboard />;
      case 'pitch':
        return <PitchDeck />;
      case 'login':
        return <LoginPortal onLogin={() => setCurrentView('workbench')} />;
      case 'app':
        return <AppPortal />;
      case 'resources':
        return <ReviewerResources />;
      case 'workbench':
        return <SovereignWorkbench />;
      default:
        return (
          <>
            <Hero onStartTour={() => setIsTourOpen(true)} />
            
            {/* Core Logic Validation Layer */}
            <section id="validation" className="py-32 bg-slate-950">
              <div className="mx-auto max-w-7xl px-6">
                <div className="text-center mb-16">
                  <h2 className="text-6xl font-bold font-industrial uppercase tracking-tight">SOVEREIGN AUDIT CORE</h2>
                  <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-xl font-light italic">Cross-checking generated Xactimate XML against 2024 IRC building codes via multimodal Gemini inference.</p>
                </div>
                <ValidationConsole />
              </div>
            </section>

            <HowItWorks />
            <AIAgents onViewRegistry={() => setCurrentView('registry')} />
            <Architecture />
            <Team />
          </>
        );
    }
  };

  const showFooter = !['login', 'app', 'workbench'].includes(currentView);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar setView={setCurrentView} activeView={currentView} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      {currentView !== 'mvp' && currentView !== 'pitch' && currentView !== 'app' && currentView !== 'workbench' && <LiveAgentChat />}

      {showFooter && (
        <Footer setView={setCurrentView} />
      )}

      {isTourOpen && currentView === 'home' && (
        <GuidedTour onClose={() => {
          setIsTourOpen(false);
          localStorage.setItem('hasSeenTour', 'true');
        }} />
      )}
    </div>
  );
};

export default App;
