import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Utensils,
  Calendar,
  BrainCircuit,
  HeartHandshake,
  Users,
  HelpCircle,
  Users2,
  FileLock2,
  Sparkles,
  ShieldAlert,
  Sliders,
  Award,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, activeRole, currentUser, currentPortal, personnelVerification } = useSukoon();

  const isFemale = currentUser.gender === 'female' || personnelVerification?.genderCategory === 'female';
  const isRetiredVeteran = currentPortal === 'veteran' || currentUser.role === 'veteran';
  const isCommandRole = currentPortal === 'command' || activeRole === 'command';

  const navigationItems = [
    { id: 'home', label: 'Home Dashboard', icon: LayoutDashboard },
    { id: 'health', label: 'Health & Vitals', icon: Activity },
    { id: 'food', label: 'Food & Nutrition', icon: Utensils },
    { id: 'routine', label: 'Routine & Duties', icon: Calendar },
    { id: 'wellbeing', label: 'Wellbeing Assessment', icon: BrainCircuit, badge: 'Weekly Due' },
    { id: 'counselling', label: 'Counselling Hub', icon: HeartHandshake },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'family', label: 'Family & Buddy', icon: Users2 },
    { id: 'confidential', label: 'Confidential Reports', icon: FileLock2 },
    // Women's Health: Kept ONLY for female users dashboard
    ...(isFemale ? [{ id: 'womens', label: "Women's Health", icon: Sparkles, badge: 'Women in Uniform' }] : []),
    // Veteran & Transition: Kept ONLY for retired personnel tab
    ...(isRetiredVeteran ? [{ id: 'veterans', label: 'Veteran & Transition', icon: Award }] : []),
    { id: 'help', label: 'Help & Helplines', icon: HelpCircle },
    // Command Analytics: Kept ONLY for command dashboard
    ...(isCommandRole ? [{ id: 'command', label: 'Command Analytics', icon: ShieldAlert, roleRestricted: true }] : []),
    { id: 'privacy', label: 'Privacy & Audit', icon: Sliders },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-white/5 bg-[#0f0f0f] h-[calc(100vh-6.5rem)] sticky top-24 overflow-y-auto px-3 py-5 rounded-[2rem] my-2">
      <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest px-3 mb-3">
        Welfare Modules
      </div>

      <nav className="space-y-1">
        {navigationItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === 'home' && activeTab === 'dashboard');
          const isCommand = item.id === 'command';

          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-white/50 group-hover:text-white'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span className="px-2 py-0.5 text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                  {item.badge}
                </span>
              )}

              {isCommand && (
                <span className="px-2 py-0.5 text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                  HQ
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Force Context Footer Badge */}
      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="p-3.5 rounded-2xl bg-[#141414] border border-white/5">
          <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest">
            Active Force Protocol
          </div>
          <div className="text-xs font-bold text-white uppercase mt-0.5">
            {currentUser.force} Personnel Welfare
          </div>
          <p className="text-[10px] text-white/50 mt-1 leading-tight">
            Zero-Diagnostic Predictive Screening Active
          </p>
        </div>
      </div>
    </aside>
  );
};
