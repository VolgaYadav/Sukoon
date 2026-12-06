import React, { useState } from 'react';
import {
  Shield,
  Bell,
  Sun,
  Moon,
  AlertTriangle,
  ChevronDown,
  UserCheck,
  CheckCircle2,
  Lock,
  Flame,
  Radio,
  LogOut,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { ForceType, UserRole } from '../../types';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    activeForce,
    activeRole,
    switchUser,
    switchRole,
    switchForce,
    isDarkMode,
    setIsDarkMode,
    setIsSosOpen,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    welfareResult,
    isIdentityVerified,
    logoutToPortalHome,
  } = useSukoon();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read);

  const forceColors: Record<ForceType, { badge: string; border: string; bg: string }> = {
    army: { badge: 'bg-emerald-700 text-white', border: 'border-emerald-600', bg: 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300' },
    navy: { badge: 'bg-sky-800 text-white', border: 'border-sky-700', bg: 'bg-sky-50 text-sky-900 dark:bg-sky-950/40 dark:text-sky-300' },
    air_force: { badge: 'bg-blue-700 text-white', border: 'border-blue-600', bg: 'bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-300' },
    police: { badge: 'bg-indigo-800 text-white', border: 'border-indigo-700', bg: 'bg-indigo-50 text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300' },
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0f0f0f]/95 backdrop-blur-md text-white">
      {/* Top micro banner for SIH Demo & Force Context */}
      <div className="bg-[#050505] text-white/60 px-4 py-1.5 text-xs flex flex-wrap justify-between items-center border-b border-white/5">
        <div className="flex items-center space-x-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-white tracking-widest text-[11px] uppercase">SUKOON AI ENGINE:</span>
          <span className="text-white/80 text-xs">Continuous Predictive Screening Active</span>
          <span className="text-white/20 hidden sm:inline">|</span>
          <span className="text-white/40 hidden sm:inline text-xs">Zero-Diagnosis Welfare Protocol</span>
        </div>

        {/* Quick Force Selector */}
        <div className="flex items-center space-x-1.5 py-0.5">
          <span className="text-white/40 text-[11px] uppercase tracking-wider hidden md:inline">Force Context:</span>
          {(['army', 'navy', 'air_force', 'police'] as ForceType[]).map(force => (
            <button
              key={force}
              onClick={() => switchForce(force)}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all ${
                activeForce === force
                  ? `${forceColors[force].badge} shadow-xs`
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {force.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Tagline */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg border border-indigo-400/30">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-white">
                SUKOON
              </h1>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase ${forceColors[activeForce].bg}`}>
                {activeForce.replace('_', ' ')}
              </span>
            </div>
            <p className="text-[10px] font-medium text-emerald-400/80 tracking-wider">
              जहाँ हिम्मत को सहारा मिले • Jaha Himmat Ko Sahara Mile
            </p>
          </div>
        </div>

        {/* Center Indicators: Screened Welfare Status (Bento Pill) */}
        <div className="hidden lg:flex items-center space-x-4 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-white/40 font-medium uppercase tracking-wider">Screened Risk:</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                welfareResult.riskLevel === 'HIGH' || welfareResult.riskLevel === 'CRITICAL'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : welfareResult.riskLevel === 'ELEVATED'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {welfareResult.riskLevel} ({welfareResult.welfareScore}/100)
            </span>
          </div>

          <div className="h-4 w-px bg-white/10" />

          <div className="flex items-center space-x-1.5 text-xs text-white/70">
            <span className="text-white/40 uppercase tracking-wider">Recovery:</span>
            <span className="font-mono font-bold text-white">{welfareResult.recoveryScore}%</span>
          </div>

          <div className="h-4 w-px bg-white/10" />

          <div className="flex items-center space-x-1.5 text-xs text-white/70">
            <span className="text-white/40 uppercase tracking-wider">Readiness:</span>
            <span className="font-mono font-bold text-white">{welfareResult.readinessScore}%</span>
          </div>
        </div>

        {/* Right Action Tools: SOS, Notifications, Demo Selector, Theme */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Switch Portal Button (Returns to 5-Block Homepage) */}
          <button
            onClick={logoutToPortalHome}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-full text-xs font-bold border border-white/10 transition-all shadow-xs"
            title="Switch between Personnel, Command, Counsellor, Veteran, and Family Blocks"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Switch Portal</span>
          </button>

          {/* Prominent SOS Button (Bento Pill) */}
          <button
            id="nav-sos-button"
            onClick={() => setIsSosOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-lg transition-all animate-pulse"
            title="Emergency Welfare & Crisis Protocol"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">SOS / GET HELP</span>
            <span className="sm:hidden">SOS</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              id="nav-notifications-toggle"
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2.5 text-white/70 hover:text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifs.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              )}
            </button>

            {/* Notification Drawer Dropdown */}
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-[1.5rem] bg-[#141414] shadow-2xl border border-white/10 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Personnel Welfare Alerts ({unreadNotifs.length})
                    </h3>
                  </div>
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-indigo-400 hover:underline font-semibold"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-white/5 my-2">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`py-2.5 px-2 rounded-xl cursor-pointer transition-colors ${
                        n.read ? 'opacity-60 hover:bg-white/5' : 'bg-white/5 font-medium'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <p className="text-xs font-semibold text-white">{n.title}</p>
                        <span className="text-[10px] text-white/40">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-white/60 mt-0.5 line-clamp-2">
                        {n.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            id="nav-theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 text-white/70 hover:text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* Demo User Switcher & Role Selector */}
          <div className="relative">
            <button
              id="nav-user-menu-toggle"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center space-x-2.5 p-1.5 px-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left"
            >
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                {currentUser.name.charAt(currentUser.name.indexOf(' ') + 1 || 0)}
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-bold text-white leading-none">
                  {currentUser.name}
                </div>
                <div className="text-[10px] text-white/40 font-medium mt-0.5">
                  {currentUser.rank} • {activeRole.toUpperCase()}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/40" />
            </button>

            {/* Persona Switcher Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-[1.5rem] bg-[#141414] shadow-2xl border border-white/10 p-4 z-50">
                <div className="pb-2 border-b border-white/5">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">
                    SIH Demo Personnel Profiles
                  </span>
                </div>

                <div className="space-y-1.5 my-2">
                  <button
                    onClick={() => { switchUser('usr_arjun_singh'); setIsUserMenuOpen(false); }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between ${
                      currentUser.serviceId === 'IC-78921K'
                        ? 'bg-indigo-500/20 border border-indigo-500/40 text-white'
                        : 'hover:bg-white/5 text-white/80'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">Capt. Arjun Singh (Army)</div>
                      <div className="text-[10px] text-rose-400 font-semibold">
                        ★ High Welfare Risk Demo (82/100)
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-900/60 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      ARMY
                    </span>
                  </button>

                  <button
                    onClick={() => { switchUser('usr_rohan_mehta'); setIsUserMenuOpen(false); }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between ${
                      currentUser.serviceId === 'NV-45012M'
                        ? 'bg-indigo-500/20 border border-indigo-500/40 text-white'
                        : 'hover:bg-white/5 text-white/80'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">Lt. Rohan Mehta (Navy)</div>
                      <div className="text-[10px] text-amber-400 font-semibold">
                        Watchkeeping Fatigue (Moderate Risk)
                      </div>
                    </div>
                    <span className="text-[10px] bg-sky-900/60 text-sky-300 font-bold px-2 py-0.5 rounded-full border border-sky-500/30">
                      NAVY
                    </span>
                  </button>

                  <button
                    onClick={() => { switchUser('usr_aditi_sharma'); setIsUserMenuOpen(false); }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between ${
                      currentUser.serviceId === 'AF-33291F'
                        ? 'bg-indigo-500/20 border border-indigo-500/40 text-white'
                        : 'hover:bg-white/5 text-white/80'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">Flt Lt. Aditi Sharma (Air Force)</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">
                        High Alertness / Good Recovery
                      </div>
                    </div>
                    <span className="text-[10px] bg-blue-900/60 text-blue-300 font-bold px-2 py-0.5 rounded-full border border-blue-500/30">
                      AIR FORCE
                    </span>
                  </button>

                  <button
                    onClick={() => { switchUser('usr_kabir_verma'); setIsUserMenuOpen(false); }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between ${
                      currentUser.serviceId === 'DL-POL-9921'
                        ? 'bg-indigo-500/20 border border-indigo-500/40 text-white'
                        : 'hover:bg-white/5 text-white/80'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">Inspector Kabir Verma (Police)</div>
                      <div className="text-[10px] text-amber-400 font-semibold">
                        Extended Patrol Shift Strain
                      </div>
                    </div>
                    <span className="text-[10px] bg-indigo-900/60 text-indigo-300 font-bold px-2 py-0.5 rounded-full border border-indigo-500/30">
                      POLICE
                    </span>
                  </button>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1.5">
                    Role-Based Interface View
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['personnel', 'counsellor', 'command', 'admin'] as UserRole[]).map(role => (
                      <button
                        key={role}
                        onClick={() => { switchRole(role); setIsUserMenuOpen(false); }}
                        className={`text-[11px] p-2 rounded-xl font-semibold text-center uppercase tracking-wider transition-all ${
                          activeRole === role
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
