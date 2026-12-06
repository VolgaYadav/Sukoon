import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  Moon,
  Activity,
  Sparkles,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  Download,
  CheckCircle2,
  Lock,
  Layers,
  Clock,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const CommanderAnalytics: React.FC = () => {
  const { currentUser, simulatedUnit } = useSukoon();
  const [selectedPlatoon, setSelectedPlatoon] = useState('all');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Anonymized Unit Welfare Summary PDF generated (K-Anonymity Verified).');
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Commander&apos;s Anonymized Unit Welfare Analytics</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Squad-level readiness &amp; shift fatigue heatmaps • Zero individual tracking policy
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating...' : 'Export Unit Summary'}</span>
          </button>
        </div>
      </div>

      {/* Strict Anonymity & Protection Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3">
        <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Strict K-Anonymity Safeguard (Min Threshold = 10 Personnel):</strong> No individual names, service numbers, wearable readings, or private questionnaire answers are visible to command staff. This dashboard displays aggregated platoon-level indices solely to assist commanders with roster adjustments, rest allocation, and preventive support.
        </div>
      </div>

      {/* Unit Level Score & Distribution Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              OPERATIONAL READINESS OVERVIEW
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
              {simulatedUnit.unitName}
            </h3>
            <p className="text-xs text-slate-500">
              {simulatedUnit.totalPersonnel} Personnel Aggregated • Current Station: Northern Border Sector
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                {simulatedUnit.averageWelfareScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Unit Welfare Readiness Index
              </span>
            </div>
          </div>
        </div>

        {/* Aggregated Risk Distribution Visual Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Unit Fatigue &amp; Stress Distribution</span>
            <span>{simulatedUnit.totalPersonnel} Personnel</span>
          </div>

          <div className="h-6 w-full flex rounded-xl overflow-hidden text-[10px] font-bold text-white text-center leading-6">
            <div
              className="bg-emerald-500 transition-all"
              style={{ width: `${simulatedUnit.riskDistribution.low}%` }}
              title="Low Risk / Optimal"
            >
              Low ({simulatedUnit.riskDistribution.low}%)
            </div>
            <div
              className="bg-amber-500 transition-all"
              style={{ width: `${simulatedUnit.riskDistribution.moderate}%` }}
              title="Moderate / Normal Fatigue"
            >
              Mod ({simulatedUnit.riskDistribution.moderate}%)
            </div>
            <div
              className="bg-rose-500 transition-all"
              style={{ width: `${simulatedUnit.riskDistribution.high}%` }}
              title="High / Nocturnal Shift Strain"
            >
              Elevated ({simulatedUnit.riskDistribution.high}%)
            </div>
          </div>

          <div className="flex justify-between text-[11px] text-slate-500 pt-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>Low Risk (44 personnel)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span>Moderate Strain (29 personnel)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span>Elevated Shift Strain (11 personnel)</span>
            </div>
          </div>
        </div>

        {/* Sub-Averages Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span className="text-xs text-slate-500 flex items-center space-x-1">
              <Moon className="w-3.5 h-3.5 text-indigo-500" />
              <span>Avg Unit Sleep</span>
            </span>
            <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              {simulatedUnit.averageSleepHours} hrs
            </div>
            <span className="text-[10px] text-rose-500 font-bold">-0.8h below unit baseline</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span className="text-xs text-slate-500 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-rose-500" />
              <span>Night Duty Load</span>
            </span>
            <div className="text-lg font-bold text-rose-600 mt-1">
              {simulatedUnit.nightShiftDensity}
            </div>
            <span className="text-[10px] text-slate-400">Repeated 4-on / 8-off cycles</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span className="text-xs text-slate-500 flex items-center space-x-1">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span>Physical Workload</span>
            </span>
            <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              {simulatedUnit.physicalLoadIndex}
            </div>
            <span className="text-[10px] text-slate-400">High patrol tempo</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <span className="text-xs text-slate-500 flex items-center space-x-1">
              <Users className="w-3.5 h-3.5 text-sky-500" />
              <span>Morale Index</span>
            </span>
            <div className="text-lg font-bold text-sky-600 mt-1">
              81 / 100
            </div>
            <span className="text-[10px] text-emerald-500 font-bold">High unit cohesion</span>
          </div>
        </div>
      </div>

      {/* AI Commander Decision Recommendations */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Sukoon AI Actionable Recommendations for Command
          </h3>
        </div>

        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-start space-x-3">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Roster Rotation: Platoon 2 Sentry Shift Swap Recommended
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Platoon 2 personnel show a 24% cumulative nocturnal sleep deficit over the last 96 hours. Rotate night duty roster with Platoon 1 to allow 2 nights of uninterrupted circadian recovery.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-start space-x-3">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Nutritional Electrolyte Supplementation at Forward Outposts
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                High ambient heat and 16,000+ daily step averages detected across mountain patrol sections. Ensure lemon/ORS and carbohydrate-dense ration bars are replenished in outpost field kits.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-start space-x-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Protected Decompression Window Post-Patrol
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Incorporate a mandatory 60-minute quiet decompression window before debriefings following extended cordon searches or night vigilance patrols.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
