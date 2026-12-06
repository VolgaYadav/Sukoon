import React, { useState } from 'react';
import {
  Heart,
  PhoneCall,
  Calendar,
  Clock,
  UserCheck,
  Shield,
  Video,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  Headphones,
  Award,
  Lock,
  X
} from 'lucide-react';

interface Counsellor {
  id: string;
  name: string;
  rank: string;
  designation: string;
  specialization: string[];
  experienceYears: number;
  availableSlot: string;
  languages: string[];
  rating: number;
  avatarUrl: string;
}

export const VeteranCounselling: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<'all' | 'transition' | 'ptsd' | 'family' | 'sleep'>('all');
  const [activeBookingModal, setActiveBookingModal] = useState<Counsellor | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [sessionMode, setSessionMode] = useState<'video' | 'audio' | 'in_person'>('video');
  const [bookingDate, setBookingDate] = useState('Tomorrow, 10:30 AM');

  const counsellors: Counsellor[] = [
    {
      id: 'c1',
      name: 'Col. (Dr.) Sanjiv Bakshi (Retd)',
      rank: 'Ex-Senior Military Psychiatrist • Command Hospital',
      designation: 'Specialist in Combat Trauma, Operational Stress & Tinnitus',
      specialization: ['PTSD & Hypervigilance', 'Combat Blast Decompression', 'Sleep Restoration'],
      experienceYears: 28,
      availableSlot: 'Tomorrow, 10:30 AM (Encrypted Video)',
      languages: ['English', 'Hindi', 'Punjabi'],
      rating: 4.9,
      avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 'c2',
      name: 'Dr. Ananya Sharma',
      rank: 'Clinical Psychologist • DIPR Defence Consultant',
      designation: 'Military-to-Civilian Readjustment & Identity Transition Mentor',
      specialization: ['Civilian Transition Stress', 'Loss of Regimental Brotherhood', 'Corporate Integration'],
      experienceYears: 16,
      availableSlot: 'Today, 04:00 PM (Confidential Call)',
      languages: ['English', 'Hindi'],
      rating: 4.8,
      avatarUrl: 'https://images.unsplash.com/photo-1594824813571-638f02636136?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 'c3',
      name: 'Sub Major (Hony Capt) Gurpreet Singh (Retd)',
      rank: 'Senior Veteran Peer Mentor • Ex-Sikh LI',
      designation: 'Subedar Major Veteran Peer Support & Family Harmony Guide',
      specialization: ['JCO/OR Pension Readjustment', 'Family Reconciliation', 'Post-Retirement Purpose'],
      experienceYears: 32,
      availableSlot: 'Thursday, 11:00 AM (Voice / Audio)',
      languages: ['Hindi', 'Punjabi'],
      rating: 5.0,
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 'c4',
      name: 'Wg Cdr (Dr.) Radhika Sen (Retd)',
      rank: 'Aero-Medical Specialist & Cognitive Therapist',
      designation: 'Women Veterans & High-Altitude Stress Counsellor',
      specialization: ['Women Officers Transition', 'Somatic Stress Relief', 'Spousal Harmony'],
      experienceYears: 22,
      availableSlot: 'Friday, 02:30 PM (Encrypted Video)',
      languages: ['English', 'Hindi', 'Bengali'],
      rating: 4.9,
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'
    }
  ];

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
              VETERAN MENTAL HEALTH &amp; DECOMPRESSION
            </span>
            <span className="text-xs text-slate-400 font-mono">Confidential • Zero Disclosure</span>
          </div>
          <h2 className="text-2xl font-black text-white">Post-Service Psychological &amp; Transition Care</h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Free, confidential consultations with ex-armed forces psychiatrists, DIPR clinical psychologists, and decorated veteran peer counsellors who understand the military ethos.
          </p>
        </div>

        {/* 24x7 SOS Hotline */}
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-3 shrink-0">
          <div className="p-2.5 rounded-xl bg-rose-500 text-white animate-pulse">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-rose-300 uppercase tracking-widest font-bold">
              24x7 VETERAN HELPLINE
            </div>
            <div className="text-lg font-black text-white">1800-889-7227</div>
            <div className="text-[10px] text-slate-400">Toll-free • Multilingual Support</div>
          </div>
        </div>
      </div>

      {/* Focus Areas Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: 'all', title: 'All Specialists', desc: 'Holistic care' },
          { id: 'transition', title: 'Military to Civilian', desc: 'Loss of structure & identity' },
          { id: 'ptsd', title: 'Combat & Trauma', desc: 'Nightmares & hypervigilance' },
          { id: 'family', title: 'Family & Readjustment', desc: 'Rebuilding domestic bonds' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setSelectedTopic(item.id as any)}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedTopic === item.id
                ? 'bg-rose-500/10 border-rose-500/50 shadow-md ring-1 ring-rose-500/30'
                : 'bg-[#141414] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="text-xs font-extrabold text-white">{item.title}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
          </button>
        ))}
      </div>

      {/* Counsellors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {counsellors.map(c => (
          <div
            key={c.id}
            className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-rose-500/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start space-x-4">
                <img
                  src={c.avatarUrl}
                  alt={c.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-rose-500/30 shrink-0"
                />
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-extrabold text-white">{c.name}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                      ★ {c.rating}
                    </span>
                  </div>
                  <p className="text-xs text-rose-400 font-semibold">{c.rank}</p>
                  <p className="text-[11px] text-slate-400">{c.designation}</p>
                </div>
              </div>

              {/* Specialization tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {c.specialization.map((spec, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs text-slate-400">
                <span>Languages: <strong className="text-slate-200">{c.languages.join(', ')}</strong></span>
                <span>Experience: <strong className="text-white">{c.experienceYears} Years</strong></span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between">
              <div className="text-xs">
                <span className="text-[10px] text-slate-500 block uppercase tracking-wider">Next Opening</span>
                <span className="text-emerald-400 font-mono font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{c.availableSlot}</span>
                </span>
              </div>

              <button
                onClick={() => {
                  setActiveBookingModal(c);
                  setBookingConfirmed(false);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Free Session</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {activeBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#141414] border border-white/15 rounded-3xl p-6 space-y-5 animate-scaleIn text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
                <Shield className="w-4 h-4" />
                <span>Confidential Counselling Booking</span>
              </div>
              <button
                onClick={() => setActiveBookingModal(null)}
                className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 bg-white/5 rounded-lg"
              >
                Close
              </button>
            </div>

            {!bookingConfirmed ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/[0.02] border border-white/5">
                  <img
                    src={activeBookingModal.avatarUrl}
                    alt={activeBookingModal.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{activeBookingModal.name}</h4>
                    <p className="text-xs text-rose-400">{activeBookingModal.rank}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block">Select Consultation Mode</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'video', label: 'Encrypted Video', icon: Video },
                      { id: 'audio', label: 'Private Voice Call', icon: Headphones },
                      { id: 'in_person', label: 'Polyclinic Walk-in', icon: UserCheck }
                    ].map(mode => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setSessionMode(mode.id as any)}
                          className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1 text-xs ${
                            sessionMode === mode.id
                              ? 'bg-rose-500/20 border-rose-500 text-white'
                              : 'bg-white/5 border-white/5 text-slate-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-[11px] font-bold">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block">Preferred Time Slot</label>
                  <select
                    value={bookingDate}
                    onChange={e => setBookingDate(e.target.value)}
                    className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                  >
                    <option value="Tomorrow, 10:30 AM" className="bg-neutral-900">Tomorrow, 10:30 AM (Available)</option>
                    <option value="Tomorrow, 02:00 PM" className="bg-neutral-900">Tomorrow, 02:00 PM (Available)</option>
                    <option value="Thursday, 11:30 AM" className="bg-neutral-900">Thursday, 11:30 AM (Available)</option>
                    <option value="Friday, 04:00 PM" className="bg-neutral-900">Friday, 04:00 PM (Available)</option>
                  </select>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center space-x-2 text-[11px] text-slate-400">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Protected by Defence Medical Privilege. No records shared with pensions or command.</span>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs transition-all shadow-lg shadow-rose-600/25 flex items-center justify-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Free Consultation</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-center py-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-white">Session Confirmed!</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Your appointment with {activeBookingModal.name} has been booked for {bookingDate}.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-left text-xs space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Mode:</span>
                    <span className="text-white font-bold uppercase">{sessionMode}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Passcode &amp; Link:</span>
                    <span className="text-emerald-400 font-mono font-bold">SUKOON-SEC-9982</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveBookingModal(null)}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
