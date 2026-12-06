import React, { useState } from 'react';
import {
  Brain,
  Heart,
  Moon,
  Clock,
  Activity,
  Droplets,
  Shield,
  Sparkles,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Info,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { calculateSukoonAIWelfare } from '../../services/welfareEngine';
import {
  DEMO_USER_ARJUN,
  DEMO_USER_ROHAN,
  DEMO_USER_ADITI,
  DEMO_USER_KABIR,
  INITIAL_SLEEP_ARJUN,
  INITIAL_HEART_ARJUN,
  INITIAL_ACTIVITY_ARJUN,
  INITIAL_ROUTINE_ARJUN,
  INITIAL_PSYCHOMETRIC_REPORT,
} from '../../data/mockData';
import { ForceType, GenderCategory } from '../../types';

export const StressIntelligenceShowcase: React.FC = () => {
  const {
    currentUser,
    welfareResult,
    switchUser,
    setActiveTab,
    setIsChatbotOpen,
    personnelVerification,
  } = useSukoon();

  // Tab state: Allow inspecting stress across Army, Navy, Air Force, Police
  const [selectedBranch, setSelectedBranch] = useState<ForceType>(
    currentUser.force || 'army'
  );
  const [selectedGender, setSelectedGender] = useState<GenderCategory>(
    currentUser.gender || 'male'
  );
  const [expandedParam, setExpandedParam] = useState<string | null>(null);

  // Compute stress metrics dynamically for the selected branch/gender tab
  const getBranchData = (branch: ForceType, gender: GenderCategory) => {
    switch (branch) {
      case 'army':
        return {
          user: { ...DEMO_USER_ARJUN, gender },
          sleep: { ...INITIAL_SLEEP_ARJUN, totalMinutes: 312, sleepDebtMinutes: 83, deepMinutes: 48 }, // 5h 12m
          heart: { ...INITIAL_HEART_ARJUN, restingHR: 68, hrvMs: 44 }, // elevated HR, low HRV
          activity: { ...INITIAL_ACTIVITY_ARJUN, steps: 17420, activeMinutes: 110 },
          routines: INITIAL_ROUTINE_ARJUN,
          water: 2.1,
          nightDuties: 3,
          bp: { id: 'bp_1', timestamp: '10:00', systolic: 134, diastolic: 88, pulse: 68 },
          spo2: { id: 'sp_1', timestamp: '10:00', current: 97, min: 94, max: 99, avg: 97.2 },
          tag: '14 Rajputana Rifles • High Night Sentry Load',
        };
      case 'navy':
        return {
          user: { ...DEMO_USER_ROHAN, gender },
          sleep: { ...INITIAL_SLEEP_ARJUN, totalMinutes: 345, sleepDebtMinutes: 55, deepMinutes: 62 },
          heart: { ...INITIAL_HEART_ARJUN, restingHR: 63, hrvMs: 52 },
          activity: { ...INITIAL_ACTIVITY_ARJUN, steps: 11200, activeMinutes: 75 },
          routines: INITIAL_ROUTINE_ARJUN.slice(0, 3),
          water: 2.4,
          nightDuties: 2,
          bp: { id: 'bp_2', timestamp: '10:00', systolic: 126, diastolic: 82, pulse: 63 },
          spo2: { id: 'sp_2', timestamp: '10:00', current: 98, min: 96, max: 99, avg: 97.8 },
          tag: 'INS Vikrant • 4-on / 8-off Watch Rotation',
        };
      case 'air_force':
        return {
          user: { ...DEMO_USER_ADITI, gender: gender === 'male' ? 'female' : gender },
          sleep: { ...INITIAL_SLEEP_ARJUN, totalMinutes: 420, sleepDebtMinutes: 20, deepMinutes: 88 },
          heart: { ...INITIAL_HEART_ARJUN, restingHR: 56, hrvMs: 65 },
          activity: { ...INITIAL_ACTIVITY_ARJUN, steps: 9400, activeMinutes: 60 },
          routines: INITIAL_ROUTINE_ARJUN.slice(1, 4),
          water: 2.8,
          nightDuties: 1,
          bp: { id: 'bp_3', timestamp: '10:00', systolic: 118, diastolic: 76, pulse: 56 },
          spo2: { id: 'sp_3', timestamp: '10:00', current: 99, min: 97, max: 100, avg: 98.8 },
          tag: 'No. 7 Squadron • High Alert G-Suit Sortie',
        };
      case 'police':
        return {
          user: { ...DEMO_USER_KABIR, gender },
          sleep: { ...INITIAL_SLEEP_ARJUN, totalMinutes: 320, sleepDebtMinutes: 90, deepMinutes: 50 },
          heart: { ...INITIAL_HEART_ARJUN, restingHR: 66, hrvMs: 46 },
          activity: { ...INITIAL_ACTIVITY_ARJUN, steps: 15100, activeMinutes: 95 },
          routines: INITIAL_ROUTINE_ARJUN,
          water: 1.8,
          nightDuties: 2,
          bp: { id: 'bp_4', timestamp: '10:00', systolic: 132, diastolic: 86, pulse: 66 },
          spo2: { id: 'sp_4', timestamp: '10:00', current: 97, min: 95, max: 98, avg: 96.8 },
          tag: 'Special Operations • Night Patrol & Beat Duty',
        };
    }
  };

  const activeBranchData = getBranchData(selectedBranch, selectedGender);
  const activeBranchWelfare = calculateSukoonAIWelfare({
    baseline: activeBranchData.user.baseline,
    sleep: activeBranchData.sleep,
    heart: activeBranchData.heart,
    activity: activeBranchData.activity,
    routines: activeBranchData.routines,
    psychometrics: INITIAL_PSYCHOMETRIC_REPORT,
    waterLiters: activeBranchData.water,
    bloodPressure: activeBranchData.bp,
    spo2: activeBranchData.spo2,
    recentNightDutiesCount: activeBranchData.nightDuties,
  });

  const stressResult = activeBranchWelfare.stressAnalysis;
  const isViewingCurrentActiveUser =
    currentUser.force === selectedBranch && currentUser.gender === selectedGender;

  const handleApplyPersona = () => {
    switch (selectedBranch) {
      case 'army':
        switchUser('usr_arjun_singh');
        break;
      case 'navy':
        switchUser('usr_rohan_mehta');
        break;
      case 'air_force':
        switchUser('usr_aditi_sharma');
        break;
      case 'police':
        switchUser('usr_kabir_verma');
        break;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Critical':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'Elevated':
      case 'High Stress':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Mild Strain':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
    }
  };

  const paramList = [
    {
      key: 'autonomic',
      data: stressResult.parameters.autonomic,
      icon: Heart,
      colorText: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
    },
    {
      key: 'sleep',
      data: stressResult.parameters.sleep,
      icon: Moon,
      colorText: 'text-sky-400',
      bgColor: 'bg-sky-500/10',
    },
    {
      key: 'duty',
      data: stressResult.parameters.duty,
      icon: Clock,
      colorText: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
    {
      key: 'psychometric',
      data: stressResult.parameters.psychometric,
      icon: Brain,
      colorText: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
    {
      key: 'physical',
      data: stressResult.parameters.physical,
      icon: Activity,
      colorText: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      key: 'hydration',
      data: stressResult.parameters.hydration,
      icon: Droplets,
      colorText: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
    },
  ];

  return (
    <section className="rounded-[2.5rem] bg-[#121212] border border-white/10 p-6 sm:p-7 shadow-2xl relative overflow-hidden space-y-6">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Context Description */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-300">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                Multi-Parameter Stress Intelligence Engine
              </h2>
              <p className="text-xs text-white/50">
                Calculates cumulative autonomic, circadian, shift, and psychometric stress across all parameters
              </p>
            </div>
          </div>
        </div>

        {/* Quick status & Live Indicator */}
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-white/80">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Telemetry Calibrated</span>
          </span>
          {!isViewingCurrentActiveUser && (
            <button
              onClick={handleApplyPersona}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Switch Active User to this Tab</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs Selector: 4 Branches & 3 Categories in Personnel Category */}
      <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Sub-blocks: Army, Navy, Air Force, Police */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider mr-1">
              Branch Tab:
            </span>
            {[
              { id: 'army' as ForceType, label: 'Indian Army', icon: '🪖' },
              { id: 'navy' as ForceType, label: 'Indian Navy', icon: '⚓' },
              { id: 'air_force' as ForceType, label: 'Air Force', icon: '✈️' },
              { id: 'police' as ForceType, label: 'Police Force', icon: '🛡️' },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedBranch(b.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedBranch === b.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </button>
            ))}
          </div>

          {/* Demographic Category Filter: Male, Female, LGBTQ+ */}
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider mr-1">
              Category:
            </span>
            {[
              { id: 'male' as GenderCategory, label: 'Male' },
              { id: 'female' as GenderCategory, label: 'Female' },
              { id: 'lgbtq' as GenderCategory, label: 'LGBTQ+' },
            ].map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGender(g.id)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  selectedGender === g.id
                    ? 'bg-white/20 text-white font-bold border border-white/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-[11px] text-white/60 flex items-center justify-between pt-1">
          <span>
            Active Tab Profile: <strong className="text-white">{activeBranchData.user.name}</strong> • {activeBranchData.tag}
          </span>
          <span className="text-indigo-400 font-medium text-[10px]">
            Weights: Autonomic 22% • Sleep 22% • Duty 20% • Psych 18% • Physical 10% • Hydration 8%
          </span>
        </div>
      </div>

      {/* Main Stress Index Score Display & Primary Driver */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Big Stress Score Box */}
        <div className="rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">
                Composite Stress Index (CSI)
              </span>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-black uppercase border ${getStatusBadge(
                  stressResult.levelLabel
                )}`}
              >
                {stressResult.level} • {stressResult.levelLabel}
              </span>
            </div>

            <div className="flex items-baseline space-x-3 my-3">
              <span
                className={`text-5xl sm:text-6xl font-black tracking-tight ${
                  stressResult.score >= 75
                    ? 'text-rose-400'
                    : stressResult.score >= 55
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {stressResult.score}
              </span>
              <span className="text-sm font-bold text-white/40">/ 100 Multi-Domain Strain</span>
            </div>

            {/* Gauge progress bar */}
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  stressResult.score >= 75
                    ? 'bg-rose-500'
                    : stressResult.score >= 55
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${stressResult.score}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>0 (Homeostatic)</span>
              <span>50 (Operational)</span>
              <span>100 (Critical Overdrive)</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="text-[11px] font-bold text-white/60 uppercase">Primary Root Driver:</div>
            <div className="text-xs font-bold text-amber-300 mt-0.5">
              {stressResult.primaryDriver}
            </div>
          </div>
        </div>

        {/* Explainable AI Clinical Assessment Summary */}
        <div className="lg:col-span-2 rounded-2xl bg-white/5 border border-white/10 p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">
                AI Cross-Parameter Synthesis
              </span>
              <span className="text-[10px] text-white/40 font-mono">
                {stressResult.formulaDescription}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-medium">
              &ldquo;{stressResult.summary}&rdquo;
            </p>
          </div>

          {/* Quick Tactical Mitigation Protocol */}
          <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 space-y-2">
            <div className="text-[11px] font-bold text-indigo-300 uppercase flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Recommended Tactical Decompression Protocols:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {stressResult.quickMitigations.map((action, i) => (
                <div
                  key={i}
                  className="text-xs text-white/70 flex items-start space-x-1.5 p-1.5 rounded-lg bg-black/20"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of All 6 Calculated Parameters */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/50">
            Telemetry Breakdown Across All Parameters ({paramList.length} Domains)
          </h3>
          <span className="text-[10px] text-white/40">
            Click any parameter for baseline comparison and tactical guidance
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {paramList.map((param) => {
            const Icon = param.icon;
            const isExpanded = expandedParam === param.key;

            return (
              <div
                key={param.key}
                onClick={() => setExpandedParam(isExpanded ? null : param.key)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isExpanded
                    ? 'bg-white/10 border-indigo-500/50 shadow-lg'
                    : 'bg-white/5 border-white/5 hover:bg-white/[0.08] hover:border-white/10'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-2 rounded-xl ${param.bgColor} ${param.colorText}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-tight">
                        {param.data.name}
                      </div>
                      <div className="text-[10px] text-white/40">
                        Weight: {param.data.weightPercent}% of Total Score
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${getStatusBadge(
                      param.data.status
                    )}`}
                  >
                    {param.data.status}
                  </span>
                </div>

                {/* Score bar */}
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/60 font-semibold">{param.data.metricValue}</span>
                    <span className={`font-black ${param.colorText}`}>
                      {param.data.score}/100
                    </span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        param.data.score >= 70
                          ? 'bg-rose-400'
                          : param.data.score >= 45
                          ? 'bg-amber-400'
                          : 'bg-emerald-400'
                      }`}
                      style={{ width: `${param.data.score}%` }}
                    />
                  </div>
                </div>

                {/* Deviation Pill */}
                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="text-white/50 text-[10px]">Baseline Deviation:</span>
                  <span className="font-semibold text-white/90 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                    {param.data.deviation}
                  </span>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs animate-fadeIn">
                    <p className="text-white/70 leading-relaxed text-[11px]">
                      {param.data.description}
                    </p>
                    <div className="p-2 rounded-xl bg-black/30 border border-white/5 space-y-1">
                      <span className="text-[10px] font-bold text-indigo-300 uppercase block">
                        Included Biometrics:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {param.data.parametersIncluded.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 bg-white/10 text-white/70 text-[9px] rounded font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-[11px] text-emerald-300 font-medium pt-1">
                      💡 <strong>Tactical Action:</strong> {param.data.recommendation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
