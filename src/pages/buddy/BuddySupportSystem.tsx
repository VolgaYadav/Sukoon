import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Send,
  Coffee,
  CheckCircle2,
  AlertTriangle,
  PhoneCall,
  HeartHandshake,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const BuddySupportSystem: React.FC = () => {
  const { currentUser, triggerBuddyCheckIn } = useSukoon();
  const [lastMessageSent, setLastMessageSent] = useState<string | null>(null);
  const [customText, setCustomText] = useState('');
  const [shareStatus, setShareStatus] = useState(true);

  const buddy = currentUser.buddy;

  const handleSendCheckIn = (msg: string) => {
    setLastMessageSent(msg);
    triggerBuddyCheckIn();
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Peer Support */}
      <PersonnelStressIntelligenceBanner currentTab="buddy" tabLabel="Comradeship & Peer Support" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Peer Support &amp; Armed Forces Buddy System</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Mutual comradeship • Informal check-ins • Zero clinical disclosure
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 flex items-center space-x-1">
            <Users className="w-3.5 h-3.5" />
            <span>Buddy Pair: Active</span>
          </span>
        </div>
      </div>

      {/* Military Buddy Card */}
      {buddy && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                {buddy.name.split(' ')[1]?.[0] || buddy.name[0]}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{buddy.name}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {buddy.rank}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Assigned Operational Buddy • {currentUser.force.toUpperCase()} Unit
                </p>
                <div className="text-[11px] text-slate-400 mt-1">
                  Last mutual check-in: {buddy.lastCheckIn}
                </div>
              </div>
            </div>

            {/* High-level Opt-in Status Badge */}
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 block mb-1">Buddy Status</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                {buddy.status}
              </span>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-[11px] text-slate-500 dark:text-slate-400 flex items-center space-x-2">
            <Lock className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>
              <strong>Privacy Safeguard:</strong> Buddies only see voluntary high-level statuses (e.g., &ldquo;Ready&rdquo; or &ldquo;Tired&rdquo;). Your private heart rate, sleep data, and psychometric answers are <strong>never</strong> exposed.
            </span>
          </div>

          {/* Quick Check-in Actions */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Send Quick Check-in to {buddy.name.split(' ')[1] || buddy.name}
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <button
                onClick={() => handleSendCheckIn("I'm doing well, let's catch up later.")}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition-all text-left text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white">Doing Well 👍</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Standard readiness check</div>
              </button>

              <button
                onClick={() => handleSendCheckIn("Let's grab a tea / chai at the canteen.")}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 transition-all text-left text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <Coffee className="w-3.5 h-3.5 text-amber-500" />
                  <span>Grab Chai ☕</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Meet at the canteen</div>
              </button>

              <button
                onClick={() => handleSendCheckIn("Feeling pretty drained today, need a chat.")}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all text-left text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white">Feeling Drained 💬</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Informal decompression</div>
              </button>

              <button
                onClick={() => handleSendCheckIn("Alert: Urgent informal support requested.")}
                className="p-3 rounded-xl border border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all text-left text-xs"
              >
                <div className="font-bold text-rose-600 flex items-center space-x-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Alert Buddy 🚨</span>
                </div>
                <div className="text-[10px] text-rose-500 mt-0.5">Urgent informal ping</div>
              </button>
            </div>

            {/* Custom Message Field */}
            <div className="flex space-x-2 pt-2">
              <input
                type="text"
                value={customText}
                onChange={e => setCustomText(e.target.value)}
                placeholder={`Type a personal message to ${buddy.name}...`}
                className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
              />
              <button
                onClick={() => {
                  if (customText.trim()) {
                    handleSendCheckIn(customText.trim());
                    setCustomText('');
                  }
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </div>

            {/* Confirmation Toast */}
            {lastMessageSent && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-200 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Check-in ping sent to {buddy.name}: &ldquo;{lastMessageSent}&rdquo;</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
