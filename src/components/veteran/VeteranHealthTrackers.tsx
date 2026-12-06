import React, { useState } from 'react';
import {
  Moon,
  Wind,
  Activity,
  Heart,
  Droplets,
  Plus,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Pill,
  ShieldCheck,
  RefreshCw,
  Zap,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const VeteranHealthTrackers: React.FC = () => {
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
    waterLiters,
    addWater,
    wearableConnected,
    syncWearables
  } = useSukoon();

  // Quick log state
  const [showLogModal, setShowLogModal] = useState<null | 'spo2' | 'bp' | 'sleep' | 'steps' | 'water'>(null);
  const [newSpo2, setNewSpo2] = useState('98');
  const [newSystolic, setNewSystolic] = useState('122');
  const [newDiastolic, setNewDiastolic] = useState('78');
  const [newPulse, setNewPulse] = useState('68');
  const [newSleepHours, setNewSleepHours] = useState('7.5');
  const [newSteps, setNewSteps] = useState('1500');

  // Chronic medications for veteran
  const [medications, setMedications] = useState([
    { id: 'm1', name: 'Amlodipine 5mg', timing: 'Morning with breakfast', purpose: 'Blood Pressure regulation', takenToday: true, echsRefill: 'In 18 days' },
    { id: 'm2', name: 'Atorvastatin 10mg', timing: 'Bedtime', purpose: 'Cardiovascular lipid management', takenToday: false, echsRefill: 'In 18 days' },
    { id: 'm3', name: 'Vitamin D3 & Calcium', timing: 'Afternoon with lunch', purpose: 'Joint & bone density (Service recovery)', takenToday: true, echsRefill: 'In 32 days' },
  ]);

  const handleToggleMed = (id: string) => {
    setMedications(prev => prev.map(m => m.id === id ? { ...m, takenToday: !m.takenToday } : m));
  };

  const handleSaveMetric = () => {
    if (showLogModal === 'spo2') {
      const val = parseInt(newSpo2, 10);
      if (val >= 70 && val <= 100) addSpO2Reading(val);
    } else if (showLogModal === 'bp') {
      const s = parseInt(newSystolic, 10);
      const d = parseInt(newDiastolic, 10);
      const p = parseInt(newPulse, 10);
      if (s > 0 && d > 0) addBloodPressure(s, d, p || 70);
    } else if (showLogModal === 'sleep') {
      const h = parseFloat(newSleepHours);
      if (h > 0) updateSleep({ totalHours: h, qualityScore: Math.min(95, Math.round(h * 11.5)) });
    } else if (showLogModal === 'steps') {
      const st = parseInt(newSteps, 10);
      if (st > 0) addSteps(st);
    } else if (showLogModal === 'water') {
      addWater(0.5);
    }
    setShowLogModal(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              VETERAN INTEGRATED BIOMETRICS
            </span>
            <span className="text-xs text-slate-400 font-mono">ECHS Polyclinic • IoT Health Telemetry</span>
          </div>
          <h2 className="text-2xl font-black text-white">Vital Health &amp; Wellness Trackers</h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Real-time biometric tele-monitoring for retired personnel: sleep restorative architecture, pulse oximetry (SpO2), arterial blood pressure, cardiac autonomic tone, and ECHS chronic medication refills.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={syncWearables}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all border border-white/10 flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4 text-emerald-400" />
            <span>Sync Smartwatch / Oximeter</span>
          </button>
        </div>
      </div>

      {/* Main Trackers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. SpO2 Blood Oxygen Tracker */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                <Wind className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                Continuous Pulse Ox
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Blood Oxygen Saturation (SpO2)</div>
              <div className="text-3xl font-black text-cyan-400 font-mono mt-1">
                {spo2.current}%
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Status: <strong className="text-emerald-400">Optimal Oxygenation</strong> (Above 95% threshold)
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>7-Day Average: <strong className="text-white">{spo2.average7Days}%</strong></span>
              <span>Min Dip: <strong className="text-white">{spo2.lowest}%</strong></span>
            </div>
          </div>

          <button
            onClick={() => setShowLogModal('spo2')}
            className="w-full py-2 bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log SpO2 Reading</span>
          </button>
        </div>

        {/* 2. Blood Pressure Tracker */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300">
                Arterial BP Monitor
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Blood Pressure (Systolic / Diastolic)</div>
              <div className="text-3xl font-black text-white font-mono mt-1">
                {bloodPressure.systolic} / {bloodPressure.diastolic} <span className="text-xs font-normal text-slate-400">mmHg</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Pulse: <strong className="text-rose-400 font-mono">{bloodPressure.pulse} BPM</strong> • <span className="text-emerald-400 font-medium">Normotensive</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>ECHS Category: <strong className="text-white">Normal Range</strong></span>
              <span>Last Logged: <strong className="text-white">{bloodPressure.lastLogged}</strong></span>
            </div>
          </div>

          <button
            onClick={() => setShowLogModal('bp')}
            className="w-full py-2 bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Blood Pressure</span>
          </button>
        </div>

        {/* 3. Sleep & Restorative Architecture */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
                <Moon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                Sleep Efficiency: {sleep.qualityScore}%
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Total Sleep Duration</div>
              <div className="text-3xl font-black text-indigo-400 font-mono mt-1">
                {sleep.totalHours} <span className="text-xs font-normal text-slate-400">Hours</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Deep Sleep: <strong className="text-white">{sleep.deepHours}h</strong> • REM: <strong className="text-white">{sleep.remHours}h</strong>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>Sleep Apnea Risk: <strong className="text-emerald-400">Low</strong></span>
              <span>Target: <strong className="text-white">7.5 Hours</strong></span>
            </div>
          </div>

          <button
            onClick={() => setShowLogModal('sleep')}
            className="w-full py-2 bg-indigo-500/20 hover:bg-indigo-500 text-indigo-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Sleep Hours</span>
          </button>
        </div>

        {/* 4. Heart Rate Variability (HRV) & Cardiac Tone */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                Resting: {heart.restingHeartRate} BPM
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Heart Rate Variability (HRV)</div>
              <div className="text-3xl font-black text-purple-400 font-mono mt-1">
                {heart.hrvMs} <span className="text-xs font-normal text-slate-400">ms</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Autonomic Balance: <strong className="text-emerald-400">Relaxed &amp; Recovered</strong>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>Cardiac Stress Score: <strong className="text-white">{heart.cardiacStressScore}/100</strong></span>
              <span>Trend: <strong className="text-emerald-400">Stable</strong></span>
            </div>
          </div>

          <button
            onClick={() => updateHeartMetrics(66, 48)}
            className="w-full py-2 bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Calibrate Cardiac Baseline</span>
          </button>
        </div>

        {/* 5. Physical Mobility & Step Counter */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                Mobility &amp; Walking
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Daily Steps &amp; Activity</div>
              <div className="text-3xl font-black text-amber-400 font-mono mt-1">
                {activity.stepsToday.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-400">/ 8,000 steps</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Active Time: <strong className="text-white">{activity.activeMinutes} mins</strong> • Calories: <strong className="text-white">{activity.caloriesBurned} kcal</strong>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>Distance: <strong className="text-white">{activity.distanceKm} km</strong></span>
              <span>Joint Impact: <strong className="text-emerald-400">Low &amp; Safe</strong></span>
            </div>
          </div>

          <button
            onClick={() => setShowLogModal('steps')}
            className="w-full py-2 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Walking Steps</span>
          </button>
        </div>

        {/* 6. Hydration & Fluid Intake */}
        <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                <Droplets className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300">
                Daily Hydration
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Water Consumption</div>
              <div className="text-3xl font-black text-blue-400 font-mono mt-1">
                {waterLiters.toFixed(1)} <span className="text-xs font-normal text-slate-400">/ 3.0 Liters</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Status: <strong className="text-emerald-400">Hydrated</strong> (Prevents joint stiffness &amp; BP spikes)
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 flex justify-between">
              <span>Daily Goal: <strong className="text-white">3.0 L</strong></span>
              <span>Progress: <strong className="text-blue-300">{Math.round((waterLiters / 3) * 100)}%</strong></span>
            </div>
          </div>

          <button
            onClick={() => addWater(0.5)}
            className="w-full py-2 bg-blue-500/20 hover:bg-blue-500 text-blue-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+500 ml Water Glass</span>
          </button>
        </div>
      </div>

      {/* Chronic Medication & ECHS Prescriptions Section */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">ECHS Chronic Prescription &amp; Medication Schedule</h3>
              <p className="text-xs text-slate-400">Track daily doses and home delivery refills from your parent polyclinic</p>
            </div>
          </div>

          <button
            onClick={() => alert('Order placed for next 30-day ECHS chronic medicine home delivery!')}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl text-xs transition-all flex items-center space-x-1.5 shadow"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Request ECHS Home Refill</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {medications.map(med => (
            <div
              key={med.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                med.takenToday
                  ? 'bg-emerald-500/[0.04] border-emerald-500/30'
                  : 'bg-white/[0.02] border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-white">{med.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    med.takenToday ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {med.takenToday ? 'Taken Today ✓' : 'Due Today'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{med.timing}</p>
                <p className="text-[11px] text-slate-300 mt-1 italic">{med.purpose}</p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Refill: <strong className="text-slate-300">{med.echsRefill}</strong></span>
                <button
                  type="button"
                  onClick={() => handleToggleMed(med.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    med.takenToday
                      ? 'bg-white/5 text-slate-400 hover:text-white'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow'
                  }`}
                >
                  {med.takenToday ? 'Mark Pending' : 'Mark Taken'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Input Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#141414] border border-white/15 rounded-3xl p-6 space-y-4 animate-scaleIn text-white">
            <h4 className="text-base font-extrabold text-white">
              {showLogModal === 'spo2' && 'Log SpO2 Reading'}
              {showLogModal === 'bp' && 'Log Blood Pressure'}
              {showLogModal === 'sleep' && 'Log Sleep Duration'}
              {showLogModal === 'steps' && 'Add Walking Steps'}
            </h4>

            {showLogModal === 'spo2' && (
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300">SpO2 Percentage (%)</label>
                <input
                  type="number"
                  min="70"
                  max="100"
                  value={newSpo2}
                  onChange={e => setNewSpo2(e.target.value)}
                  className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                />
              </div>
            )}

            {showLogModal === 'bp' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-slate-300">Systolic (mmHg)</label>
                    <input
                      type="number"
                      value={newSystolic}
                      onChange={e => setNewSystolic(e.target.value)}
                      className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-300">Diastolic (mmHg)</label>
                    <input
                      type="number"
                      value={newDiastolic}
                      onChange={e => setNewDiastolic(e.target.value)}
                      className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-300">Pulse (BPM)</label>
                  <input
                    type="number"
                    value={newPulse}
                    onChange={e => setNewPulse(e.target.value)}
                    className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                  />
                </div>
              </div>
            )}

            {showLogModal === 'sleep' && (
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300">Total Hours Slept</label>
                <input
                  type="number"
                  step="0.5"
                  value={newSleepHours}
                  onChange={e => setNewSleepHours(e.target.value)}
                  className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                />
              </div>
            )}

            {showLogModal === 'steps' && (
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300">Steps to Add</label>
                <input
                  type="number"
                  step="500"
                  value={newSteps}
                  onChange={e => setNewSteps(e.target.value)}
                  className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-mono text-white"
                />
              </div>
            )}

            <div className="pt-2 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowLogModal(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveMetric}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold rounded-xl shadow"
              >
                Save Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
