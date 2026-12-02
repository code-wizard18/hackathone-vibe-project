import React, { useState } from 'react';
import { DisasterProvider, useDisaster } from './context/DisasterContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/ToastContainer';
import OverviewDashboard from './components/views/OverviewDashboard';
import AICopilotDrawer from './AICopilotDrawer';
import DepletionPredictor from './components/views/DepletionPredictor';
import CampBarter from './components/views/CampBarter';
import PriorityTokenSystem from './components/views/PriorityTokenSystem';
import CitizenQuickHelp from './components/views/CitizenQuickHelp';
import CampLayoutPlanner from './components/views/CampLayoutPlanner';
import SilentCampDetector from './components/views/SilentCampDetector';
import VolunteerMatching from './components/views/VolunteerMatching';
import SafeRouteNavigator from './components/views/SafeRouteNavigator';

function DashboardContent() {
  const { activeTab } = useDisaster();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [citizenMode, setCitizenMode] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F0E8] flex flex-col font-sans selection:bg-[#D99055] selection:text-[#0B0A09]">
      <Navbar
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        mobileMenuOpen={mobileMenuOpen}
      />

      <div className="flex-1 flex w-full">
        {!citizenMode && (
          <Sidebar
            mobileMenuOpen={mobileMenuOpen}
            onCloseMobileMenu={() => setMobileMenuOpen(false)}
          />
        )}

        <main className={`flex-1 ${citizenMode ? '' : 'lg:pl-72'} p-4 lg:p-7 max-w-[1720px] mx-auto w-full transition-all`}>
          {/* Quick Mode Switch Bar */}
          <div className="mb-5 p-3 rounded-xl bg-[#14110F] border border-[#393027] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-[#35C98A] animate-pulse" />
              <span className="font-bold text-[#F5F0E8]">
                {citizenMode ? 'CITIZEN SOS MOBILE VIEW' : 'DISPLACE-OS COMMAND CENTER'}
              </span>
            </div>

            <button
              onClick={() => setCitizenMode(!citizenMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                citizenMode
                  ? 'bg-[#D99055] border-[#D99055] text-[#0B0A09]'
                  : 'bg-[#221C18] border-[#393027] text-[#F5F0E8] hover:border-[#D99055]'
              }`}
            >
              {citizenMode ? '← Back to Commander View' : '📱 Citizen SOS Mode'}
            </button>
          </div>

          {citizenMode ? (
            <CitizenQuickHelp />
          ) : (
            <>
              {activeTab === 'overview' && <OverviewDashboard />}
              {activeTab === 'depletion' && <DepletionPredictor />}
              {activeTab === 'barter' && <CampBarter />}
              {activeTab === 'tokens' && <PriorityTokenSystem />}
              {activeTab === 'citizen' && <CitizenQuickHelp />}
              {activeTab === 'planner' && <CampLayoutPlanner />}
              {activeTab === 'silent' && <SilentCampDetector />}
              {activeTab === 'volunteers' && <VolunteerMatching />}
              {activeTab === 'routes' && <SafeRouteNavigator />}
            </>
          )}

          <footer className="mt-12 pt-6 border-t border-[#393027] text-xs font-mono text-[#A89F91] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[#F5F0E8]">DisplaceOS</span>
              <span>— AI Disaster Relief Intelligence</span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span>Emergency Phase 2 Protocol</span>
              <span className="text-[#35C98A]">● Mission Ready</span>
            </div>
          </footer>
        </main>
      </div>
<AICopilotDrawer />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <DisasterProvider>
      <DashboardContent />
    </DisasterProvider>
  );
}

