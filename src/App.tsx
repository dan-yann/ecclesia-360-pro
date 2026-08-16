import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/navbar/Header';
import { Sidebar } from './components/sidebar/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';
import { AuthModal } from './components/auth/AuthModal';
import { OnboardingModal } from './components/common/OnboardingModal';
import { WelcomeIntroModal, shouldShowWelcomeIntro } from './components/common/WelcomeIntroModal';

import { LandingPage } from './components/landing/LandingPage';
import { DashboardView } from './components/dashboard/DashboardView';
import { MembersView } from './components/members/MembersView';
import { ChoirsView } from './components/choirs/ChoirsView';
import { MinistriesView } from './components/ministries/MinistriesView';
import { FinancesView } from './components/finances/FinancesView';
import { EventsView } from './components/events/EventsView';
import { StreamingView } from './components/streaming/StreamingView';
import { AiAssistantView } from './components/ai/AiAssistantView';
import { BibleView } from './components/bible/BibleView';
import { DiplomasView } from './components/diplomas/DiplomasView';
import { SuperAdminView } from './components/superadmin/SuperAdminView';

const MainContent: React.FC = () => {
  const { activeView, showOnboarding, activeChurch } = useApp();
  const [showWelcomeIntro, setShowWelcomeIntro] = useState(shouldShowWelcomeIntro());

  if (activeView === 'landing') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Header />
        <LandingPage />
        <AuthModal />
        {showWelcomeIntro && (
          <WelcomeIntroModal onClose={() => setShowWelcomeIntro(false)} />
        )}
      </div>
    );
  }

  // Protection globale : toutes les vues internes (sauf superadmin) ont besoin
  // d'une église active chargée. Sans ce garde, un clic vers dashboard/members/...
  // juste après l'inscription (le temps que activeChurch se charge) fait planter
  // le composant visé avec une erreur "Cannot read properties of null", ce qui
  // casse toute la réactivité de l'app React.
  if (activeView !== 'superadmin' && !activeChurch) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-slate-400">Chargement de votre église...</p>
        </div>
        <AuthModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'members' && <MembersView />}
          {activeView === 'choirs' && <ChoirsView />}
          {activeView === 'ministries' && <MinistriesView />}
          {activeView === 'finances' && <FinancesView />}
          {activeView === 'events' && <EventsView />}
          {activeView === 'streaming' && <StreamingView />}
          {activeView === 'ai' && <AiAssistantView />}
          {activeView === 'bible' && <BibleView />}
          {activeView === 'diplomas' && <DiplomasView />}
          {activeView === 'superadmin' && <SuperAdminView />}
        </main>
      </div>

      <AuthModal />
      {showOnboarding && (activeChurch || activeView === 'superadmin') && <OnboardingModal />}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
      <ToastContainer />
    </AppProvider>
  );
}

export default App;
