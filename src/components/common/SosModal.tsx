import React, { useState } from 'react';
import {
  X,
  AlertTriangle,
  PhoneCall,
  ShieldAlert,
  UserCheck,
  HeartPulse,
  Flame,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

export const SosModal: React.FC = () => {
  const { isSosOpen, setIsSosOpen, currentUser, triggerBuddyCheckIn } = useSukoon();
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  if (!isSosOpen) return null;

  const handleConfirmCrisis = (type: string) => {
    setSelectedEmergency(type);
    setIsTriggered(true);
    triggerBuddyCheckIn();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-2 border-rose-500/50 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-rose-600 text-white flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-base font-extrabold uppercase tracking-wide">
                Emergency Welfare &amp; Crisis Response
              </h3>
              <p className="text-xs text-rose-100 mt-0.5">
                Immediate protocol &amp; confidential assistance channels
              </p>
            </div>
          </div>
          <button
            id="modal-close-sos"
            onClick={() => { setIsSosOpen(false); setIsTriggered(false); }}
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prototype Warning Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800/60 px-4 py-2 text-xs text-amber-800 dark:text-amber-300 flex items-center space-x-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>
            <strong>Prototype Demo Mode:</strong> No real emergency dispatches will be triggered. Verified helpline numbers are displayed below.
          </span>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {!isTriggered ? (
            <>
              <div className="text-center py-1">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Do you need immediate assistance?
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Select your current emergency category for priority routing:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={() => handleConfirmCrisis('Medical Emergency')}
                  className="p-3 text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-500 hover:bg-rose-50/50 dark:hover:bg-rose-950/30 transition-all flex items-start space-x-3 group"
                >
                  <HeartPulse className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-rose-600">
                      Medical Emergency
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Base hospital / MI Room dispatch
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleConfirmCrisis('Mental Health Crisis')}
                  className="p-3 text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all flex items-start space-x-3 group"
                >
                  <ShieldAlert className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600">
                      Mental Health Crisis
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Tele-MANAS &amp; 24/7 Welfare Officer
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleConfirmCrisis('Personal Safety')}
                  className="p-3 text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 transition-all flex items-start space-x-3 group"
                >
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600">
                      Personal Safety Threat
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Hostile situation / urgent perimeter alert
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleConfirmCrisis('Contact Trusted Person')}
                  className="p-3 text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition-all flex items-start space-x-3 group"
                >
                  <UserCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                      Alert Trusted Buddy
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Ping {currentUser.buddy?.name || 'Assigned Buddy'}
                    </div>
                  </div>
                </button>
              </div>

              {/* Direct Helpline Numbers */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Direct Verified Helplines:
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href="tel:1800110080"
                    className="flex-1 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Forces Welfare Hotline</span>
                      <span className="text-slate-500 text-[11px]">1800-11-0080 (Toll Free 24/7)</span>
                    </div>
                    <PhoneCall className="w-4 h-4 text-emerald-600" />
                  </a>

                  <a
                    href="tel:14416"
                    className="flex-1 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">National Tele-MANAS</span>
                      <span className="text-slate-500 text-[11px]">14416 (Mental Health Crisis)</span>
                    </div>
                    <PhoneCall className="w-4 h-4 text-indigo-600" />
                  </a>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Crisis Protocol Activated: {selectedEmergency}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                  A high-priority notification has been sent to your nominated buddy (<strong>{currentUser.buddy?.name}</strong>) and duty medical officer.
                </p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl text-left text-xs space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">Next Operational Steps:</div>
                <div className="text-slate-600 dark:text-slate-300">• Stay in a secure location.</div>
                <div className="text-slate-600 dark:text-slate-300">• Dedicated duty counsellor has been alerted for priority standby.</div>
                <div className="text-slate-600 dark:text-slate-300">• If urgent medical attention is required, contact the Base MI Room at 112.</div>
              </div>

              <button
                onClick={() => { setIsSosOpen(false); setIsTriggered(false); }}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all"
              >
                Dismiss Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
