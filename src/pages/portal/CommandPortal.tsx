import React, { useState } from 'react';
import {
  Users,
  Shield,
  AlertTriangle,
  Moon,
  Clock,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  Download,
  Lock,
  Sparkles,
  Layers,
  Activity,
  Calendar,
  LogOut,
  RefreshCw,
  EyeOff,
  BarChart3,
  Sliders,
  Bell
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const CommandPortal: React.FC = () => {
  const { logoutToPortalHome, simulatedUnit } = useSukoon();
  const [selectedPlatoon, setSelectedPlatoon] = useState<string>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [rotationApproved, setRotationApproved] = useState(false);

  const platoons = [
    { id: 'alpha', name: 'Alpha Platoon (Frontline Patrol)', troops: 28, score: 72, risk: 'MODERATE', duty: 'High-Altitude Observation Post', sleepAvg: '5.2 hrs', highRiskCount: 3 },
    { id: 'bravo', name: 'Bravo Platoon (Quick Reaction Team)', troops: 24, score: 85, risk: 'LOW', duty: 'Base Readiness & Perimeter', sleepAvg: '6.8 hrs', highRiskCount: 0 },
    { id: 'charlie', name: 'Charlie Platoon (Armoured Recon)', troops: 26, score: 64, risk: 'ELEVATED', duty: 'Convoy Escort & Desert Recon', sleepAvg: '4.8 hrs', highRiskCount: 5 },
    { id: 'delta', name: 'Delta Platoon (Signal & Logistics)', troops: 22, score: 89, risk: 'LOW', duty: 'Communication Relay & Depot', sleepAvg: '7.1 hrs', highRiskCount: 0 }
  ];

  const filteredPlatoons = selectedPlatoon === 'all' 
    ? platoons 
    : platoons.filter(p => p.id === selectedPlatoon);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Official Unit Welfare & Operational Fatigue Summary PDF generated. K-Anonymity Verified.');
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn text-white">
      {/* Strategic Command Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>COMMAND &amp; ADMINISTRATION HQ</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-300">
              Clearance Level: O-5 / CO
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-2">
            Squad-Level Operational Welfare &amp; Readiness Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Station: Northern Border Sector • 14 Rajputana Rifles (Aggregated 100 Personnel)
          </p>
        </div>

        <div className="flex items-center space-x-2 relative z-10">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating...' : 'Export Unit PDF'}</span>
          </button>

          <button
            onClick={logoutToPortalHome}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-white/10 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Portal</span>
          </button>
        </div>
      </div>

      {/* Strict K-Anonymity Safeguard Notice */}
      <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-200 flex items-start space-x-3">
        <EyeOff className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white">Strict K-Anonymity Privacy Guarantee (Min Group Size = 10 Personnel):</strong> Individual identity, personal medical vitals, wearable readings, and private counselling notes are mathematically barred from command access. Only aggregated squad-level fatigue and duty strain indices are displayed to help commanders authorize rotation and rest.
        </div>
      </div>

      {/* Top Metric Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Overall Unit Welfare */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Unit Welfare Index</span>
            <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Activity className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-white">{simulatedUnit.averageWelfareScore}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-emerald-400 font-semibold mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+3.2% vs last duty deployment cycle</span>
          </p>
        </div>

        {/* KPI 2: High Duty Fatigue Troops */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Fatigue Flagged</span>
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-amber-400">8</span>
            <span className="text-xs text-slate-400">/ 100 Personnel</span>
          </div>
          <p className="text-[11px] text-amber-400/80 font-medium mt-2">
            Concentrated in Charlie Platoon (Recon duty)
          </p>
        </div>

        {/* KPI 3: Average Sleep Duration */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Squad Avg Sleep</span>
            <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
              <Moon className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-white">6h 12m</span>
            <span className="text-xs text-slate-400">daily</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Target benchmark: &gt;6h 00m
          </p>
        </div>

        {/* KPI 4: Rest Compliance */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Roster Rest Compliance</span>
            <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-400">92%</span>
            <span className="text-xs text-slate-400">mandated rest</span>
          </div>
          <p className="text-[11px] text-emerald-400/80 font-medium mt-2">
            Adjutant standing order enforced
          </p>
        </div>
      </div>

      {/* Platoon Comparison & Roster Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Platoon Welfare Breakdown (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-white">Platoon-by-Platoon Readiness Breakdown</h2>
              <p className="text-xs text-slate-400">Continuous monitoring of physical strain vs recuperation</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-white/5 border border-white/5 text-xs">
              {['all', 'alpha', 'bravo', 'charlie', 'delta'].map(item => (
                <button
                  key={item}
                  onClick={() => setSelectedPlatoon(item)}
                  className={`px-3 py-1 rounded-lg capitalize font-bold transition-colors ${
                    selectedPlatoon === item
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredPlatoons.map(p => (
              <div
                key={p.id}
                className="p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-white text-sm">{p.name}</h3>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        p.risk === 'LOW'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : p.risk === 'MODERATE'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-rose-500/20 text-rose-400'
                      }`}>
                        {p.risk} STRAIN
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{p.duty}</div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Troops</span>
                      <span className="font-bold text-white">{p.troops}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Avg Sleep</span>
                      <span className="font-bold text-slate-300">{p.sleepAvg}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Readiness</span>
                      <span className={`font-black text-sm ${p.score >= 80 ? 'text-emerald-400' : p.score >= 70 ? 'text-yellow-400' : 'text-rose-400'}`}>
                        {p.score}/100
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        p.score >= 80 ? 'bg-emerald-500' : p.score >= 70 ? 'bg-yellow-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${p.score}%` }}
                    />
                  </div>
                  {p.highRiskCount > 0 && (
                    <div className="text-[11px] text-rose-400/90 font-medium">
                      ⚠️ {p.highRiskCount} personnel have accumulated &gt;48h acute duty fatigue. Proactive rotation recommended.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Commander Directives & Rotation Tool (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-black text-white">AI Duty Rotation Advisory</h2>
              <p className="text-xs text-slate-400">Automated shift adjustment to mitigate operational burnout</p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 space-y-2 text-xs">
              <div className="font-bold text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Recommended Rotation Plan</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Relieve <strong>Charlie Platoon</strong> from Desert Recon at 18:00 IST today and substitute with <strong>Bravo Platoon</strong> (Readiness: 85%).
              </p>
              <div className="pt-2 text-[11px] text-slate-400">
                Expected Fatigue Recovery: +18% over 36 hours.
              </div>
            </div>

            {rotationApproved ? (
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-xs text-emerald-300 space-y-1">
                <div className="font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Rotation Order Dispatched</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Adjutant has received the directive. Roster updated in base dispatch.
                </p>
              </div>
            ) : (
              <button
                onClick={() => setRotationApproved(true)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md"
              >
                Authorize Squad Shift Rotation
              </button>
            )}

            <div className="pt-4 border-t border-white/5 space-y-2 text-xs text-slate-400">
              <div className="font-bold text-white text-xs">Standing Welfare Directives</div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                <span>Mandatory Post-Patrol Sleep (6h)</span>
                <span className="text-emerald-400 font-bold">Active</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                <span>Thermal Hydration Rations</span>
                <span className="text-emerald-400 font-bold">Issued</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button
              onClick={logoutToPortalHome}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold border border-white/10 transition-colors flex items-center justify-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit to Portal Selection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
