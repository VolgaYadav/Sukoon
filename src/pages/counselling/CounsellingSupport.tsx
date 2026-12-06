import React, { useState } from 'react';
import {
  Heart,
  ShieldCheck,
  PhoneCall,
  Video,
  MessageSquare,
  Calendar,
  Clock,
  UserCheck,
  CheckCircle2,
  X,
  FileText,
  Star,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { CounsellorProfile, CounsellingBooking } from '../../types';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const CounsellingSupport: React.FC = () => {
  const {
    counsellors,
    bookings,
    bookCounsellorSession,
    cancelBooking,
    currentUser,
    welfareResult,
  } = useSukoon();

  const [selectedCounsellor, setSelectedCounsellor] = useState<CounsellorProfile | null>(null);
  const [sessionType, setSessionType] = useState<'video' | 'voice' | 'chat' | 'in_person'>('video');
  const [topic, setTopic] = useState('Operational fatigue & sleep disruption');
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 17:00 IST');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [allowAiBriefing, setAllowAiBriefing] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleConfirmBooking = () => {
    if (!selectedCounsellor) return;

    bookCounsellorSession({
      counsellorId: selectedCounsellor.id,
      counsellorName: selectedCounsellor.name,
      counsellorSpecialty: selectedCounsellor.specialty,
      date: selectedDate,
      timeSlot: '17:00 - 17:45 IST',
      sessionType,
      topic,
      isAnonymous,
      aiBriefingShared: allowAiBriefing,
    });

    setBookingSuccess(true);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Clinical Support */}
      <PersonnelStressIntelligenceBanner currentTab="counselling" tabLabel="Psychological Decompression" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Confidential Counselling &amp; Support Services</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Empaneled clinical psychologists &amp; specialized military welfare officers
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 flex items-center space-x-1">
            <Lock className="w-3.5 h-3.5" />
            <span>100% Stigma-Free &amp; Confidential</span>
          </span>
        </div>
      </div>

      {/* Prominent Confidentiality Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-950 dark:text-emerald-200 flex items-start space-x-3">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <strong>Confidentiality Guarantee:</strong> Your counselling bookings, sessions, and case notes are strictly confidential and held outside command channels. They are <strong>never</strong> shared with commanding officers, unit superiors, or logged on your service dossier.
        </div>
      </div>

      {/* 24/7 Verified Helplines Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">National Tele-MANAS (24/7)</div>
            <div className="text-xs text-slate-500 mt-0.5">Toll-free psychological crisis intervention</div>
            <div className="text-sm font-black text-indigo-600 dark:text-indigo-400 mt-1">14416</div>
          </div>
          <a
            href="tel:14416"
            className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-all"
            title="Call Tele-MANAS"
          >
            <PhoneCall className="w-5 h-5" />
          </a>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">Armed Forces Psychological Helpline</div>
            <div className="text-xs text-slate-500 mt-0.5">Dedicated welfare and stress counsel</div>
            <div className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-1">1800-11-0080</div>
          </div>
          <a
            href="tel:1800110080"
            className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs transition-all"
            title="Call Armed Forces Helpline"
          >
            <PhoneCall className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* My Bookings Section (if any exist) */}
      {bookings.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Your Booked Sessions
          </h3>

          <div className="space-y-2">
            {bookings.map(b => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{b.counsellorName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold uppercase">
                      {b.sessionType}
                    </span>
                    {b.isAnonymous && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                        Anonymous
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    {b.date} • {b.timeSlot} • Topic: {b.topic}
                  </div>
                  {b.aiBriefingShared && (
                    <div className="text-[11px] text-sky-600 flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Anonymized Sukoon AI Welfare Briefing attached</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => alert('Encrypted session room will open at scheduled time.')}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs"
                  >
                    Join Room
                  </button>
                  <button
                    onClick={() => cancelBooking(b.id)}
                    className="px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empaneled Counsellor Roster */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Empaneled Uniformed Forces Counsellors &amp; Psychologists
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {counsellors.map(c => (
            <div
              key={c.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-4 hover:border-indigo-400 transition-all shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{c.name}</h4>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400">{c.specialty}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-xs font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{c.rating}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {c.experience}
                </p>

                <div className="space-y-1 text-[11px] text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div>• <strong>Education:</strong> {c.education}</div>
                  <div>• <strong>Languages:</strong> {c.languages.join(', ')}</div>
                  <div className="text-emerald-600 font-semibold">• <strong>Next Slot:</strong> {c.availability}</div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCounsellor(c);
                  setBookingSuccess(false);
                }}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                Select &amp; Schedule
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form Modal */}
      {selectedCounsellor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  CONFIDENTIAL BOOKING
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
                  Schedule with {selectedCounsellor.name}
                </h3>
                <p className="text-xs text-slate-500">{selectedCounsellor.specialty}</p>
              </div>
              <button
                onClick={() => setSelectedCounsellor(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!bookingSuccess ? (
              <div className="space-y-3 text-xs">
                {/* Mode */}
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Consultation Mode
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'video', label: 'Video Call', icon: Video },
                      { id: 'voice', label: 'Audio Call', icon: PhoneCall },
                      { id: 'chat', label: 'Secure Chat', icon: MessageSquare },
                      { id: 'in_person', label: 'In-Person', icon: UserCheck },
                    ].map(mode => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          onClick={() => setSessionType(mode.id as any)}
                          className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                            sessionType === mode.id
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <Icon className="w-4 h-4 mb-1" />
                          <span className="text-[10px] font-bold">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Topic */}
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Primary Area of Discussion
                  </label>
                  <select
                    value={topic}
                    onChange={e => setTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option>Operational fatigue &amp; sleep disruption</option>
                    <option>Night duty exhaustion &amp; recovery</option>
                    <option>Family / long-distance relationship stress</option>
                    <option>Combat / patrol decompression</option>
                    <option>Workload and anxiety management</option>
                    <option>General proactive wellness check</option>
                  </select>
                </div>

                {/* AI Pre-Session Briefing Feature */}
                <div className="p-3 bg-sky-50 dark:bg-sky-950/50 rounded-xl border border-sky-200 dark:border-sky-800/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sky-900 dark:text-sky-200 flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                      <span>Anonymized AI Clinical Summary</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={allowAiBriefing}
                      onChange={e => setAllowAiBriefing(e.target.checked)}
                      className="rounded text-sky-600 w-4 h-4"
                    />
                  </div>
                  <p className="text-[11px] text-sky-800 dark:text-sky-300 leading-relaxed">
                    Provide the counsellor with an encrypted summary of your recent sleep deficit (5h 12m), night duties (3 shifts), and elevated resting HR (+17%) to streamline clinical discussions.
                  </p>
                </div>

                {/* Anonymous Booking Toggle */}
                <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Anonymous Booking Mode</div>
                    <span className="text-[11px] text-slate-500">Hide your service number and full rank</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={e => setIsAnonymous(e.target.checked)}
                    className="rounded text-indigo-600 w-4 h-4"
                  />
                </div>

                <div className="pt-2 flex justify-end space-x-2">
                  <button
                    onClick={() => setSelectedCounsellor(null)}
                    className="px-4 py-2 font-bold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    className="px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl font-bold"
                  >
                    Confirm Confidential Session
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Confidential Session Booked!
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Your appointment with {selectedCounsellor.name} has been securely scheduled.
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCounsellor(null)}
                  className="px-4 py-2 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl text-xs font-bold"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
