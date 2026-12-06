import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Moon,
  Sparkles,
  CheckCircle2,
  Trash2,
  AlertTriangle,
  Zap,
  Shield,
  Layers,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { RoutineTimeBlock } from '../../types';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const RoutineDutyTracker: React.FC = () => {
  const {
    routines,
    addRoutineBlock,
    toggleRoutineComplete,
    deleteRoutineBlock,
    addNightDutyQuick,
    currentUser,
    welfareResult,
  } = useSukoon();

  const [newTitle, setNewTitle] = useState('');
  const [newStartTime, setNewStartTime] = useState('14:00');
  const [newEndTime, setNewEndTime] = useState('16:00');
  const [newCategory, setNewCategory] = useState<RoutineTimeBlock['category']>('duty');
  const [isNightShift, setIsNightShift] = useState(false);

  const nightShiftsCount = routines.filter(r => r.isNightShift || r.category === 'night_duty').length;

  const handleApplyTemplate = (templateName: string) => {
    if (templateName === 'rest') {
      addRoutineBlock({ title: 'Sleep In & Recovery', startTime: '07:30', endTime: '08:30', category: 'personal', completed: false });
      addRoutineBlock({ title: 'Light Mobility & Stretching', startTime: '09:00', endTime: '10:00', category: 'pt', completed: false });
      addRoutineBlock({ title: 'Reading / Decompression', startTime: '15:00', endTime: '17:00', category: 'personal', completed: false });
    } else if (templateName === 'night_watch') {
      addRoutineBlock({ title: 'Pre-Shift Tactical Rest', startTime: '19:00', endTime: '21:30', category: 'rest', completed: false });
      addRoutineBlock({ title: 'Operational Night Watch / Sentry Duty', startTime: '23:00', endTime: '04:00', category: 'night_duty', completed: false, isNightShift: true });
      addRoutineBlock({ title: 'Post-Duty Cool Down & Hydration', startTime: '04:15', endTime: '05:00', category: 'personal', completed: false });
    } else if (templateName === 'training') {
      addRoutineBlock({ title: 'Endurance Ruck March (10km)', startTime: '05:45', endTime: '08:00', category: 'pt', completed: false });
      addRoutineBlock({ title: 'Weapon Drill & Sector Inspection', startTime: '09:30', endTime: '13:00', category: 'duty', completed: false });
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Duty & Shifts */}
      <PersonnelStressIntelligenceBanner currentTab="routine" tabLabel="Duty Shifts & Nocturnal Load" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Operational Routine &amp; Duty Timeline</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Shift-aware scheduling engine with nocturnal fatigue monitoring
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={addNightDutyQuick}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <Moon className="w-3.5 h-3.5" />
            <span>+ Log Night Duty Shift</span>
          </button>
        </div>
      </div>

      {/* Shift-Aware AI Alert Card */}
      <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 flex items-start space-x-3 shadow-md">
        <Sparkles className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
        <div className="space-y-1 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Shift-Aware Circadian Analysis
            </span>
            <span className="text-[10px] bg-rose-900/60 text-rose-300 border border-rose-700 px-2 py-0.5 rounded-full font-bold">
              {nightShiftsCount} Night Shift{nightShiftsCount !== 1 ? 's' : ''} on Roster
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            &ldquo;You have completed {nightShiftsCount} night duties during recent operational cycles and sleep duration has remained below personal baseline. The Sukoon AI Welfare Engine has computed an elevated fatigue risk ({welfareResult.fatigueRisk}/100). Prioritize protected 90-minute sleep intervals before subsequent rotations.&rdquo;
          </p>
        </div>
      </div>

      {/* Routine Templates Selector */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            {currentUser.force.toUpperCase()} Routine Templates
          </span>
          <span className="text-[11px] text-slate-500">Apply standardized operational blocks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            onClick={() => handleApplyTemplate('night_watch')}
            className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-left text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
              <Moon className="w-3.5 h-3.5 text-rose-500" />
              <span>Night Duty &amp; Sentry Cycle</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Tactical rest + 23:00-04:00 shift + recovery</div>
          </button>

          <button
            onClick={() => handleApplyTemplate('training')}
            className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-left text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Field Training / Drill Day</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Endurance ruck + drill + maintenance</div>
          </button>

          <button
            onClick={() => handleApplyTemplate('rest')}
            className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-left text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Protected Recovery / Rest Day</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Extended sleep + mobility + decompression</div>
          </button>
        </div>
      </div>

      {/* 24h Interactive Timeline */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            24-Hour Duty &amp; Life Timeline
          </h3>
          <span className="text-xs text-slate-500">{routines.length} scheduled time-blocks</span>
        </div>

        <div className="space-y-2">
          {routines.map(block => (
            <div
              key={block.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                block.isNightShift
                  ? 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-900'
                  : block.completed
                  ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-70'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleRoutineComplete(block.id)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                    block.completed
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {block.completed && <CheckCircle2 className="w-4 h-4" />}
                </button>

                <div className="w-24 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {block.startTime} - {block.endTime}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span className={block.completed ? 'line-through' : ''}>{block.title}</span>
                    {block.isNightShift && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-600 text-white">
                        NIGHT DUTY
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">
                    {block.category.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => deleteRoutineBlock(block.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                title="Delete block"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Custom Time Block Form */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Add Custom Schedule Block
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
          <input
            type="text"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="Block title (e.g. Range firing, debrief, PT)..."
            className="sm:col-span-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          />
          <input
            type="time"
            value={newStartTime}
            onChange={e => setNewStartTime(e.target.value)}
            className="px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          />
          <input
            type="time"
            value={newEndTime}
            onChange={e => setNewEndTime(e.target.value)}
            className="px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          />
          <select
            value={newCategory}
            onChange={e => setNewCategory(e.target.value as any)}
            className="px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          >
            <option value="duty">Duty</option>
            <option value="night_duty">Night Duty</option>
            <option value="pt">PT / Drill</option>
            <option value="meal">Meal</option>
            <option value="personal">Personal</option>
            <option value="rest">Recovery / Rest</option>
          </select>
          <button
            onClick={() => {
              if (newTitle.trim()) {
                addRoutineBlock({
                  title: newTitle.trim(),
                  startTime: newStartTime,
                  endTime: newEndTime,
                  category: newCategory,
                  completed: false,
                  isNightShift: newCategory === 'night_duty',
                });
                setNewTitle('');
              }
            }}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl font-bold"
          >
            + Add Block
          </button>
        </div>
      </div>
    </div>
  );
};
