import React, { useState } from 'react';
import {
  HeartHandshake,
  Heart,
  Shield,
  Send,
  Bell,
  CheckCircle2,
  PhoneCall,
  Clock,
  Sparkles,
  Users,
  Activity,
  LogOut,
  Gift,
  Smile,
  AlertTriangle
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const FamilyBuddyPortal: React.FC = () => {
  const { logoutToPortalHome, familyStatus, currentUser, buddyCheckInStatus, triggerBuddyCheckIn } = useSukoon();
  const [activeSubTab, setActiveSubTab] = useState<'family' | 'buddy'>('family');
  const [careMessage, setCareMessage] = useState('');
  const [careMessageSent, setCareMessageSent] = useState(false);
  const [selectedCareTag, setSelectedCareTag] = useState('Home Sweet Home 🏠');

  const handleSendCarePackage = () => {
    if (!careMessage.trim()) return;
    setCareMessageSent(true);
    setTimeout(() => {
      setCareMessageSent(false);
      setCareMessage('');
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>FAMILY &amp; BATTLE BUDDY PORTAL</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-300">
              Approved Registered Kin &amp; Peer Desk
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-2">
            Safe Welfare Synchronization &amp; Peer Care Network
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Reassuring non-operational status indicators • Operational field security strictly maintained
          </p>
        </div>

        <div className="flex items-center space-x-3 relative z-10">
          {/* Sub Tab Switcher */}
          <div className="flex p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
            <button
              onClick={() => setActiveSubTab('family')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'family'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Family View
            </button>
            <button
              onClick={() => setActiveSubTab('buddy')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'buddy'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Battle Buddy View
            </button>
          </div>

          <button
            onClick={logoutToPortalHome}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-white/10 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Portal</span>
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: FAMILY VIEW */}
      {activeSubTab === 'family' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Serviceman Pulse Card */}
          <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-3xl">
                  🟢
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Latest Verified Welfare Status
                  </span>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    {currentUser.name} ({currentUser.rank})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Shared with Registered Kin: {currentUser.familyContact?.name || 'Pooja Singh (Spouse)'}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-xs font-bold text-emerald-300">
                  {familyStatus.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center sm:justify-end gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Updated: {familyStatus.updatedAt}</span>
                </div>
              </div>
            </div>

            {/* Non-Operational Reassurance Summary */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Physical Rest Status</span>
                <span className="text-white font-bold text-sm mt-1 block">Good &amp; Resting in Quarters</span>
                <p className="text-[11px] text-slate-500 mt-1">Normal recovery cycle confirmed by biometric engine</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Nutritional Meals</span>
                <span className="text-white font-bold text-sm mt-1 block">Regular Rations Received</span>
                <p className="text-[11px] text-slate-500 mt-1">Mess hall attendance confirmed for breakfast &amp; dinner</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Morale &amp; Wellbeing</span>
                <span className="text-emerald-400 font-bold text-sm mt-1 block">High &amp; Dedicated</span>
                <p className="text-[11px] text-slate-500 mt-1">Regular peer interaction with unit battle buddy</p>
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-xl bg-black/40 border border-white/5 text-[11px] text-slate-400 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Military Operational Security: Geographic coordinates, patrol sectors, and tactical missions are strictly masked to protect personnel safety.
              </span>
            </div>
          </div>

          {/* Send Digital Care Package & Family Welfare Announcements */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Send Care Note (7 cols) */}
            <div className="lg:col-span-7 p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4">
              <div>
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <Gift className="w-4 h-4 text-rose-400" />
                  <span>Send a Digital Care Note to the Base</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Your heartfelt words will be delivered securely to their personal SUKOON welfare feed.
                </p>
              </div>

              {/* Tag Selector */}
              <div className="flex flex-wrap gap-2 text-xs">
                {['Home Sweet Home 🏠', 'Proud of You 🇮🇳', 'Thinking of You ❤️', 'Stay Safe 💪'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedCareTag(tag)}
                    className={`px-3 py-1 rounded-xl font-bold border transition-all ${
                      selectedCareTag === tag
                        ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <textarea
                value={careMessage}
                onChange={e => setCareMessage(e.target.value)}
                rows={3}
                placeholder="Write an encouraging note from the family..."
                className="w-full p-4 rounded-2xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-400"
              />

              <div className="flex items-center justify-between pt-1">
                {careMessageSent ? (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Care Note Dispatched to Field Quarters!</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">Delivered within minutes</span>
                )}

                <button
                  onClick={handleSendCarePackage}
                  disabled={!careMessage.trim()}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-bold text-xs transition-all shadow-md flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Care Note</span>
                </button>
              </div>
            </div>

            {/* AWWA / Family Support Notices (5 cols) */}
            <div className="lg:col-span-5 p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4">
              <div>
                <h2 className="text-base font-black text-white">Army Wives Welfare (AWWA) Desk</h2>
                <p className="text-xs text-slate-400 mt-0.5">Station announcements &amp; education grants</p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="font-bold text-white">Children Education Merit Grant (2026-27)</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Applications open for higher secondary &amp; college wards.</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="font-bold text-white">Military Station Poly-Clinic Free Health Camp</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">This Saturday 09:00 AM for dependent spouses and parents.</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-rose-400 font-bold">
                <div className="flex items-center space-x-1.5">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Family 24x7 Helpline: 1800-MIL-CARE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: BATTLE BUDDY VIEW */}
      {activeSubTab === 'buddy' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <Users className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                    Designated Battle Buddy Pair
                  </span>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    {currentUser.buddy?.name || 'Capt. Vikram Rana'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Unit: {currentUser.unit} • Pair Status: Active &amp; Verified
                  </p>
                </div>
              </div>

              <button
                onClick={triggerBuddyCheckIn}
                className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs transition-all shadow-md flex items-center space-x-2"
              >
                <Bell className="w-4 h-4" />
                <span>Send Quick Buddy Ping</span>
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs text-rose-300 font-medium">
              {buddyCheckInStatus}
            </div>

            {/* Joint Accountability & Mutual Check */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Buddy Fatigue Level</span>
                  <span className="text-emerald-400 font-bold">NORMAL (Score: 78/100)</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: '78%' }} />
                </div>
                <p className="text-[11px] text-slate-400">
                  Your buddy achieved 6h 45m sleep last night. Recovery curve is positive.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Mutual Physical Training (PT)</span>
                  <span className="text-sky-400 font-bold">9,400 / 10,000 steps</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-500" style={{ width: '94%' }} />
                </div>
                <p className="text-[11px] text-slate-400">
                  Joint squad fitness benchmark almost completed for today.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
