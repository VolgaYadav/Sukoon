import React, { useState } from 'react';
import {
  Moon,
  Heart,
  Wind,
  Activity,
  Flame,
  CheckSquare,
  Target,
  Wallet,
  FileText,
  Plus,
  RefreshCw,
  Watch,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const HealthTracker: React.FC = () => {
  const {
    sleep,
    updateSleep,
    spo2,
    addSpO2Reading,
    bloodPressure,
    addBloodPressure,
    heart,
    updateHeartMetrics,
    activity,
    addSteps,
    syncWearables,
    wearableConnected,
    currentUser,
    habits,
    toggleHabit,
    addHabit,
    tasks,
    toggleTask,
    addTask,
    goals,
    addGoal,
    expenses,
    addExpense,
  } = useSukoon();

  const [activeSubTab, setActiveSubTab] = useState<
    'overview' | 'sleep' | 'oxygen' | 'bp' | 'heart' | 'activity' | 'habits' | 'tasks' | 'goals' | 'finance'
  >('overview');

  // Input states for modal/inline additions
  const [newBpSystolic, setNewBpSystolic] = useState('124');
  const [newBpDiastolic, setNewBpDiastolic] = useState('80');
  const [newBpPulse, setNewBpPulse] = useState('68');
  const [newSpo2Value, setNewSpo2Value] = useState('98');
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newExpenseTitle, setNewExpenseTitle] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');
  const [newExpenseCategory, setNewExpenseCategory] = useState<any>('Food');

  const sleepDiffMins = sleep.totalMinutes - currentUser.baseline.typicalSleepMinutes;
  const sleepDiffPercent = Math.round((sleepDiffMins / currentUser.baseline.typicalSleepMinutes) * 100);

  const subTabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'sleep', label: 'Sleep & Stages', icon: Moon },
    { id: 'heart', label: 'Heart & HRV', icon: Heart },
    { id: 'oxygen', label: 'SpO2 Oxygen', icon: Wind },
    { id: 'bp', label: 'Blood Pressure', icon: Zap },
    { id: 'activity', label: 'Activity & Load', icon: Activity },
    { id: 'habits', label: 'Habits & Streaks', icon: Flame },
    { id: 'tasks', label: 'Duty Tasks', icon: CheckSquare },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'finance', label: 'Private Budget', icon: Wallet },
  ];

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Top Section Header & Wearable Sync Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Personnel Health &amp; Vitals Intelligence</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Wearable telemetry correlated against personal baselines
          </p>
        </div>

        {/* Wearable Connection Architecture Badge */}
        <div className="flex items-center space-x-2">
          <button
            id="btn-sync-wearable"
            onClick={syncWearables}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs font-bold transition-all"
          >
            <Watch className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Sync Wearable (Health Connect)</span>
          </button>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>
      </div>

      {/* Personnel Stress Intelligence Showcase for Health & Vitals */}
      <PersonnelStressIntelligenceBanner currentTab="health" tabLabel="Autonomic & Cardiovascular Vitals" />

      {/* Horizontal Subtabs */}
      <div className="flex space-x-1 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200/60 dark:border-slate-800">
        {subTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Sleep Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                <span className="font-semibold">Last Night Sleep</span>
                <Moon className="w-4 h-4 text-indigo-500" />
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                {Math.floor(sleep.totalMinutes / 60)}h {sleep.totalMinutes % 60}m
              </div>
              <div className="text-xs font-bold text-rose-600 dark:text-rose-400 mt-1">
                {sleepDiffPercent}% below baseline ({Math.floor(currentUser.baseline.typicalSleepMinutes / 60)}h {currentUser.baseline.typicalSleepMinutes % 60}m)
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                Deep: {Math.floor(sleep.deepMinutes / 60)}h {sleep.deepMinutes % 60}m • REM: {Math.floor(sleep.remMinutes / 60)}h {sleep.remMinutes % 60}m
              </div>
            </div>

            {/* Resting HR Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                <span className="font-semibold">Resting Heart Rate</span>
                <Heart className="w-4 h-4 text-rose-500" />
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                {heart.restingHR} <span className="text-xs font-normal text-slate-500">BPM</span>
              </div>
              <div className="text-xs font-bold text-rose-600 dark:text-rose-400 mt-1">
                +17% above baseline ({currentUser.baseline.typicalRestingHR} BPM)
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                HRV (rMSSD): {heart.hrvMs} ms (Baseline: {currentUser.baseline.typicalHRV} ms)
              </div>
            </div>

            {/* SpO2 Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                <span className="font-semibold">Blood Oxygen (SpO2)</span>
                <Wind className="w-4 h-4 text-sky-500" />
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                {spo2.current}%
              </div>
              <div className="text-xs font-bold text-emerald-600 mt-1">
                Normal range (Avg: {spo2.avg}%)
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                Night min: {spo2.min}% • Max: {spo2.max}%
              </div>
            </div>

            {/* Activity Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                <span className="font-semibold">Activity &amp; Workload</span>
                <Activity className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                {activity.steps.toLocaleString()} <span className="text-xs font-normal text-slate-500">steps</span>
              </div>
              <div className="text-xs font-bold text-indigo-600 mt-1">
                {activity.activeMinutes} active mins • {activity.caloriesBurned} kcal
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                Training Load: {activity.trainingLoad}
              </div>
            </div>
          </div>

          {/* Quick Log Manual Vitals Form */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Quick Manual Vitals Entry
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* BP Entry */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-500">Blood Pressure (Sys/Dia)</label>
                <div className="flex space-x-1.5">
                  <input
                    type="number"
                    value={newBpSystolic}
                    onChange={e => setNewBpSystolic(e.target.value)}
                    placeholder="120"
                    className="w-16 px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  />
                  <span className="text-slate-400 self-center">/</span>
                  <input
                    type="number"
                    value={newBpDiastolic}
                    onChange={e => setNewBpDiastolic(e.target.value)}
                    placeholder="80"
                    className="w-16 px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  />
                  <button
                    onClick={() => addBloodPressure(Number(newBpSystolic), Number(newBpDiastolic), Number(newBpPulse))}
                    className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-lg text-xs font-bold"
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* SpO2 Entry */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-500">SpO2 Percentage (%)</label>
                <div className="flex space-x-1.5">
                  <input
                    type="number"
                    value={newSpo2Value}
                    onChange={e => setNewSpo2Value(e.target.value)}
                    placeholder="98"
                    className="w-20 px-2 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  />
                  <button
                    onClick={() => addSpO2Reading(Number(newSpo2Value))}
                    className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-lg text-xs font-bold"
                  >
                    Log SpO2
                  </button>
                </div>
              </div>

              {/* Quick Step Increment */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-500">Add Patrol / PT Steps</label>
                <div className="flex space-x-1.5">
                  <button
                    onClick={() => addSteps(2000)}
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold"
                  >
                    +2,000
                  </button>
                  <button
                    onClick={() => addSteps(5000)}
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold"
                  >
                    +5,000
                  </button>
                </div>
              </div>

              {/* Reset to Arjun's High Risk Demo Baseline */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-500">SIH Stress Scenario</label>
                <button
                  onClick={() => {
                    updateSleep({ totalMinutes: 312, deepMinutes: 66, remMinutes: 74, score: 61 });
                    updateHeartMetrics(68, 42);
                  }}
                  className="w-full px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold"
                >
                  Apply High Fatigue State
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SLEEP & STAGES */}
      {activeSubTab === 'sleep' && (
        <div className="space-y-6">
          {/* Sleep Architecture Breakdown Card */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                  <Moon className="w-5 h-5 text-indigo-600" />
                  <span>Sleep Architecture &amp; Stage Graph</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Last night bedtime {sleep.bedTime} → Wake time {sleep.wakeTime}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300">
                  Sleep Score: {sleep.score} / 100
                </span>
              </div>
            </div>

            {/* Visual Timeline of Sleep Stages */}
            <div className="space-y-2 my-4">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Sleep Stage Hypnogram Timeline (01:15 to 06:27):
              </div>
              <div className="h-16 w-full flex rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                {sleep.stages.map((stage, idx) => {
                  const colors = {
                    awake: 'bg-rose-400 text-white',
                    light: 'bg-sky-400 text-white',
                    deep: 'bg-indigo-600 text-white',
                    rem: 'bg-purple-500 text-white',
                  };
                  return (
                    <div
                      key={idx}
                      className={`flex-1 flex flex-col items-center justify-center text-[10px] font-bold ${colors[stage.stage]} hover:opacity-90 transition-opacity`}
                      title={`${stage.time}: ${stage.stage.toUpperCase()}`}
                    >
                      <span>{stage.stage.slice(0, 3).toUpperCase()}</span>
                      <span className="text-[9px] opacity-80">{stage.time}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-1">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-sm bg-rose-400 inline-block" />
                  <span>Awake ({sleep.awakeMinutes}m)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-sm bg-sky-400 inline-block" />
                  <span>Light Sleep ({Math.floor(sleep.lightMinutes / 60)}h {sleep.lightMinutes % 60}m)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-sm bg-indigo-600 inline-block" />
                  <span>Deep Sleep ({Math.floor(sleep.deepMinutes / 60)}h {sleep.deepMinutes % 60}m)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-sm bg-purple-500 inline-block" />
                  <span>REM Sleep ({Math.floor(sleep.remMinutes / 60)}h {sleep.remMinutes % 60}m)</span>
                </div>
              </div>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Sleep Efficiency</span>
                <div className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{sleep.efficiency}%</div>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Consistency</span>
                <div className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{sleep.consistency}%</div>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Sleep Debt</span>
                <div className="text-lg font-bold text-rose-600 mt-0.5">+{sleep.sleepDebtMinutes} mins</div>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Personal Baseline</span>
                <div className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {Math.floor(currentUser.baseline.typicalSleepMinutes / 60)}h {currentUser.baseline.typicalSleepMinutes % 60}m
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HEART & HRV */}
      {activeSubTab === 'heart' && (
        <div className="space-y-6">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1 flex items-center space-x-2">
              <Heart className="w-5 h-5 text-rose-600" />
              <span>Autonomic Nervous System &amp; HRV Trends</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Correlating resting heart rate elevation with operational duty cycles
            </p>

            {/* 24-hour HR Graph Display */}
            <div className="space-y-2 my-4">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                24-Hour Heart Rate Timeline (BPM):
              </div>
              <div className="h-28 w-full flex items-end space-x-2 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
                {heart.history24h.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group">
                    <div
                      className="w-full bg-rose-500/80 hover:bg-rose-600 rounded-t-md transition-all group-hover:scale-105"
                      style={{ height: `${Math.min(100, ((h.hr - 50) / 60) * 100)}%` }}
                    />
                    <span className="text-[8px] text-slate-400 mt-1">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Current Resting HR</span>
                <div className="text-xl font-black text-rose-600 mt-0.5">{heart.restingHR} BPM</div>
                <span className="text-[11px] text-slate-400">Baseline: {currentUser.baseline.typicalRestingHR} BPM</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Heart Rate Variability (rMSSD)</span>
                <div className="text-xl font-black text-sky-600 mt-0.5">{heart.hrvMs} ms</div>
                <span className="text-[11px] text-slate-400">Baseline: {currentUser.baseline.typicalHRV} ms (-31%)</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <span className="text-xs text-slate-500">Autonomic Recovery State</span>
                <div className="text-base font-bold text-amber-600 mt-0.5">Sympathetic Dominance</div>
                <span className="text-[11px] text-slate-400">Night duty elevation</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SPO2 & BP */}
      {(activeSubTab === 'oxygen' || activeSubTab === 'bp') && (
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            {activeSubTab === 'oxygen' ? 'Blood Oxygen (SpO2) Logging' : 'Blood Pressure History'}
          </h3>
          <p className="text-xs text-slate-500">
            {activeSubTab === 'oxygen'
              ? 'Voluntary SpO2 monitoring for high-altitude deployment & sleep recovery checks.'
              : 'Systolic and diastolic records tracked alongside physical conditioning.'}
          </p>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Latest Reading: {activeSubTab === 'oxygen' ? `${spo2.current}%` : `${bloodPressure.systolic}/${bloodPressure.diastolic} mmHg`}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Timestamp: {activeSubTab === 'oxygen' ? spo2.timestamp : bloodPressure.timestamp}
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
              Optimal
            </span>
          </div>
        </div>
      )}

      {/* TAB 5: HABITS */}
      {activeSubTab === 'habits' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Daily Wellness Habits &amp; Streaks
            </h3>
            <span className="text-xs text-slate-500">Tap circle to mark complete</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {habits.map(h => (
              <div
                key={h.id}
                onClick={() => toggleHabit(h.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  h.completedToday
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      h.completedToday
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {h.completedToday && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{h.title}</div>
                    <span className="text-[10px] text-slate-500 uppercase">{h.category}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-xs font-black text-amber-500">
                  <Flame className="w-4 h-4 fill-amber-500" />
                  <span>{h.streakDays}d</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Habit Inline */}
          <div className="flex space-x-2 pt-2">
            <input
              type="text"
              value={newHabitTitle}
              onChange={e => setNewHabitTitle(e.target.value)}
              placeholder="Add new wellness habit (e.g. Call family, Stretch)..."
              className="flex-1 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <button
              onClick={() => {
                if (newHabitTitle.trim()) {
                  addHabit(newHabitTitle.trim(), 'Health');
                  setNewHabitTitle('');
                }
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold"
            >
              Add Habit
            </button>
          </div>
        </div>
      )}

      {/* TAB 6: TASKS & DUTY CHECKLIST */}
      {activeSubTab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Operational Duty &amp; Self-Care Tasks
            </h3>
            <span className="text-xs text-slate-500">{tasks.filter(t => t.completed).length} of {tasks.length} done</span>
          </div>

          <div className="space-y-2">
            {tasks.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  t.completed
                    ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      t.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'
                    }`}
                  >
                    {t.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <span className={`text-xs font-bold ${t.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                      {t.title}
                    </span>
                    <span className="text-[10px] text-slate-400 block">{t.category} • {t.deadline}</span>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  t.priority === 'high' ? 'bg-rose-100 text-rose-700' : t.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {t.priority}
                </span>
              </div>
            ))}
          </div>

          {/* Add Task Inline */}
          <div className="flex space-x-2 pt-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              placeholder="Add new duty or self-care task..."
              className="flex-1 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <select
              value={newTaskPriority}
              onChange={e => setNewTaskPriority(e.target.value as any)}
              className="px-2 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              onClick={() => {
                if (newTaskTitle.trim()) {
                  addTask(newTaskTitle.trim(), newTaskPriority, 'Duty');
                  setNewTaskTitle('');
                }
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold"
            >
              Add Task
            </button>
          </div>
        </div>
      )}

      {/* TAB 7: PRIVATE BUDGET & EXPENSES */}
      {activeSubTab === 'finance' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-300 flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Strictly Confidential &amp; Private:</strong> Financial wellbeing details remain on-device for personal peace of mind. They are never transmitted or shared with unit command, buddies, or counsellors.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500">Monthly Allowance</span>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">₹85,000</div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500">Total Spent This Month</span>
              <div className="text-xl font-bold text-indigo-600 mt-1">
                ₹{expenses.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500">Remaining Budget</span>
              <div className="text-xl font-bold text-emerald-600 mt-1">
                ₹{(85000 - expenses.reduce((acc, curr) => acc + curr.amount, 0)).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Logged Expenses</h4>
            {expenses.map(e => (
              <div
                key={e.id}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex justify-between items-center text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{e.title}</div>
                  <span className="text-[10px] text-slate-400">{e.category} • {e.date}</span>
                </div>
                <div className="font-extrabold text-slate-900 dark:text-white">₹{e.amount.toLocaleString()}</div>
              </div>
            ))}
          </div>

          {/* Add Expense Form */}
          <div className="flex flex-wrap gap-2 pt-2">
            <input
              type="text"
              value={newExpenseTitle}
              onChange={e => setNewExpenseTitle(e.target.value)}
              placeholder="Expense title (e.g. Canteen bill)..."
              className="flex-1 min-w-[140px] px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <input
              type="number"
              value={newExpenseAmount}
              onChange={e => setNewExpenseAmount(e.target.value)}
              placeholder="Amount (₹)..."
              className="w-28 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <select
              value={newExpenseCategory}
              onChange={e => setNewExpenseCategory(e.target.value)}
              className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            >
              <option value="Food">Food / Mess</option>
              <option value="Travel">Travel</option>
              <option value="Family">Family</option>
              <option value="Medical">Medical</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
            </select>
            <button
              onClick={() => {
                if (newExpenseTitle.trim() && newExpenseAmount) {
                  addExpense({
                    title: newExpenseTitle.trim(),
                    amount: Number(newExpenseAmount),
                    category: newExpenseCategory,
                    date: new Date().toISOString().split('T')[0],
                  });
                  setNewExpenseTitle('');
                  setNewExpenseAmount('');
                }
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold"
            >
              Log Expense
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
