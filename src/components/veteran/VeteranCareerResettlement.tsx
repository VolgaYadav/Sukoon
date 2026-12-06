import React, { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Sparkles,
  TrendingUp,
  Compass,
  CheckCircle2,
  ChevronRight,
  Award,
  BookOpen,
  Building,
  Target,
  ArrowRight,
  FileCheck,
  RefreshCw,
  ExternalLink,
  Laptop
} from 'lucide-react';

interface CareerOption {
  id: string;
  title: string;
  sector: string;
  matchScore: number;
  expectedCtc: string;
  dgrQuota: boolean;
  demandTrend: 'High' | 'Very High' | 'Growing';
  description: string;
  alignedSkills: string[];
  recommendedSteps: string[];
}

interface DegreePathway {
  id: string;
  degreeName: string;
  institution: string;
  duration: string;
  modality: 'Full Time (DGR Sponsored)' | 'Executive Weekend' | 'Online Flexible';
  subsidyFee: string;
  whyTakeThis: string;
  careerOutcomes: string[];
}

export const VeteranCareerResettlement: React.FC = () => {
  // Survey State
  const [hasSurveyed, setHasSurveyed] = useState(true);
  const [educationLevel, setEducationLevel] = useState<string>('graduate_engg');
  const [militaryBranch, setMilitaryBranch] = useState<string>('infantry_ops');
  const [primarySkills, setPrimarySkills] = useState<string[]>([
    'Leadership & Crisis Management',
    'Supply Chain & Fleet Ops',
    'Security Risk Assessment'
  ]);
  const [targetIndustry, setTargetIndustry] = useState<string>('corporate_leadership');
  const [isRecalculating, setIsRecalculating] = useState(false);

  const availableSkills = [
    'Leadership & Crisis Management',
    'Supply Chain & Fleet Ops',
    'Security Risk Assessment',
    'Cyber & Telecommunications',
    'Drone & Radar Systems',
    'Financial Budgeting & Admin',
    'Weapons & Ballistics Training',
    'Legal & Disciplinary Court Affairs'
  ];

  const handleToggleSkill = (skill: string) => {
    if (primarySkills.includes(skill)) {
      if (primarySkills.length > 1) {
        setPrimarySkills(primarySkills.filter(s => s !== skill));
      }
    } else {
      setPrimarySkills([...primarySkills, skill]);
    }
  };

  const handleRunSurvey = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      setIsRecalculating(false);
      setHasSurveyed(true);
    }, 600);
  };

  // Career Recommendations based on survey
  const careerOptions: CareerOption[] = [
    {
      id: 'c1',
      title: 'Chief Security Officer (CSO) & Head of Corporate Resilience',
      sector: 'Corporate & MNCs',
      matchScore: 96,
      expectedCtc: '₹28L - ₹42L / year',
      dgrQuota: false,
      demandTrend: 'Very High',
      description: 'Lead physical and digital enterprise security, crisis management command centers, and business continuity for Global 500 firms.',
      alignedSkills: ['Crisis Management', 'Physical Security Grid', 'Risk Auditing'],
      recommendedSteps: [
        'Complete CPP (Certified Protection Professional) certification via ASIS.',
        'Convert military service record into civilian risk-management portfolio.',
        'Target MNC GCCs (Global Capability Centers) in Gurgaon, Bangalore, and Hyderabad.'
      ]
    },
    {
      id: 'c2',
      title: 'Vice President / Director - Logistics & Supply Chain Operations',
      sector: 'E-Commerce & Supply Chain (Amazon, Flipkart, Tata)',
      matchScore: 93,
      expectedCtc: '₹30L - ₹50L / year',
      dgrQuota: false,
      demandTrend: 'Very High',
      description: 'Manage massive logistics fulfillment centers, large multi-tier ground fleets, and high-precision dispatch timelines honed by military supply lines.',
      alignedSkills: ['Supply Chain & Fleet Ops', 'Large Team Leadership', 'Budgeting'],
      recommendedSteps: [
        'Attend 6-month DGR Executive Management Programme at IIM Ahmedabad / Bangalore.',
        'Gain Lean Six Sigma Green / Black Belt certification.',
        'Leverage DGR campus placement drive with Top 20 e-commerce logistics leaders.'
      ]
    },
    {
      id: 'c3',
      title: 'Public Sector Bank Security Officer (Scale II / III)',
      sector: 'Banking & Financial Sector (SBI, PNB, BoB)',
      matchScore: 90,
      expectedCtc: '₹18L - ₹26L / year (Plus Quarters & Medical)',
      dgrQuota: true,
      demandTrend: 'High',
      description: 'Head regional currency chest security, bank branch surveillance networks, and fire safety compliance with 100% pay protection and civil service perks.',
      alignedSkills: ['Security Protocol', 'Disciplinary Oversight', 'Regulatory Audits'],
      recommendedSteps: [
        'Register for IBPS ESM Lateral Entry Examination (age relaxed up to 50 years).',
        'Avail previous military basic pay protection in PSB salary determination.',
        'Serve with gazetted civilian rank and government pension eligibility.'
      ]
    },
    {
      id: 'c4',
      title: 'Defence Tech & Unmanned Aerial Systems (Drone) Project Director',
      sector: 'Aerospace & Defence Startups (Adani Defence, Solar Industries)',
      matchScore: 88,
      expectedCtc: '₹25L - ₹45L / year',
      dgrQuota: false,
      demandTrend: 'Growing',
      description: 'Guide rapid indigenization (Make in India) of tactical UAVs, anti-drone jammers, and border surveillance sensors bridging Armed Forces trials with engineering teams.',
      alignedSkills: ['Field Doctrine', 'Trial Evaluation', 'Weapons Architecture'],
      recommendedSteps: [
        'Complete DGCA Remote Pilot Instructor Certification.',
        'Advise MoD iDEX (Innovations for Defence Excellence) incubators as Veteran Fellow.',
        'Join venture-backed defence robotics labs in Bengaluru / NCR.'
      ]
    }
  ];

  // Suggested Further Education Degrees & Certifications
  const degreePathways: DegreePathway[] = [
    {
      id: 'd1',
      degreeName: '6-Month Executive Post Graduate Programme in Management (EPGP)',
      institution: 'IIM Ahmedabad / IIM Bangalore / IIM Calcutta / XLRI',
      duration: '6 Months (Full Time On-Campus)',
      modality: 'Full Time (DGR Sponsored)',
      subsidyFee: '100% Government Subsidized by DGR (Pay & Perks Protected)',
      whyTakeThis: 'Specially structured for retiring Armed Forces officers to transition military strategic command into corporate P&L, financial accounting, and organizational leadership.',
      careerOutcomes: [
        'Campus placement CTC range: ₹22L - ₹48L',
        'Direct recruitment into Big 4 Consulting, Private Equity, and Fortune 500 Leadership roles.',
        'Alumni status and network of 4,000+ veteran corporate executives.'
      ]
    },
    {
      id: 'd2',
      degreeName: 'Project Management Professional (PMP)® Credential',
      institution: 'Project Management Institute (PMI) • DGR Resettlement Module',
      duration: '3 Months (Weekend / Hybrid)',
      modality: 'Executive Weekend',
      subsidyFee: '₹12,000 (Subsidized from regular ₹45,000)',
      whyTakeThis: 'Codifies 20+ years of military operation planning into the gold standard civilian project management framework universally recognized across Fortune 500 companies.',
      careerOutcomes: [
        'Qualifies for Senior Program Manager / Agile Director roles.',
        'Preferred for large infrastructure EPC contracts, railway corridors, and tech project execution.',
        'Salary uplift: 22% higher than non-certified peers.'
      ]
    },
    {
      id: 'd3',
      degreeName: 'Certified Information Systems Security Professional (CISSP) / CISM',
      institution: 'National Forensic Sciences University (NFSU) & (ISC)²',
      duration: '4 Months (Evening & Labs)',
      modality: 'Online Flexible',
      subsidyFee: '₹25,000 (DGR Tech Upgradation Grant)',
      whyTakeThis: 'Designed for veterans with Signals, Telecommunications, Radar, and Cyber warfare backgrounds to transition into CISO and Enterprise Cyber Defense architects.',
      careerOutcomes: [
        'High-demand Chief Information Security Officer (CISO) track.',
        'Critical infrastructure protection in banking, cloud hyperscalers, and aerospace.',
        'Global remote consulting opportunities.'
      ]
    },
    {
      id: 'd4',
      degreeName: 'Bachelor of Laws (LL.B.) - Armed Forces & Service Jurisprudence',
      institution: 'Faculty of Law (Delhi University) / ILS Pune / Army Institute of Law',
      duration: '3 Years (Lateral Degree)',
      modality: 'Full Time (DGR Sponsored)',
      subsidyFee: 'Nominal University Fees + KSB Education Grant',
      whyTakeThis: 'Ideal for veterans seeking a fulfilling, high-impact second career advocating for soldiers and retired veterans before the Armed Forces Tribunal (AFT) and High Courts.',
      careerOutcomes: [
        'AFT Advocate handling pension, OROP, disability compensation, and court-martials.',
        'Corporate legal counsel for defence manufacturing firms.',
        'High prestige judicial and arbitration consultancy.'
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
              DIRECTORATE GENERAL RESETTLEMENT (DGR) ENGINE
            </span>
            <span className="text-xs text-slate-400 font-mono">Ministry of Defence • AI Skill Alignment</span>
          </div>
          <h2 className="text-2xl font-black text-white">Career &amp; Resettlement Pathways</h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Survey your military experience and education to uncover the highest-value second-career opportunities, subsidized IIM/IIT executive degrees, and actionable transition roadmaps.
          </p>
        </div>

        <button
          onClick={() => {
            const el = document.getElementById('veteran-survey-panel');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs transition-all flex items-center space-x-2 shadow-lg shadow-amber-500/20 shrink-0"
        >
          <Target className="w-4 h-4" />
          <span>Update Skill Survey</span>
        </button>
      </div>

      {/* Survey & Profiler Section */}
      <div id="veteran-survey-panel" className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Military Skill &amp; Educational Background Survey</h3>
              <p className="text-xs text-slate-400">Customize your inputs to recalculate tailored civilian career avenues</p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
            Profile Strength: 95% Match Ready
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {/* Input 1: Education Level */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Highest Civilian Education</label>
            <select
              value={educationLevel}
              onChange={e => setEducationLevel(e.target.value)}
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
            >
              <option value="intermediate" className="bg-neutral-900">10+2 / Senior Secondary</option>
              <option value="graduate_arts" className="bg-neutral-900">Bachelor's Degree (BA / B.Com / B.Sc)</option>
              <option value="graduate_engg" className="bg-neutral-900">B.Tech / B.E. (Engineering)</option>
              <option value="post_graduate" className="bg-neutral-900">Master's / Post Graduate / M.Tech</option>
              <option value="defence_services_staff_college" className="bg-neutral-900">DSSC / psc / Staff College Graduate</option>
            </select>
          </div>

          {/* Input 2: Military Branch / Arm */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Primary Arm / Service Branch</label>
            <select
              value={militaryBranch}
              onChange={e => setMilitaryBranch(e.target.value)}
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
            >
              <option value="infantry_ops" className="bg-neutral-900">Infantry / Armoured / Combat Arms</option>
              <option value="signals_cyber" className="bg-neutral-900">Corps of Signals / Cyber Warfare</option>
              <option value="asc_logistics" className="bg-neutral-900">Army Service Corps (ASC) / Logistics</option>
              <option value="eme_tech" className="bg-neutral-900">EME (Electrical &amp; Mechanical Engineers)</option>
              <option value="aviation_pilot" className="bg-neutral-900">Army Aviation / IAF Flying Branch</option>
              <option value="capf_police" className="bg-neutral-900">CRPF / BSF / Special Protection Wing</option>
            </select>
          </div>

          {/* Input 3: Target Industry */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Preferred Transition Sector</label>
            <select
              value={targetIndustry}
              onChange={e => setTargetIndustry(e.target.value)}
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
            >
              <option value="corporate_leadership" className="bg-neutral-900">Corporate Management &amp; Consulting</option>
              <option value="supply_chain" className="bg-neutral-900">Supply Chain &amp; Logistics Infrastructure</option>
              <option value="psu_banking" className="bg-neutral-900">Public Sector Banks &amp; Central PSUs</option>
              <option value="defence_tech" className="bg-neutral-900">Defence Tech, Drones &amp; Aerospace</option>
            </select>
          </div>
        </div>

        {/* Skill tags multi-select */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300">Select Core Military Competencies (Click to toggle)</label>
          <div className="flex flex-wrap gap-2">
            {availableSkills.map(skill => {
              const isSelected = primarySkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleToggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                    isSelected
                      ? 'bg-amber-500 text-black shadow-md'
                      : 'bg-white/5 text-slate-400 hover:text-white border border-white/5'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>{skill}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleRunSurvey}
            disabled={isRecalculating}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-extrabold rounded-xl text-xs transition-all flex items-center space-x-2 border border-white/10"
          >
            {isRecalculating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                <span>Re-aligning Neural Pathways...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Recalculate Fit &amp; Suggestions</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Recommended Civilian Career Roles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-amber-400" />
              <span>Feasible Civilian Career Options</span>
            </h3>
            <p className="text-xs text-slate-400">Ranked by algorithm match with military leadership credentials</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {careerOptions.map(option => (
            <div
              key={option.id}
              className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {option.matchScore}% Fit Match
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">
                    {option.expectedCtc}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {option.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium">{option.sector}</p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2">{option.description}</p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">
                    Recommended Pathway Steps
                  </span>
                  {option.recommendedSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                      <span className="text-amber-400 font-mono text-[10px] mt-0.5">0{idx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  DGR Quota: <strong className={option.dgrQuota ? 'text-emerald-400' : 'text-slate-400'}>{option.dgrQuota ? 'Eligible' : 'Direct Lateral'}</strong>
                </span>
                <button
                  onClick={() => alert(`Initiated DGR Resettlement application for: ${option.title}`)}
                  className="px-3.5 py-1.5 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black font-extrabold rounded-xl text-xs transition-all flex items-center space-x-1"
                >
                  <span>Apply via DGR</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Further Education Degrees & Certifications */}
      <div className="space-y-4 pt-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-amber-400" />
            <span>Suggested Further Education Degrees &amp; DGR Programmes</span>
          </h3>
          <p className="text-xs text-slate-400">
            Government subsidized executive degrees at premier institutes (IIMs, IITs, NFSU) to multiply civilian opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {degreePathways.map(deg => (
            <div
              key={deg.id}
              className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {deg.modality}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{deg.duration}</span>
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-white">{deg.degreeName}</h4>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">{deg.institution}</p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2">{deg.whyTakeThis}</p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">
                    Career Outcomes &amp; Salary Uplift
                  </span>
                  {deg.careerOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Fee &amp; Subsidy</span>
                  <span className="text-xs text-emerald-400 font-bold">{deg.subsidyFee}</span>
                </div>

                <button
                  onClick={() => alert(`Submitting DGR Course Sponsorship Nomination for: ${deg.degreeName}`)}
                  className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white font-extrabold rounded-xl text-xs transition-all flex items-center space-x-1"
                >
                  <span>Register via DGR</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
