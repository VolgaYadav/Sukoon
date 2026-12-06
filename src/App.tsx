import React, { useState } from 'react';
import { SukoonProvider, useSukoon } from './context/SukoonContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { ExplainableModal } from './components/common/ExplainableModal';
import { SosModal } from './components/common/SosModal';
import { SukoonAIChatbot } from './components/chatbot/SukoonAIChatbot';

// Portal Components
import { PortalHomepage } from './components/portal/PortalHomepage';
import { PersonnelLoginFlow } from './components/portal/PersonnelLoginFlow';
import { VeteranLoginFlow } from './components/portal/VeteranLoginFlow';
import { CommandPortal } from './pages/portal/CommandPortal';
import { VeteranPortal } from './pages/portal/VeteranPortal';
import { FamilyBuddyPortal } from './pages/portal/FamilyBuddyPortal';

// Personnel Pages
import { HomeDashboard } from './pages/home/HomeDashboard';
import { HealthTracker } from './pages/health/HealthTracker';
import { WomensHealthDashboard } from './pages/health/WomensHealthDashboard';
import { NutritionTracker } from './pages/food/NutritionTracker';
import { RoutineDutyTracker } from './pages/routine/RoutineDutyTracker';
import { PsychometricWellbeing } from './pages/wellbeing/PsychometricWellbeing';
import { CounsellingSupport } from './pages/counselling/CounsellingSupport';
import { BuddySupportSystem } from './pages/buddy/BuddySupportSystem';
import { CommanderAnalytics } from './pages/commander/CommanderAnalytics';
import { SettingsPage } from './pages/settings/SettingsPage';
import { ShieldCheck, LogOut, CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    activeTab,
    isDarkMode,
    currentPortal,
    setCurrentPortal,
    logoutToPortalHome,
    personnelVerification,
    currentUser,
    activeRole,
  } = useSukoon();

  const [isPersonnelFlowOpen, setIsPersonnelFlowOpen] = useState(false);
  const [isVeteranFlowOpen, setIsVeteranFlowOpen] = useState(false);

  // If on central portal homepage or personnel/veteran multi-step login flow
  if (currentPortal === 'home') {
    if (isPersonnelFlowOpen) {
      return (
        <PersonnelLoginFlow
          onCancel={() => setIsPersonnelFlowOpen(false)}
        />
      );
    }
    if (isVeteranFlowOpen) {
      return (
        <VeteranLoginFlow
          onCancel={() => setIsVeteranFlowOpen(false)}
        />
      );
    }
    return (
      <PortalHomepage
        onSelectPersonnel={() => setIsPersonnelFlowOpen(true)}
        onSelectVeteran={() => setIsVeteranFlowOpen(true)}
      />
    );
  }

  // If on dedicated Command / Administration Block
  if (currentPortal === 'command') {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#050505] text-white' : 'bg-[#f4f5f7] text-slate-900'} font-sans p-4 sm:p-6 lg:p-8 transition-colors duration-200`}>
        <div className="max-w-7xl mx-auto">
          <CommandPortal />
        </div>
      </div>
    );
  }

  // If on dedicated Retired Personnel (Veteran) Block
  if (currentPortal === 'veteran') {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#050505] text-white' : 'bg-[#f4f5f7] text-slate-900'} font-sans p-4 sm:p-6 lg:p-8 transition-colors duration-200`}>
        <div className="max-w-7xl mx-auto">
          <VeteranPortal />
        </div>
      </div>
    );
  }

  // If on dedicated Family / Buddy Block
  if (currentPortal === 'family_buddy') {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#050505] text-white' : 'bg-[#f4f5f7] text-slate-900'} font-sans p-4 sm:p-6 lg:p-8 transition-colors duration-200`}>
        <div className="max-w-7xl mx-auto">
          <FamilyBuddyPortal />
        </div>
      </div>
    );
  }

  // Default / Personnel Block: Keeps all current features in the personnel block!
  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
      case 'dashboard':
        return <HomeDashboard />;
      case 'health':
      case 'vitals':
        return <HealthTracker />;
      case 'womens':
        // Keep Women's health category ONLY for female users dashboard
        if (currentUser.gender === 'female' || personnelVerification?.category === 'female') {
          return <WomensHealthDashboard />;
        }
        return <HomeDashboard />;
      case 'food':
      case 'nutrition':
        return <NutritionTracker />;
      case 'routine':
      case 'duties':
        return <RoutineDutyTracker />;
      case 'wellbeing':
      case 'assessment':
        return <PsychometricWellbeing />;
      case 'counselling':
      case 'help':
        return <CounsellingSupport />;
      case 'buddy':
      case 'community':
      case 'family':
        return <BuddySupportSystem />;
      case 'veterans':
        // Keep Veteran and transition ONLY for retired personnel tab
        if (currentPortal === 'veteran' || currentUser.role === 'veteran' || personnelVerification?.status === 'veteran') {
          return (
            <div className="space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-amber-300">Retired Personnel &amp; Veterans Portal</h4>
                  <p className="text-xs text-white/70 mt-0.5">Switching to the dedicated Veteran &amp; Transition Portal for SPARSH, ECHS, and resettlement.</p>
                </div>
                <button
                  onClick={() => setCurrentPortal('veteran')}
                  className="px-3 py-1.5 bg-amber-600 text-white rounded-xl text-xs font-bold"
                >
                  Open Veteran Portal
                </button>
              </div>
              <VeteranPortal />
            </div>
          );
        }
        return <HomeDashboard />;
      case 'commander':
      case 'command':
        // Keep Command analytics ONLY for command dashboard
        if (currentPortal === 'command' || activeRole === 'command' || currentUser.role === 'commander') {
          return (
            <div className="space-y-4">
              <div className="bg-indigo-500/10 border border-indigo-500/30 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-indigo-300">Command &amp; Administration Portal</h4>
                  <p className="text-xs text-white/70 mt-0.5">Switching to the dedicated Command Analytics Portal for formation-level telemetry and k-anonymity reports.</p>
                </div>
                <button
                  onClick={() => setCurrentPortal('command')}
                  className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  Open Command Portal
                </button>
              </div>
              <CommandPortal />
            </div>
          );
        }
        return <HomeDashboard />;
      case 'settings':
      case 'privacy':
      case 'confidential':
        return <SettingsPage />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#050505] text-white' : 'bg-[#f4f5f7] text-slate-900'} font-sans transition-colors duration-200`}>
      {/* Primary Top Navbar */}
      <Navbar />

      {/* Verified Personnel Banner */}
      {personnelVerification?.verified && (
        <div className="bg-emerald-950/40 border-b border-emerald-500/30 px-4 py-2 text-xs">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2 text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="font-bold">Verified Serving Personnel:</span>
              <span className="text-white font-medium">
                {currentUser.name} ({currentUser.rank}) • {currentUser.serviceId} • {personnelVerification.branch.toUpperCase()} • Category: {personnelVerification.category.toUpperCase()}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                3D Face Match Verified
              </span>
            </div>

            <button
              onClick={logoutToPortalHome}
              className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Switch Portal</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 gap-6">
        {/* Desktop Sidebar Navigation */}
        <Sidebar />

        {/* Dynamic Main Workspace Content */}
        <main className="flex-1 min-w-0">
          {renderActivePage()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Global Modals & AI Components */}
      <ExplainableModal />
      <SosModal />
      <SukoonAIChatbot />
    </div>
  );
};

export default function App() {
  return (
    <SukoonProvider>
      <AppContent />
    </SukoonProvider>
  );
}

