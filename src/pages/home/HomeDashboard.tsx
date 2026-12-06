import React from 'react';
import {
  Sparkles,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  Moon,
  Heart,
  Activity,
  Brain,
  Zap,
  Clock,
  Utensils,
  Plus,
  AlertTriangle,
  Calendar,
  MessageSquare,
  ChevronRight,
  Shield,
  CheckCircle2,
  Flame,
  Radio,
  Thermometer,
  Droplets,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { StressIntelligenceShowcase } from '../../components/home/StressIntelligenceShowcase';

export const HomeDashboard: React.FC = () => {
  const {
    currentUser,
    welfareResult,
    sleep,
    heart,
    activity,
    routines,
    setIsExplainableOpen,
    setActiveTab,
    setIsChatbotOpen,
    setIsSosOpen,
    addNightDutyQuick,
    syncWearables,
    wearableConnected,
    personnelVerification,
  } = useSukoon();

  const isFemale = currentUser.gender === 'female' || personnelVerification?.category === 'female';

  // Baseline comparisons
  const sleepDiffMins = sleep.totalMinutes - currentUser.baseline.typicalSleepMinutes;
  const sleepDiffPercent = Math.round((sleepDiffMins / currentUser.baseline.typicalSleepMinutes) * 100);
  const hrDiffBpm = heart.restingHR - currentUser.baseline.typicalRestingHR;
  const hrDiffPercent = Math.round((hrDiffBpm / currentUser.baseline.typicalRestingHR) * 100);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'CRITICAL':
      case 'HIGH':
        return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800';
      case 'ELEVATED':
        return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800';
      case 'MODERATE':
        return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800';
      default:
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800';
    }
  };

  const getForceMessage = () => {
    switch (currentUser.force) {
      case 'army':
        return 'Northern Forward Sector Active • Sentry & Field Patrol Rotation in Progress';
      case 'navy':
        return 'Western Fleet Watchkeeping Cycle Active • Sea State 2 • Watch Schedule 4-on / 8-off';
      case 'air_force':
        return 'Flight Line Operational Alertness Active • High Vigilance Technical Checks';
      case 'police':
        return 'Zonal Special Patrol Duty Active • Night Beat & Public Order Rotation';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Bento Grid Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {currentUser.name.split(' ')[1] || currentUser.name}
            </h1>
            <span className="text-xl">🇮🇳</span>
          </div>
          <p className="text-xs font-semibold text-emerald-400/90 tracking-wide mt-0.5">
            &ldquo;जहाँ हिम्मत को सहारा मिले&rdquo; • Jaha Himmat Ko Sahara Mile
          </p>
          <p className="text-white/40 text-xs sm:text-sm mt-1">
            {getForceMessage()}
          </p>
        </div>

        {/* Status Pill Badge */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-fit">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
            Predictive Screening Active
          </span>
        </div>
      </header>

      {/* Showcase of Multi-Parameter Stress Intelligence across all Personnel tabs */}
      <StressIntelligenceShowcase />

      {/* Main 4-Column Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Bento Cell 1 (Col span 2, Row span 1): Hero Welfare Status */}
        <div className="lg:col-span-2 rounded-[2rem] bg-[#141414] border border-white/5 p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl group">
          {/* Subtle Ambient Glow */}
          <div className="absolute -right-16 -top-16 w-56 h-56 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-600/20 transition-all duration-700" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                SUKOON AI WELFARE SCREENING
              </span>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-extrabold uppercase tracking-wider border ${
                  welfareResult.riskLevel === 'HIGH' || welfareResult.riskLevel === 'CRITICAL'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : welfareResult.riskLevel === 'ELEVATED'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {welfareResult.riskLevel} RISK
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 my-2">
              <div>
                <div className="flex items-baseline space-x-2">
                  <span
                    className={`text-5xl font-black tracking-tight ${
                      welfareResult.riskLevel === 'HIGH' || welfareResult.riskLevel === 'CRITICAL'
                        ? 'text-rose-400'
                        : welfareResult.riskLevel === 'ELEVATED'
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {welfareResult.welfareScore}
                  </span>
                  <span className="text-sm font-bold text-white/40">/ 100</span>
                </div>
                <p className="text-xs text-white/60 mt-1">
                  Burnout Trend:{' '}
                  <span className="font-semibold capitalize text-indigo-300">
                    {welfareResult.burnoutTrend}
                  </span>
                </p>
              </div>

              {/* Quick SIH Demo Simulation Trigger */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={addNightDutyQuick}
                  className="px-3.5 py-2 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 hover:text-white rounded-full text-xs font-bold transition-all"
                  title="Simulate adding another consecutive night shift to stress test early warning"
                >
                  + Add Night Shift
                </button>
                <button
                  onClick={() => setActiveTab('wellbeing')}
                  className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white rounded-full text-xs font-bold transition-all"
                >
                  Take Test
                </button>
              </div>
            </div>
          </div>

          {/* AI Insight Bar with Explainability Trigger */}
          <div className="mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 bg-white/5 p-3.5 rounded-2xl">
            <div className="flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-white/80 leading-snug line-clamp-2">
                &ldquo;{welfareResult.summaryInsight}&rdquo;
              </p>
            </div>
            <button
              id="btn-why-is-my-score"
              onClick={() => setIsExplainableOpen(true)}
              className="shrink-0 flex items-center space-x-1.5 px-3.5 py-1.5 bg-white text-slate-900 hover:bg-white/90 font-bold text-xs rounded-full shadow-md transition-all"
            >
              <span>Why this score?</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bento Cell 2 (Col span 1, Row span 1): Comprehensive Stress Risk */}
        <div className="rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
              Composite Stress
            </span>
            <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Brain className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <div className="text-4xl font-black text-white">{welfareResult.stressAnalysis.score}</div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-white/5 text-indigo-300 border border-white/5">
                {welfareResult.stressAnalysis.levelLabel.split(' ')[0]}
              </span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  welfareResult.stressAnalysis.score >= 75
                    ? 'bg-rose-400'
                    : welfareResult.stressAnalysis.score >= 50
                    ? 'bg-amber-400'
                    : 'bg-indigo-400'
                }`}
                style={{ width: `${welfareResult.stressAnalysis.score}%` }}
              />
            </div>
            <div className="mt-2 text-[10px] text-white/50 line-clamp-1">
              Top: <span className="text-white/80 font-medium">{welfareResult.stressAnalysis.primaryDriver}</span>
            </div>
          </div>
        </div>

        {/* Bento Cell 3 (Col span 1, Row span 1): Recovery Score */}
        <div className="rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
              Recovery
            </span>
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Heart className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-black text-white">{welfareResult.recoveryScore}%</div>
            <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${welfareResult.recoveryScore}%` }}
              />
            </div>
            <span className="text-[10px] text-white/40 mt-2 block font-medium">
              Physiological Reset
            </span>
          </div>
        </div>

        {/* Bento Cell 4 (Col span 2, Row span 1): Sub-Scores & Load Metrics */}
        <div className="lg:col-span-2 rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
              Physiological Sub-Scores
            </span>
            <span className="text-[10px] font-semibold text-white/40">
              Wearable &amp; Daily Inputs
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Fatigue Risk */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Fatigue</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-white">{welfareResult.fatigueRisk}</div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-amber-400 h-full rounded-full"
                  style={{ width: `${welfareResult.fatigueRisk}%` }}
                />
              </div>
            </div>

            {/* Sleep Quality */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Sleep</span>
                <Moon className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <div className="text-xl font-bold text-white">{sleep.score}</div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-sky-400 h-full rounded-full"
                  style={{ width: `${sleep.score}%` }}
                />
              </div>
            </div>

            {/* Wellbeing */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Wellbeing</span>
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-xl font-bold text-white">
                {100 - welfareResult.mentalWellbeingRisk}
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-purple-400 h-full rounded-full"
                  style={{ width: `${100 - welfareResult.mentalWellbeingRisk}%` }}
                />
              </div>
            </div>

            {/* Activity Load */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Activity</span>
                <Activity className="w-3.5 h-3.5 text-rose-400" />
              </div>
              <div className="text-xl font-bold text-white">{welfareResult.activityScore}</div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-rose-400 h-full rounded-full"
                  style={{ width: `${welfareResult.activityScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bento Cell 5 (Col span 1, Row span 2): Today's Operational Routine */}
        <div className="lg:col-span-1 lg:row-span-2 rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Operational Routine
              </span>
              <button
                onClick={() => setActiveTab('routine')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Schedule →
              </button>
            </div>

            <div className="space-y-2.5">
              {routines.slice(0, 4).map(item => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between"
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-[11px] font-mono text-white/40">{item.startTime}</div>
                    <div className="text-xs font-bold text-white truncate">{item.title}</div>
                    <span className="text-[9px] text-white/30 uppercase font-semibold">
                      {item.category.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="shrink-0 flex items-center">
                    {item.isNightShift && (
                      <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        NIGHT
                      </span>
                    )}
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-1.5" />
                    ) : (
                      <span className="text-[10px] text-white/30 ml-1.5 font-medium">Pending</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/50">
            <span>Next Shift: 22:00 Night Watch</span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          </div>
        </div>

        {/* Bento Cell 6 (Col span 1, Row span 2): Sustained Baseline Deviations */}
        <div className="lg:col-span-1 lg:row-span-2 rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Baseline Deviations
              </span>
              <span className="text-[10px] font-semibold text-white/40">4-Day Window</span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white">Sleep Deficit</span>
                  <span className="font-bold text-rose-400">{sleepDiffPercent}%</span>
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-relaxed">
                  5h 12m recorded vs 6h 35m baseline. Sustained deficit over 3 duty cycles.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white">Resting HR Surge</span>
                  <span className="font-bold text-amber-400">+{hrDiffPercent}%</span>
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-relaxed">
                  68 BPM vs 58 BPM baseline. Suggests autonomic nervous strain.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white">Physical Strain</span>
                  <span className="font-bold text-indigo-400">+58%</span>
                </div>
                <p className="text-[10px] text-white/40 mt-1 leading-relaxed">
                  17,420 steps logged today across sentry patrol and tactical drills.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-indigo-300">
            <span>Continuous Anomaly Detection</span>
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
          </div>
        </div>

        {/* Bento Cell 7 (Col span 2, Row span 1): Bento Quick Actions Row */}
        <div className={`rounded-[2rem] bg-[#141414] border border-white/5 p-6 flex flex-col justify-between shadow-2xl ${isFemale ? 'lg:col-span-2' : 'lg:col-span-2'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
              Welfare Actions
            </span>
            <span className="text-[10px] text-white/40">One-Tap Logging</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {isFemale && (
              <button
                onClick={() => setActiveTab('womens')}
                className="p-3 rounded-2xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 transition-all flex flex-col items-center text-center group"
              >
                <Heart className="w-4 h-4 text-pink-400 mb-1.5 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-pink-300">Women's Health</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('food')}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Utensils className="w-4 h-4 text-amber-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Log Meal</span>
            </button>

            <button
              onClick={() => setActiveTab('health')}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-rose-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Activity className="w-4 h-4 text-rose-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Log Vitals</span>
            </button>

            <button
              onClick={() => setActiveTab('wellbeing')}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-purple-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Brain className="w-4 h-4 text-purple-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Check-In</span>
            </button>

            <button
              onClick={() => setActiveTab('counselling')}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Heart className="w-4 h-4 text-indigo-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Counsellor</span>
            </button>

            <button
              onClick={() => setActiveTab('routine')}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-sky-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Calendar className="w-4 h-4 text-sky-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Routine</span>
            </button>

            <button
              onClick={() => setIsChatbotOpen(true)}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Sparkles className="w-4 h-4 text-indigo-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">Sukoon AI</span>
            </button>

            <button
              onClick={() => syncWearables()}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-emerald-500/40 transition-all flex flex-col items-center text-center group"
            >
              <Clock className="w-4 h-4 text-emerald-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-white">
                {wearableConnected ? 'Watch Linked' : 'Sync Watch'}
              </span>
            </button>

            <button
              onClick={() => setIsSosOpen(true)}
              className="p-3 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 transition-all flex flex-col items-center text-center group"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400 mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-rose-300">Get Help</span>
            </button>
          </div>
        </div>

        {/* Dedicated Female-Only Bento Card: Women's Health & Cycle Tracking */}
        {isFemale && (
          <div className="lg:col-span-2 rounded-[2rem] bg-gradient-to-br from-[#1c1418] to-[#141414] border border-pink-500/20 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-400">
                    WOMEN IN UNIFORM PHYSIOLOGY
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    CONFIDENTIAL
                  </span>
                </div>
                <button
                  onClick={() => setActiveTab('womens')}
                  className="text-xs font-bold text-pink-400 hover:text-pink-300 flex items-center space-x-1"
                >
                  <span>Open Full Suite</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 my-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-white/50 block">Current Phase</span>
                  <span className="text-sm font-black text-pink-300">Luteal (Day 21)</span>
                  <span className="text-[9px] text-white/40 block mt-0.5">High Endurance</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-white/50 block">Iron &amp; Hydration</span>
                  <span className="text-sm font-black text-emerald-400">Optimal (88%)</span>
                  <span className="text-[9px] text-white/40 block mt-0.5">Field Ready</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-white/50 block">Next Cycle Est.</span>
                  <span className="text-sm font-black text-white">7 Days</span>
                  <span className="text-[9px] text-white/40 block mt-0.5">Predictive AI</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-white/70">
              <span>Military Gynaecologist tele-consultation available</span>
              <button
                onClick={() => setActiveTab('womens')}
                className="px-3 py-1 rounded-full bg-pink-600/30 hover:bg-pink-600/50 border border-pink-500/40 text-pink-200 text-xs font-bold"
              >
                Log Cycle Symptoms
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
