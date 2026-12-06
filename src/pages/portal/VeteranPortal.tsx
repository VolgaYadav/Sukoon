import React, { useState } from 'react';
import {
  Award,
  Shield,
  Heart,
  Calendar,
  CreditCard,
  Building2,
  FileCheck,
  PhoneCall,
  Download,
  Users,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  LogOut,
  Sparkles,
  Search,
  MapPin,
  Clock,
  Briefcase,
  Bot,
  Activity,
  Gift,
  LayoutDashboard
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { VeteranPensionTracker } from '../../components/veteran/VeteranPensionTracker';
import { VeteranBenefitsPrivileges } from '../../components/veteran/VeteranBenefitsPrivileges';
import { VeteranCounselling } from '../../components/veteran/VeteranCounselling';
import { VeteranCareerResettlement } from '../../components/veteran/VeteranCareerResettlement';
import { VeteranAIChatbot } from '../../components/veteran/VeteranAIChatbot';
import { VeteranHealthTrackers } from '../../components/veteran/VeteranHealthTrackers';

export const VeteranPortal: React.FC = () => {
  const { logoutToPortalHome, currentUser, personnelVerification } = useSukoon();
  const [activeSubTab, setActiveSubTab] = useState<
    'overview' | 'pension' | 'benefits' | 'counselling' | 'career' | 'chatbot' | 'health'
  >('overview');

  const veteranName = personnelVerification?.fullName || currentUser?.name || 'Col. Ravinder Nath (Retd)';
  const veteranServiceId = personnelVerification?.serviceId || currentUser?.serviceId || 'SPARSH-2023-99182';
  const veteranRank = personnelVerification?.rank || currentUser?.rank || 'Colonel (Retd)';
  const veteranUnit = currentUser?.unit || 'Ex-16 Sikh Regiment • ECHS Card: DL-88120-VET';

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'pension', label: 'Pension Tracker', icon: CreditCard, badge: 'SPARSH' },
    { id: 'benefits', label: 'Privileges & Benefits', icon: Gift, badge: 'ECHS/CSD' },
    { id: 'counselling', label: 'Counselling & Support', icon: Heart },
    { id: 'career', label: 'Career & Resettlement', icon: Briefcase, badge: 'DGR' },
    { id: 'chatbot', label: 'AI Assistance', icon: Bot, badge: '24/7' },
    { id: 'health', label: 'Health Trackers', icon: Activity, badge: 'SpO2/BP' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-fadeIn text-white">
      {/* Top Veteran Identity Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-[2.5rem] bg-[#141414] border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>VETERANS &amp; EX-SERVICEMEN WELFARE PORTAL</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/5 text-amber-300 border border-white/10">
              PPO: {veteranServiceId}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
              Biometric Verified ✓
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            {veteranName}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {veteranRank} • {veteranUnit}
          </p>
        </div>

        <div className="flex items-center space-x-2.5 relative z-10 shrink-0">
          <button
            onClick={() => alert(`Official SPARSH PPO & Disbursal Certificate downloaded for ${veteranName}`)}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs transition-all shadow-lg shadow-amber-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Latest Pension Slip</span>
          </button>

          <button
            onClick={logoutToPortalHome}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-white/10 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Portal</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center space-x-2 shrink-0 ${
                isActive
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 ring-1 ring-amber-400'
                  : 'bg-[#141414] hover:bg-white/5 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-amber-400'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: Overview Tab */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => setActiveSubTab('pension')}
              className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-amber-400/40 cursor-pointer transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Net Monthly Pension</span>
                <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
                  <CreditCard className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-amber-400">₹94,320</div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
                <span>Status:</span>
                <span className="text-emerald-400 font-semibold">Credited (SBI DSP)</span>
              </div>
            </div>

            <div
              onClick={() => setActiveSubTab('benefits')}
              className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-emerald-400/40 cursor-pointer transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>ECHS Cashless Care</span>
                <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                  <Building2 className="w-4 h-4" />
                </span>
              </div>
              <div className="text-lg font-bold text-emerald-400">100% Cashless ✓</div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
                <span>Card ID:</span>
                <span className="text-white font-mono font-semibold">DL-88120-VET</span>
              </div>
            </div>

            <div
              onClick={() => setActiveSubTab('career')}
              className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-sky-400/40 cursor-pointer transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>DGR Career Transition</span>
                <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-4 h-4" />
                </span>
              </div>
              <div className="text-lg font-bold text-sky-400">4 High Matches</div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
                <span>Target CTC:</span>
                <span className="text-white font-semibold">₹28L - ₹45L</span>
              </div>
            </div>

            <div
              onClick={() => setActiveSubTab('health')}
              className="p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-purple-400/40 cursor-pointer transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Vitals Telemetry</span>
                <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
                  <Activity className="w-4 h-4" />
                </span>
              </div>
              <div className="text-lg font-bold text-white">SpO2 98% • BP 122/78</div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
                <span>Health Index:</span>
                <span className="text-emerald-400 font-semibold">Optimal Baseline</span>
              </div>
            </div>
          </div>

          {/* Quick Hub Grid of 6 Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Feature 1: Pension Tracker Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                    SPARSH System
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">1. Pension Tracker</h3>
                <p className="text-xs text-slate-400">
                  Itemized monthly pension slip, Dearness Relief indexation (50% DR), OROP-3 arrears status, and Digital Life Certificate (DLC) biometric renewal.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('pension')}
                className="w-full py-2 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>Open Pension Tracker</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 2: Benefits Page Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-emerald-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <Gift className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                    ECHS • CSD • Concessions
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">2. Benefits &amp; Privileges</h3>
                <p className="text-xs text-slate-400">
                  All privileges given by forces: ECHS cashless treatments, CSD AFD vehicle booking with 50% GST rebate, railway/air concessions, and PMSS child scholarships.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('benefits')}
                className="w-full py-2 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>View All Privileges</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 3: Counselling Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-rose-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400">
                    <Heart className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    Confidential
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">3. Post-Service Counselling</h3>
                <p className="text-xs text-slate-400">
                  Transition decompression, PTSD &amp; tinnitus recovery, marital harmony, and confidential talks with retired military psychiatrists and peer veterans.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('counselling')}
                className="w-full py-2 bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>Book Counselling Session</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 4: Career & Resettlement Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-sky-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                    DGR Sponsored
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">4. Career &amp; Resettlement</h3>
                <p className="text-xs text-slate-400">
                  Feasible civilian career options with match %, suggested further education degrees (IIM executive courses, PMP, CISSP), and step-by-step transition pathways.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('career')}
                className="w-full py-2 bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>Explore Resettlement</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 5: AI Chatbot Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                    Voice &amp; Text
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">5. Veteran AI Chatbot</h3>
                <p className="text-xs text-slate-400">
                  Dedicated Raksha AI Assistant for instant help on SPARSH circulars, emergency hospital authorizations, CSD AFD rules, and pension grievance guidance.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('chatbot')}
                className="w-full py-2 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>Chat with AI Assistant</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 6: Health Trackers Card */}
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-purple-400/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                    Live Telemetry
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">6. Vital Health Trackers</h3>
                <p className="text-xs text-slate-400">
                  Sleep restoration architecture, SpO2 blood oxygen, arterial blood pressure, heart rate variability (HRV), and ECHS chronic medicine refills.
                </p>
              </div>
              <button
                onClick={() => setActiveSubTab('health')}
                className="w-full py-2 bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
              >
                <span>Track Health &amp; Vitals</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 1. Pension Tracker */}
      {activeSubTab === 'pension' && <VeteranPensionTracker />}

      {/* TAB CONTENT: 2. Benefits & Privileges */}
      {activeSubTab === 'benefits' && <VeteranBenefitsPrivileges />}

      {/* TAB CONTENT: 3. Counselling */}
      {activeSubTab === 'counselling' && <VeteranCounselling />}

      {/* TAB CONTENT: 4. Career and Resettlement */}
      {activeSubTab === 'career' && <VeteranCareerResettlement />}

      {/* TAB CONTENT: 5. AI Chatbot */}
      {activeSubTab === 'chatbot' && <VeteranAIChatbot />}

      {/* TAB CONTENT: 6. Health Trackers */}
      {activeSubTab === 'health' && <VeteranHealthTrackers />}
    </div>
  );
};
