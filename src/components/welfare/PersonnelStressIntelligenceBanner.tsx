import React, { useState } from 'react';
import {
  Brain,
  Activity,
  Moon,
  Calendar,
  Zap,
  Droplets,
  ChevronRight,
  Shield,
  Sparkles,
  Info,
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { StressParameterDetail } from '../../types';

interface Props {
  currentTab?: string;
  tabLabel?: string;
}

export const PersonnelStressIntelligenceBanner: React.FC<Props> = ({ currentTab, tabLabel }) => {
  const { welfareResult, setActiveTab } = useSukoon();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedParamKey, setSelectedParamKey] = useState<string>('autonomic');

  const { stressAnalysis } = welfareResult;
  const { score, level, levelLabel, primaryDriver, parameters, formulaDescription, quickMitigations } = stressAnalysis;

  // Determine color theme based on score level
  const getBadgeTheme = (s: number) => {
    if (s >= 75) return { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', bar: 'bg-rose-500', glow: 'from-rose-500/20' };
    if (s >= 55) return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', bar: 'bg-amber-500', glow: 'from-amber-500/20' };
    if (s >= 35) return { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', bar: 'bg-blue-500', glow: 'from-blue-500/20' };
    return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', bar: 'bg-emerald-500', glow: 'from-emerald-500/20' };
  };

  const theme = getBadgeTheme(score);

  // Tab-contextualized stress parameter
  const getContextualParam = (): StressParameterDetail => {
    switch (currentTab) {
      case 'health':
      case 'vitals':
        return parameters.autonomic;
      case 'food':
      case 'nutrition':
        return parameters.hydration;
      case 'routine':
      case 'duties':
        return parameters.duty;
      case 'wellbeing':
      case 'assessment':
        return parameters.psychometric;
      case 'counselling':
        return parameters.psychometric;
      case 'womens':
        return parameters.physical;
      default:
        return parameters.autonomic;
    }
  };

  const contextualParam = getContextualParam();

  const parameterList: { key: keyof typeof parameters; icon: React.FC<{ className?: string }> }[] = [
    { key: 'autonomic', icon: Activity },
    { key: 'sleep', icon: Moon },
    { key: 'duty', icon: Calendar },
    { key: 'psychometric', icon: Brain },
    { key: 'physical', icon: Zap },
    { key: 'hydration', icon: Droplets },
  ];

  return (
    <>
      <div className={`relative overflow-hidden rounded-[1.75rem] bg-[#121212] border ${theme.border} p-4 sm:p-5 shadow-xl my-4 transition-all`}>
        {/* Subtle Ambient Accent */}
        <div className={`absolute -right-16 -top-16 w-56 h-56 bg-gradient-to-br ${theme.glow} to-transparent rounded-full blur-3xl pointer-events-none`} />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          {/* Left Column: Composite Stress Metric */}
          <div className="flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-2xl ${theme.bg} border ${theme.border} flex flex-col items-center justify-center shrink-0 shadow-inner`}>
              <span className={`text-xl font-black ${theme.text} leading-none`}>{score}</span>
              <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider mt-0.5">/ 100</span>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-indigo-400" />
                  <span>ALL-PARAMETER STRESS INDEX</span>
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide border ${theme.bg} ${theme.border} ${theme.text}`}>
                  {levelLabel}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                Primary Driver: <span className="text-white/80 font-normal">{primaryDriver}</span>
              </h3>
              {tabLabel && (
                <p className="text-xs text-white/50 mt-0.5 flex items-center gap-1.5">
                  <span className="text-indigo-300 font-semibold">{tabLabel} Contribution:</span>
                  <span>{contextualParam.name} ({contextualParam.score}/100 • {contextualParam.status})</span>
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Mini Parameter Bar + Action */}
          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <div className="hidden sm:flex items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/5">
              {parameterList.map(({ key, icon: Icon }) => {
                const param = parameters[key];
                const pTheme = getBadgeTheme(param.score);
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedParamKey(key);
                      setIsModalOpen(true);
                    }}
                    title={`${param.name}: ${param.score}/100 (${param.status})`}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all text-xs group"
                  >
                    <Icon className={`w-3.5 h-3.5 ${pTheme.text} group-hover:scale-110 transition-transform`} />
                    <span className="text-[11px] font-bold text-white/80">{param.score}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20 transition-all ml-auto sm:ml-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inspect All 6 Parameters</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Linear Multi-domain Stress Bar */}
        <div className="mt-3 pt-3 border-t border-white/5 grid grid-cols-6 gap-1.5 text-[10px]">
          {parameterList.map(({ key, icon: Icon }) => {
            const param = parameters[key];
            const pTheme = getBadgeTheme(param.score);
            return (
              <div
                key={key}
                onClick={() => {
                  setSelectedParamKey(key);
                  setIsModalOpen(true);
                }}
                className="cursor-pointer group flex flex-col space-y-1"
              >
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${pTheme.bar}`} style={{ width: `${param.score}%` }} />
                </div>
                <div className="flex items-center justify-between text-white/40 group-hover:text-white transition-colors">
                  <span className="truncate hidden md:inline">{param.name.split(' ')[0]}</span>
                  <span className="font-bold">{param.weightPercent}% wt</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full 6-Parameter Stress Inspector Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#141414] border border-white/10 rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-white relative shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-2xl ${theme.bg} border ${theme.border} flex items-center justify-center`}>
                  <Brain className={`w-6 h-6 ${theme.text}`} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                      Multi-Variate Stress Intelligence
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${theme.bg} ${theme.border} ${theme.text}`}>
                      {score}/100 • {levelLabel}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight mt-0.5">
                    How Your Stress Score is Calculated Across All Parameters
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formula & Explainability Banner */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 my-5 space-y-2">
              <div className="flex items-start space-x-2.5">
                <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Transparent Mathematical Regression Formula
                  </h4>
                  <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
                    {formulaDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* 6 Parameter Tab Navigation */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/10">
              {parameterList.map(({ key, icon: Icon }) => {
                const param = parameters[key];
                const isSelected = selectedParamKey === key;
                const pTheme = getBadgeTheme(param.score);
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedParamKey(key)}
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                        : 'bg-white/5 text-white/70 hover:text-white border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{param.name}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${pTheme.bg} ${pTheme.text}`}>
                      {param.score}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Parameter Details Card */}
            {(() => {
              const activeParam = parameters[selectedParamKey as keyof typeof parameters];
              const pTheme = getBadgeTheme(activeParam.score);
              return (
                <div className="my-6 space-y-4">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                          {activeParam.categoryTitle}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-0.5">
                          {activeParam.name}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold text-white/50">Weight: {activeParam.weightPercent}%</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase border ${pTheme.bg} ${pTheme.border} ${pTheme.text}`}>
                          {activeParam.score}/100 • {activeParam.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                        <span className="text-[10px] font-semibold text-white/40 uppercase">Measured Value</span>
                        <div className="text-sm font-bold text-white mt-1">{activeParam.metricValue}</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                        <span className="text-[10px] font-semibold text-white/40 uppercase">Personal Baseline</span>
                        <div className="text-sm font-bold text-white/70 mt-1">{activeParam.baselineValue}</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                        <span className="text-[10px] font-semibold text-white/40 uppercase">Observed Deviation</span>
                        <div className={`text-sm font-bold mt-1 ${pTheme.text}`}>{activeParam.deviation}</div>
                      </div>
                    </div>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {activeParam.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-2">
                      <span className="text-[11px] font-bold text-white/50">Parameters Incorporated:</span>
                      {activeParam.parametersIncluded.map(item => (
                        <span key={item} className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-white/5 text-slate-300 border border-white/5">
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Targeted Tactical Recommendation */}
                    <div className="mt-4 p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-start space-x-2.5">
                      <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300">
                          Targeted Tactical Mitigation
                        </span>
                        <p className="text-xs font-semibold text-white mt-0.5">
                          {activeParam.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Quick Mitigations Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                Immediate Tactical Decompression Actions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quickMitigations.map((action, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-white/80">{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-white/40">
                Sukoon AI Welfare Engine • Zero Command Stigma Protected
              </span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 bg-white text-slate-900 hover:bg-white/90 font-bold text-xs rounded-xl transition-all"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
