import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  CheckCircle2,
  Calendar,
  HeartHandshake,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PSYCHOMETRIC_QUESTIONS } from '../../data/mockData';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const PsychometricWellbeing: React.FC = () => {
  const {
    psychometrics,
    submitPsychometricTest,
    welfareResult,
    setActiveTab,
    currentUser,
  } = useSukoon();

  const [activeView, setActiveView] = useState<'report' | 'survey'>('report');
  const [answers, setAnswers] = useState<Record<number, number>>({
    1: 3, // Mental exhaustion
    2: 3, // Tension / stress
    3: 3, // Sleep restoration unrested
    4: 3, // Insufficient recovery
    5: 1, // Isolation
    6: 2, // Family worry
    7: 2, // Energy / motivation
    8: 1, // Support
  });

  const handleSelectAnswer = (qId: number, val: number) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleCompleteSurvey = () => {
    submitPsychometricTest(answers);
    setActiveView('report');
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Psychometrics */}
      <PersonnelStressIntelligenceBanner currentTab="wellbeing" tabLabel="Psychometric Screening & Mood" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Weekly Psychometric Wellbeing Assessment</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Voluntary early risk screening • Zero psychiatric diagnosis policy
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {activeView === 'report' ? (
            <button
              onClick={() => setActiveView('survey')}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake 3-Min Check-In</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveView('report')}
              className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold"
            >
              Back to Report
            </button>
          )}
        </div>
      </div>

      {/* VIEW 1: PSYCHOMETRIC REPORT */}
      {activeView === 'report' && psychometrics && (
        <div className="space-y-6">
          {/* Main Score Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-700/60 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  SUKOON WEEKLY WELLBEING REPORT
                </span>
                <h3 className="text-xl font-black text-white mt-1">
                  Psychometric Stress &amp; Recovery Index
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Generated: {psychometrics.date} • Subject: {currentUser.name} ({currentUser.rank})
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-3xl font-black text-rose-400">
                    {psychometrics.overallScore} <span className="text-xs font-normal text-slate-300">/ 100</span>
                  </div>
                  <span className="text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                    {psychometrics.riskLevel} WELLBEING RISK
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Domains Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Stress Index</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.stress}</div>
                <span className="text-[10px] text-rose-400 font-bold">Elevated</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Exhaustion</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.exhaustion}</div>
                <span className="text-[10px] text-rose-400 font-bold">Shift Strain</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Sleep Restoration</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.sleepSatisfaction}</div>
                <span className="text-[10px] text-amber-400 font-bold">Sub-optimal</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Duty Workload</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.workload}</div>
                <span className="text-[10px] text-rose-400 font-bold">High Pace</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Isolation Risk</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.isolation}</div>
                <span className="text-[10px] text-emerald-400 font-bold">Low / Connected</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[11px] text-slate-300">Morale &amp; Morale</span>
                <div className="text-lg font-bold text-white mt-1">{psychometrics.subCategories.morale}</div>
                <span className="text-[10px] text-sky-400 font-bold">Resilient</span>
              </div>
            </div>
          </div>

          {/* Observations & Actionable Interventions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Primary Observations */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Primary Psychometric Observations</span>
              </h4>

              <div className="space-y-2">
                {psychometrics.keyObservations.map((obs, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-1.5" />
                    <span>{obs}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sukoon AI Recommendations & Booking */}
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Recommended Preventive Actions</span>
              </h4>

              <div className="space-y-2">
                {psychometrics.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Confidential counselling empaneled</span>
                <button
                  onClick={() => setActiveTab('counselling')}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold transition-all"
                >
                  Book Counsellor →
                </button>
              </div>
            </div>
          </div>

          {/* Longitudinal Trend Comparisons */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Longitudinal Wellbeing Trend
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-slate-500 text-[11px]">This Week</span>
                <div className="text-lg font-bold text-rose-600 mt-1">{psychometrics.overallScore} / 100</div>
                <span className="text-[10px] text-rose-500 font-semibold">↑ Elevated stress</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-slate-500 text-[11px]">Previous Week</span>
                <div className="text-lg font-bold text-slate-700 dark:text-slate-300 mt-1">64 / 100</div>
                <span className="text-[10px] text-slate-400 font-semibold">Moderate</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-slate-500 text-[11px]">4 Weeks Avg</span>
                <div className="text-lg font-bold text-slate-700 dark:text-slate-300 mt-1">58 / 100</div>
                <span className="text-[10px] text-slate-400 font-semibold">Normal baseline</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-slate-500 text-[11px]">12 Weeks Trend</span>
                <div className="text-lg font-bold text-emerald-600 mt-1">52 / 100</div>
                <span className="text-[10px] text-emerald-500 font-semibold">Resilient overall</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: INTERACTIVE QUESTIONNAIRE */}
      {activeView === 'survey' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              3-Minute Confidential Screening
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              Weekly Personnel Wellbeing Questions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Reflect honestly on the past 7 days of operational duty and rest cycles.
            </p>
          </div>

          <div className="space-y-5 divide-y divide-slate-100 dark:divide-slate-800">
            {PSYCHOMETRIC_QUESTIONS.map(q => (
              <div key={q.id} className="pt-4 first:pt-0 space-y-2.5">
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                  {q.id}. {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {q.options.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => handleSelectAnswer(q.id, opt.value)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                        answers[q.id] === opt.value
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end space-x-3">
            <button
              onClick={() => setActiveView('report')}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              onClick={handleCompleteSurvey}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all"
            >
              Calculate Wellbeing Score →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
