import React, { useState } from 'react';
import {
  ShieldCheck,
  Moon,
  Sun,
  User,
  Watch,
  Trash2,
  Download,
  Lock,
  RefreshCw,
  CheckCircle2,
  Sliders,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const SettingsPage: React.FC = () => {
  const {
    currentUser,
    switchUserForce,
    isDarkMode,
    setIsDarkMode,
    syncWearables,
    wearableConnected,
  } = useSukoon();

  const [typicalSleep, setTypicalSleep] = useState(
    (currentUser.baseline.typicalSleepMinutes / 60).toFixed(1)
  );
  const [typicalHR, setTypicalHR] = useState(String(currentUser.baseline.typicalRestingHR));
  const [typicalHRV, setTypicalHRV] = useState(String(currentUser.baseline.typicalHRV));
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveBaselines = (e: React.FormEvent) => {
    e.preventDefault();
    currentUser.baseline.typicalSleepMinutes = Math.round(Number(typicalSleep) * 60);
    currentUser.baseline.typicalRestingHR = Number(typicalHR);
    currentUser.baseline.typicalHRV = Number(typicalHRV);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleExportData = () => {
    const data = {
      exportTimestamp: new Date().toISOString(),
      personnel: currentUser,
      disclaimer: 'Sukoon AI Personnel Welfare Record - Confidential',
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sukoon_welfare_${currentUser.serviceId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Privacy & Settings */}
      <PersonnelStressIntelligenceBanner currentTab="settings" tabLabel="Privacy, Encryption & Auditing" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Settings &amp; Confidentiality Controls</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Personal baselines • Encryption safeguards • Stigma-free configuration
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center space-x-1.5 text-xs font-bold"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>

      {/* Force Persona / Scenario Switcher Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            SIH SCENARIOS &amp; FORCES
          </span>
          <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
            Switch Demonstration Personnel Profile
          </h3>
          <p className="text-xs text-slate-500">
            Instantly evaluate the predictive engine across Army, Navy, Air Force, and Police duty rotations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              force: 'army',
              name: 'Capt. Arjun Singh',
              role: 'Army Border Infantry',
              risk: '82 HIGH RISK',
              riskColor: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300',
              desc: '3 night duties, 26% sleep deficit, 17k steps',
            },
            {
              force: 'navy',
              name: 'Sub-Lt Sneha Sharma',
              role: 'Navy Watchkeeping Officer',
              risk: '58 MODERATE RISK',
              riskColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
              desc: '4-on / 8-off sea watch schedule',
            },
            {
              force: 'air_force',
              name: 'Sqn Ldr Kabir Sen',
              role: 'Air Force Technical Wing',
              risk: '42 OPTIMAL READINESS',
              riskColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
              desc: 'Balanced recovery and rested sleep profile',
            },
            {
              force: 'police',
              name: 'Insp. Vikram Rathore',
              role: 'Police Special Task Force',
              risk: '76 ELEVATED RISK',
              riskColor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
              desc: 'Repeated double night beats and public order duty',
            },
          ].map(p => (
            <button
              key={p.force}
              onClick={() => switchUserForce(p.force as any)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                currentUser.force === p.force
                  ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-black text-slate-900 dark:text-white">{p.name}</span>
                  {currentUser.force === p.force && (
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  )}
                </div>
                <div className="text-[11px] text-slate-500">{p.role}</div>
                <div className="text-[10px] text-slate-400 mt-1 leading-snug">{p.desc}</div>
              </div>
              <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full inline-block ${p.riskColor}`}>
                {p.risk}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Personal Baseline Calibration Form */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            PHYSIOLOGICAL BASELINES
          </span>
          <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
            Calibrate Personal Reference Baselines
          </h3>
          <p className="text-xs text-slate-500">
            SUKOON detects anomalies strictly relative to your personal resting metrics, never a generic population average.
          </p>
        </div>

        <form onSubmit={handleSaveBaselines} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 dark:text-slate-300">
              Typical Sleep Duration (Hours)
            </label>
            <input
              type="number"
              step="0.1"
              value={typicalSleep}
              onChange={e => setTypicalSleep(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <span className="text-[10px] text-slate-400">Current baseline: 6.6 hours</span>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 dark:text-slate-300">
              Typical Resting HR (BPM)
            </label>
            <input
              type="number"
              value={typicalHR}
              onChange={e => setTypicalHR(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <span className="text-[10px] text-slate-400">Current baseline: 58 BPM</span>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 dark:text-slate-300">
              Typical HRV (ms)
            </label>
            <input
              type="number"
              value={typicalHRV}
              onChange={e => setTypicalHRV(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
            <span className="text-[10px] text-slate-400">Current baseline: 61 ms</span>
          </div>

          <div className="sm:col-span-3 flex items-center justify-between pt-2">
            {savedSuccess ? (
              <span className="text-emerald-600 font-bold flex items-center space-x-1 text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Personal baselines calibrated successfully!</span>
              </span>
            ) : <span />}

            <button
              type="submit"
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl font-bold"
            >
              Update Baselines
            </button>
          </div>
        </form>
      </div>

      {/* Confidentiality & Governance Protocols */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            DATA GOVERNANCE &amp; ZERO-DIAGNOSIS POLICY
          </span>
          <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
            Security &amp; Stigma Protection Guarantees
          </h3>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex items-start space-x-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                Zero-Diagnosis Operational Policy
              </div>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                Sukoon AI calculates early welfare and fatigue vulnerability indicators. It is strictly prohibited from generating psychiatric diagnostic labels (e.g. clinical depression or PTSD). All flags are framed as non-stigmatizing recovery opportunities.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex items-start space-x-3">
            <Lock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                End-to-End Encryption &amp; Command Isolation
              </div>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                Individual wearable feeds and questionnaire responses reside in an encrypted partition. Unit commanders only receive squad-level statistical distributions with a mandatory minimum anonymity threshold (k ≥ 10).
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-2">
          <button
            onClick={handleExportData}
            className="flex items-center space-x-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Personal Welfare Dossier (JSON)</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Reset demo cache to default state?')) {
                window.location.reload();
              }
            }}
            className="flex items-center space-x-1.5 px-4 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl text-xs font-bold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Demo Cache</span>
          </button>
        </div>
      </div>
    </div>
  );
};
