
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Architecture from './components/Architecture';
import Team from './components/Team';
import AIAgents from './components/AIAgents';
import Footer from './components/Footer';
import GuidedTour from './components/GuidedTour';
import ComplianceBadge from './components/ComplianceBadge';
import ValidationConsole from './components/ValidationConsole';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';

type View = 'home' | 'privacy' | 'terms';

const App: React.FC = () => {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour && currentView === 'home') {
      setIsTourOpen(true);
    }
    // Scroll to top on view change
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderContent = () => {
    switch (currentView) {
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      default:
        return (
          <>
            <Hero onStartTour={() => setIsTourOpen(true)} />
            
            {/* Core Logic Validation Layer */}
            <section id="validation" className="py-24 bg-slate-950">
              <div className="mx-auto max-w-7xl px-6">
                <div className="text-center mb-16">
                  <h2 className="text-5xl font-bold font-industrial uppercase tracking-tight">AUTOMATED COMPLIANCE KERNEL</h2>
                  <p className="text-slate-400 mt-4 max-w-xl mx-auto font-light italic">Cross-checking generated Xactimate XML against 2024 IRC building codes in real-time.</p>
                </div>
                <ValidationConsole />
              </div>
            </section>

            <HowItWorks />
            <AIAgents />
            <Architecture />
            <Team />
          </>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar setView={setCurrentView} />
      
      <main className="flex-grow">
        <ComplianceBadge />
        {renderContent()}
      </main>

      <Footer setView={setCurrentView} />

      {isTourOpen && (
        <GuidedTour onClose={() => {
          setIsTourOpen(false);
          localStorage.setItem('hasSeenTour', 'true');
        }} />
      )}
    </div>
  );
};

export default App;
