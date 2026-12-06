import React from 'react';
import {
  Shield,
  Users,
  HeartHandshake,
  Award,
  Lock,
  ArrowRight,
  Activity,
  Heart,
  FileCheck,
  Calendar,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { LoginPortalType } from '../../types';
import { useSukoon } from '../../context/SukoonContext';

interface PortalHomepageProps {
  onSelectPersonnel: () => void;
  onSelectVeteran: () => void;
}

export const PortalHomepage: React.FC<PortalHomepageProps> = ({ onSelectPersonnel, onSelectVeteran }) => {
  const { setCurrentPortal, switchRole } = useSukoon();

  const handleSelectRole = (portal: LoginPortalType) => {
    if (portal === 'personnel') {
      onSelectPersonnel();
    } else if (portal === 'command') {
      switchRole('command');
      setCurrentPortal('command');
    } else if (portal === 'veteran') {
      onSelectVeteran();
    } else if (portal === 'family_buddy') {
      switchRole('family');
      setCurrentPortal('family_buddy');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-6 lg:p-8 font-sans animate-fadeIn">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header Banner */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center space-x-2.5">
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>CENTRAL DEFENCE SECURE GATEWAY</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-300">
                AI Welfare Engine v3.8
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mt-3 text-white">
              SUKOON <span className="text-emerald-400 font-light">| सुकून</span>
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <p className="text-base sm:text-lg font-bold text-emerald-400 tracking-wide font-sans">
                &ldquo;जहाँ हिम्मत को सहारा मिले&rdquo;
              </p>
              <span className="text-slate-500 font-mono text-xs hidden sm:inline">•</span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Jaha Himmat Ko Sahara Mile
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-400 mt-2.5 max-w-2xl leading-relaxed">
              AI-Based Predictive Personnel Stress &amp; Welfare Monitoring System for Uniformed Forces.
              Select your authorized access block to enter your dedicated operational interface.
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-start md:items-end space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-slate-400">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>MoD Compliant • 256-Bit Cryptographic Vault</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Strict Zero-Stigma Policy &amp; Confidentiality Guarantee</span>
            </div>
          </div>
        </header>

        {/* 4 Distinct Login Blocks in Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* BLOCK 1: PERSONNEL BLOCK (Prominent Hero Bento - 7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-emerald-500/40 transition-all relative group flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Shield className="w-8 h-8" />
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Active Serving
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-emerald-400 transition-colors">
                  Personnel Block
                </h2>
                <p className="text-sm font-semibold text-emerald-400/90 mt-0.5">
                  Army • Navy • Air Force • Police Forces
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed">
                  Dedicated personal welfare cockpit. Features 24/7 continuous wearable biometrics, AI predictive fatigue forecasting, duty-sleep compensation, nutritional balance, and 100% stigma-free counselling access.
                </p>
              </div>

              {/* Sub-Blocks Badges Preview */}
              <div className="mt-6 p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  4 Sub-Branches Supported:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <span className="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5 text-center font-bold text-slate-200">
                    🎖️ Army
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5 text-center font-bold text-slate-200">
                    ⚓ Navy
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5 text-center font-bold text-slate-200">
                    ✈️ Air Force
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5 text-center font-bold text-slate-200">
                    🛡️ Police
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 pt-1 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-400" />
                  <span>Requires Gov ID Verification &amp; Real-time 3D Face Scanner Match</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-400 font-medium">
                Identity verified via Defence Smart Card / Service ID
              </span>
              <button
                onClick={onSelectPersonnel}
                className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 group-hover:translate-x-1"
              >
                <span>Enter Personnel Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BLOCK 2: COMMAND / ADMINISTRATION BLOCK (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-indigo-500/40 transition-all relative group flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Users className="w-8 h-8" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Headquarters
                </span>
              </div>

              <div className="mt-5">
                <h2 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">
                  Command &amp; Admin Block
                </h2>
                <p className="text-sm font-semibold text-indigo-400/90 mt-0.5">
                  Unit Commanders • Adjutants • Staff Officers
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed">
                  High-level operational readiness analytics. Platoon-level fatigue heatmaps, deployment stress monitoring, and non-punitive rest advisories.
                </p>
              </div>

              <div className="mt-5 p-3.5 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 text-xs text-slate-300 space-y-1.5">
                <div className="flex items-center gap-1.5 text-indigo-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Strict K-Anonymity Safeguard (Min 10 troops)</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Zero individual biometric surveillance. Command sees aggregated squad readiness only.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Strategic Operations</span>
              <button
                onClick={() => handleSelectRole('command')}
                className="px-5 py-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs transition-all shadow-md flex items-center space-x-1.5"
              >
                <span>Launch Command HQ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* BLOCK 3: RETIRED PERSONNEL BLOCK (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-500/40 transition-all relative group flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Award className="w-8 h-8" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300">
                  Veterans Welfare
                </span>
              </div>

              <div className="mt-5">
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
                  Retired Personnel Block
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-amber-400/90 mt-0.5">
                  Veterans • Ex-Servicemen • ESM Families
                </p>
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                  Post-service transition support, SPARSH pension tracking, ECHS cashless hospital network, PTSD/combat trauma recovery, and DGR career resettlement.
                </p>
              </div>

              <div className="mt-5 p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 space-y-1">
                <div className="text-amber-400 font-bold">🎖️ Lifelong Veteran Care</div>
                <div className="text-slate-400">ECHS integration, life certificate &amp; peer network.</div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-500">Veteran Desk</span>
              <button
                onClick={() => handleSelectRole('veteran')}
                className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all shadow-md flex items-center space-x-1.5"
              >
                <span>Enter Veteran Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* BLOCK 4: FAMILY / BUDDY BLOCK (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-rose-500/40 transition-all relative group flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <HeartHandshake className="w-8 h-8" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300">
                  Kin &amp; Peer Support
                </span>
              </div>

              <div className="mt-5">
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-rose-400 transition-colors">
                  Family / Buddy Block
                </h3>
                <p className="text-xs font-semibold text-rose-400/90 mt-0.5">
                  Registered Kin • Nominated Battle Buddies
                </p>
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                  Safe non-operational wellbeing pings (&quot;🟢 Safe &amp; Resting&quot;), family care packages, buddy check-in pings, and emergency support helpline.
                </p>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-300 space-y-1">
                <div className="text-rose-400 font-bold">🛡️ Zero Operational Leak</div>
                <div className="text-slate-400">Classified mission parameters remain completely isolated.</div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-500">Kin &amp; Peer Network</span>
              <button
                onClick={() => handleSelectRole('family_buddy')}
                className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-black font-bold text-xs border border-rose-500/30 transition-all flex items-center space-x-1"
              >
                <span>Enter Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Security Badges */}
        <footer className="p-6 rounded-[2rem] bg-[#0c0c0c] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>National Uniformed Personnel Welfare Gateway • Protected by Defence Cyber Agency Standards</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <span>256-Bit TLS 1.3</span>
            <span>•</span>
            <span>Biometric Liveness Certified</span>
            <span>•</span>
            <span>ISO 27001 Certified</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
