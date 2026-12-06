import React from 'react';
import {
  X,
  Sparkles,
  AlertCircle,
  TrendingDown,
  Moon,
  Clock,
  Heart,
  Activity,
  Brain,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const ExplainableModal: React.FC = () => {
  const { isExplainableOpen, setIsExplainableOpen, welfareResult, currentUser, sleep, heart, activity, routines } = useSukoon();

  if (!isExplainableOpen) return null;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sleep': return Moon;
      case 'duty': return Clock;
      case 'heart': return Heart;
      case 'activity': return Activity;
      case 'psychometric': return Brain;
      default: return Sparkles;
    }
  };

  // Baseline comparison calculations
  const sleepDiffPercent = Math.round(((sleep.totalMinutes - currentUser.baseline.typicalSleepMinutes) / currentUser.baseline.typicalSleepMinutes) * 100);
  const hrDiffPercent = Math.round(((heart.restingHR - currentUser.baseline.typicalRestingHR) / currentUser.baseline.typicalRestingHR) * 100);
  const hrvDiffPercent = Math.round(((heart.hrvMs - currentUser.baseline.typicalHRV) / currentUser.baseline.typicalHRV) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between bg-slate-50/70 dark:bg-slate-800/40">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Explainable AI Welfare Intelligence
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  welfareResult.riskLevel === 'HIGH' || welfareResult.riskLevel === 'CRITICAL'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300'
                    : welfareResult.riskLevel === 'ELEVATED'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                }`}>
                  {welfareResult.riskLevel} ({welfareResult.welfareScore}/100)
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Mathematical factor attribution and sustained baseline deviation analysis
              </p>
            </div>
          </div>

          <button
            id="modal-close-explainable"
            onClick={() => setIsExplainableOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Personal Baseline Deviations */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Personal Baseline Comparison
              </h4>
              <span className="text-[11px] text-slate-500">Individualized vs generic thresholds</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Sleep Baseline */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Sleep Duration</span>
                  <Moon className="w-3.5 h-3.5 text-indigo-500" />
                </div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">
                  {Math.floor(sleep.totalMinutes / 60)}h {sleep.totalMinutes % 60}m
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Typical: {Math.floor(currentUser.baseline.typicalSleepMinutes / 60)}h {currentUser.baseline.typicalSleepMinutes % 60}m
                </div>
                <div className={`text-xs font-bold mt-1.5 ${sleepDiffPercent < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600'}`}>
                  {sleepDiffPercent > 0 ? `+${sleepDiffPercent}%` : `${sleepDiffPercent}%`} deviation
                </div>
              </div>

              {/* Resting HR Baseline */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Resting HR</span>
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                </div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">
                  {heart.restingHR} BPM
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Typical: {currentUser.baseline.typicalRestingHR} BPM
                </div>
                <div className={`text-xs font-bold mt-1.5 ${hrDiffPercent > 5 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600'}`}>
                  {hrDiffPercent > 0 ? `+${hrDiffPercent}%` : `${hrDiffPercent}%`} above baseline
                </div>
              </div>

              {/* HRV Baseline */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>HRV (rMSSD)</span>
                  <Activity className="w-3.5 h-3.5 text-sky-500" />
                </div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">
                  {heart.hrvMs} ms
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Typical: {currentUser.baseline.typicalHRV} ms
                </div>
                <div className={`text-xs font-bold mt-1.5 ${hrvDiffPercent < -10 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600'}`}>
                  {hrvDiffPercent}% autonomic dip
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Explainable Factor Breakdown (+/- points) */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Why is my score {welfareResult.riskLevel}? (Factor Attribution)
            </h4>

            <div className="space-y-2.5">
              {welfareResult.explainableFactors.map((factor, idx) => {
                const Icon = getCategoryIcon(factor.category);
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 flex items-start justify-between"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {factor.name}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {factor.description}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5 italic">
                          {factor.baselineComparison}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0 ml-3">
                      <span className="px-2 py-1 bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-extrabold rounded-lg">
                        +{factor.impactPoints} pts
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 3: Targeted Actionable Interventions */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Sukoon AI Recommended Interventions
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/50 dark:border-indigo-800/50 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Tonight: </span>
                  <span className="text-slate-700 dark:text-slate-300">{welfareResult.suggestedInterventions.tonight}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-sky-50/60 dark:bg-sky-950/30 border border-sky-200/50 dark:border-sky-800/50 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Hydration: </span>
                  <span className="text-slate-700 dark:text-slate-300">{welfareResult.suggestedInterventions.hydration}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-800/50 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Routine Adjustment: </span>
                  <span className="text-slate-700 dark:text-slate-300">{welfareResult.suggestedInterventions.routine}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/50 dark:border-purple-800/50 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Mental Decompression: </span>
                  <span className="text-slate-700 dark:text-slate-300">{welfareResult.suggestedInterventions.mental}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-800/50 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Counselling Access: </span>
                  <span className="text-slate-700 dark:text-slate-300">{welfareResult.suggestedInterventions.counselling}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Disclaimer Callout */}
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <p>
              <strong>Zero-Diagnosis Operational Policy:</strong> Sukoon AI provides early welfare risk screening, baseline anomaly detection, and preventive support. It does not replace clinical judgment or diagnose medical/psychiatric disorders.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-end">
          <button
            onClick={() => setIsExplainableOpen(false)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all"
          >
            Understood &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
