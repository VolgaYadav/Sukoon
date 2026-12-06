import React, { useState } from 'react';
import {
  Sparkles,
  Calendar,
  Heart,
  Droplets,
  Activity,
  ShieldCheck,
  PhoneCall,
  Info,
  Clock,
  CheckCircle2,
  AlertCircle,
  Thermometer,
  Feather,
  ChevronRight,
  Pill,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const WomensHealthDashboard: React.FC = () => {
  const { currentUser, setActiveTab, personnelVerification } = useSukoon();
  const isFemale = currentUser.gender === 'female' || personnelVerification?.category === 'female';

  const [currentCycleDay, setCurrentCycleDay] = useState(14);
  const cycleLength = 28;
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Mild Fatigue']);
  const [ironLevel, setIronLevel] = useState<number>(13.2); // g/dL hemoglobin
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [consultationBooked, setConsultationBooked] = useState(false);

  // Cycle phase calculation
  const getCyclePhase = (day: number) => {
    if (day >= 1 && day <= 5) return { phase: 'Menstrual Phase', color: 'rose', status: 'Rest & Recovery Recommended', energy: 'Moderate/Low' };
    if (day >= 6 && day <= 13) return { phase: 'Follicular Phase', color: 'emerald', status: 'Peak Physical Endurance & Conditioning', energy: 'High' };
    if (day >= 14 && day <= 16) return { phase: 'Ovulatory Phase', color: 'indigo', status: 'Optimal Strength & Alertness', energy: 'Peak' };
    return { phase: 'Luteal Phase', color: 'amber', status: 'Maintain Hydration & Electrolytes; Core Stability', energy: 'Declining' };
  };

  const currentPhase = getCyclePhase(currentCycleDay);

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  if (!isFemale) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white">Confidential Restricted Module</h2>
        <p className="text-sm text-white/60">
          This portal module contains specialized health services strictly provisioned for female serving personnel.
        </p>
        <button
          onClick={() => setActiveTab('home')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-colors"
        >
          Return to Home Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* All-Parameter Stress Intelligence Banner */}
      <PersonnelStressIntelligenceBanner currentTab="womens" tabLabel="Women's Health & Hormonal Recovery" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-black text-white">Women in Uniform Health &amp; Operational Welfare</h2>
          </div>
          <p className="text-xs text-white/60 mt-1">
            Confidential hormonal phase correlation, high-altitude field guidance, and female AFMS tele-consultation
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Doctor-Patient Confidential</span>
          </span>
          <button
            onClick={() => setIsConsultModalOpen(true)}
            className="px-3.5 py-1.5 bg-gradient-to-r from-pink-600 to-indigo-600 text-white rounded-xl text-xs font-bold hover:brightness-110 shadow-lg shadow-pink-600/20 transition-all flex items-center space-x-1.5"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Consult Female MO</span>
          </button>
        </div>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card 1: Menstrual Cycle & Operational Rhythm Tracker */}
        <div className="lg:col-span-2 rounded-[2rem] bg-[#121212] border border-white/10 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-pink-400" />
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  Menstrual Cycle &amp; Operational Phase
                </h3>
                <p className="text-xs text-white/50">Tracking personal biorhythm to optimize field duty endurance</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
              Day {currentCycleDay} of {cycleLength}
            </span>
          </div>

          {/* Visual Cycle Progress Timeline */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-white/60 font-medium">
              <span>Day 1 (Period)</span>
              <span>Day 7</span>
              <span className="text-pink-400 font-bold">Day 14 (Ovulation)</span>
              <span>Day 21</span>
              <span>Day 28</span>
            </div>
            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden flex">
              <div className="w-[18%] bg-rose-500/70 h-full" title="Menstrual Phase" />
              <div className="w-[28%] bg-emerald-500/70 h-full" title="Follicular Phase" />
              <div className="w-[11%] bg-pink-500 h-full shadow-lg shadow-pink-500" title="Ovulation Window" />
              <div className="w-[43%] bg-amber-500/60 h-full" title="Luteal Phase" />
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/40 pt-1">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" />
                <span>Menstrual (1-5)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                <span>Follicular (6-13)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" />
                <span>Ovulatory (14-16)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                <span>Luteal (17-28)</span>
              </span>
            </div>
          </div>

          {/* Interactive Day Selector */}
          <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-2xl border border-white/5">
            <span className="text-xs text-white/60 font-semibold shrink-0">Adjust Current Day:</span>
            <input
              type="range"
              min="1"
              max="28"
              value={currentCycleDay}
              onChange={(e) => setCurrentCycleDay(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
            <span className="text-xs font-bold text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-xl border border-pink-500/20">
              Day {currentCycleDay}
            </span>
          </div>

          {/* Phase Impact on Military Operations */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-pink-300 uppercase tracking-wider">
                Current Phase: {currentPhase.phase}
              </div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                Energy Level: {currentPhase.energy}
              </span>
            </div>
            <p className="text-xs text-white/80 leading-relaxed">
              {currentPhase.status}. Estrogen levels support high cognitive focus and neuromuscular coordination. Ideal for tactical training, aerial sorties, and precision marksmanship.
            </p>
          </div>

          {/* Symptom Quick Log */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-white/60 uppercase tracking-wider">
              Daily Symptom &amp; Biometric Sensation Log:
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Optimal Energy',
                'Mild Cramps',
                'Lower Back Ache',
                'Bloating',
                'Headache',
                'Mild Fatigue',
                'Insomnia',
                'Breast Tenderness',
              ].map((symptom) => {
                const isSelected = selectedSymptoms.includes(symptom);
                return (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      isSelected
                        ? 'bg-pink-500/20 border-pink-500/50 text-pink-300'
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {symptom} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 2: High-Altitude & Operational Field Physiology */}
        <div className="rounded-[2rem] bg-[#121212] border border-white/10 p-6 space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Thermometer className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  Operational Field Physiology
                </h3>
                <p className="text-xs text-white/50">Siachen, High Altitude &amp; Harsh Sector Monitoring</p>
              </div>
            </div>

            {/* Iron & Hemoglobin Tracker */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Droplets className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-bold text-white">Hemoglobin (Hb) Level</span>
                </div>
                <span className="text-xs font-black text-rose-400">{ironLevel} g/dL</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500 rounded-full"
                  style={{ width: `${Math.min(100, (ironLevel / 16) * 100)}%` }}
                />
              </div>
              <p className="text-[11px] text-white/60">
                {ironLevel >= 12.0
                  ? 'Healthy operational level for deployment up to 14,000 ft.'
                  : 'Low Hb alert: Request iron supplementation from Unit RMO.'}
              </p>
            </div>

            {/* Body Armour Thermal Strain */}
            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-indigo-400" />
                  <span>Body Armour Heat Dissipation</span>
                </div>
                <span className="text-emerald-400">Normal (36.7°C)</span>
              </div>
              <p className="text-[11px] text-white/60">
                During luteal phase, core temperature elevates by ~0.5°C. Supplement water with 500ml electrolyte solution during 6+ hour tactical patrol duties.
              </p>
            </div>
          </div>

          {/* Quick Action: Confidential Doctor Tele-Consult */}
          <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-indigo-300">
              <ShieldCheck className="w-4 h-4" />
              <span>AFMS Gynaecology Network</span>
            </div>
            <p className="text-[11px] text-white/70">
              Direct telephone or encrypted chat with empaneled female Armed Forces Medical Officers. No military command notifications generated.
            </p>
            <button
              onClick={() => setIsConsultModalOpen(true)}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
            >
              Book Confidential Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Second Row: Maternity, Bone Density, Nutrition & Mental Balance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 3: Postpartum & Maternity Re-entry */}
        <div className="rounded-[2rem] bg-[#121212] border border-white/10 p-6 space-y-3">
          <div className="flex items-center space-x-3">
            <Heart className="w-5 h-5 text-rose-400" />
            <h4 className="text-xs font-black text-white uppercase tracking-wider">
              Maternal &amp; Tactical Conditioning
            </h4>
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            Standardized protocols for returning to active flight status, high-G centrifuge qualifications, and tactical physical standards post-maternity leave.
          </p>
          <div className="space-y-1.5 pt-2">
            <div className="flex items-center text-xs text-white/80 space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Core pelvic floor reconditioning exercises</span>
            </div>
            <div className="flex items-center text-xs text-white/80 space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Cardiovascular base endurance progression</span>
            </div>
            <div className="flex items-center text-xs text-white/80 space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Lactation nutrition &amp; fluid replenishment targets</span>
            </div>
          </div>
        </div>

        {/* Card 4: Bone Mineral Density & Stress Fracture Prevention */}
        <div className="rounded-[2rem] bg-[#121212] border border-white/10 p-6 space-y-3">
          <div className="flex items-center space-x-3">
            <Feather className="w-5 h-5 text-sky-400" />
            <h4 className="text-xs font-black text-white uppercase tracking-wider">
              Bone Health &amp; Marching Strain
            </h4>
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            Preventing female triad and tibial stress fractures during heavy tactical route marches with full battle load (20kg+ pack).
          </p>
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
            <div className="flex justify-between text-xs font-bold text-white">
              <span>Calcium &amp; Vitamin D3 Index</span>
              <span className="text-emerald-400">Optimal (88/100)</span>
            </div>
            <p className="text-[10px] text-white/50">
              Daily dietary intake meets requirements for strenuous military conditioning.
            </p>
          </div>
        </div>

        {/* Card 5: Emergency Helplines & Direct Support */}
        <div className="rounded-[2rem] bg-[#121212] border border-white/10 p-6 space-y-3">
          <div className="flex items-center space-x-3">
            <PhoneCall className="w-5 h-5 text-pink-400" />
            <h4 className="text-xs font-black text-white uppercase tracking-wider">
              Dedicated Female Personnel Helplines
            </h4>
          </div>
          <div className="space-y-2 pt-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">AFMS Gynaecology Emergency</div>
                <div className="text-[10px] text-white/50">24/7 Dedicated Military Line</div>
              </div>
              <a
                href="tel:1800110022"
                className="px-2.5 py-1 bg-pink-600 text-white rounded-lg text-xs font-bold hover:bg-pink-700"
              >
                Call Line
              </a>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">KIRAN Mental Health Toll-Free</div>
                <div className="text-[10px] text-white/50">Govt. of India Counseling</div>
              </div>
              <a
                href="tel:18005990019"
                className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
              >
                1800-599-0019
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Modal */}
      {isConsultModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-[2rem] p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-pink-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Book Female Medical Officer Tele-Consult
                </h3>
              </div>
              <button
                onClick={() => setIsConsultModalOpen(false)}
                className="text-white/40 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {consultationBooked ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-white">Consultation Confirmed</h4>
                <p className="text-xs text-white/60">
                  Appointment scheduled with <strong>Lt. Col. Dr. Neha Sen (AFMS Senior Gynaecologist)</strong> for today at 16:30. A secure encrypted video link has been sent to your private Sukoon inbox.
                </p>
                <button
                  onClick={() => {
                    setIsConsultModalOpen(false);
                    setConsultationBooked(false);
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-white/70">
                  Consultation is 100% confidential under military medical privilege. No command alerts or duty roster flags will be triggered.
                </p>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white/80">Preferred Mode</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white">
                    <option value="video">Encrypted Secure Video Call</option>
                    <option value="audio">Confidential Telephone Call</option>
                    <option value="chat">Private Encrypted Messaging</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white/80">Reason for Consult</label>
                  <input
                    type="text"
                    placeholder="e.g. Cycle irregularities, high-altitude fatigue, nutrition"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
                <button
                  onClick={() => setConsultationBooked(true)}
                  className="w-full py-2.5 bg-gradient-to-r from-pink-600 to-indigo-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-pink-600/20 hover:brightness-110 transition-all"
                >
                  Confirm Confidential Appointment
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
