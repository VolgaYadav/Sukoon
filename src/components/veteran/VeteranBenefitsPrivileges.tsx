import React, { useState } from 'react';
import {
  Award,
  Building2,
  ShoppingCart,
  Plane,
  Train,
  GraduationCap,
  Home,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  Search,
  FileText,
  PhoneCall,
  Info,
  Car,
  CreditCard,
  X
} from 'lucide-react';

interface BenefitItem {
  id: string;
  category: 'healthcare' | 'csd' | 'travel' | 'education' | 'welfare' | 'jobs';
  title: string;
  tagline: string;
  authority: string;
  eligibility: string;
  privilegeDetails: string[];
  howToAvail: string[];
  keyContacts: string;
  formsCircular: string;
  icon: any;
  badge: string;
}

export const VeteranBenefitsPrivileges: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalBenefit, setActiveModalBenefit] = useState<BenefitItem | null>(null);

  const benefits: BenefitItem[] = [
    {
      id: 'echs',
      category: 'healthcare',
      title: 'ECHS (Ex-Servicemen Contributory Health Scheme)',
      tagline: '100% Comprehensive Cashless Medical Treatment',
      authority: 'Central Organisation ECHS • Ministry of Defence',
      eligibility: 'All retired Armed Forces personnel drawing defence pension and their registered dependents (Spouse & Children).',
      privilegeDetails: [
        'Complete cashless treatment across 450+ polyclinics and 2,500+ top private empanelled hospitals (e.g., Medanta, Apollo, Fortis, Max, Narayana).',
        'Direct admission without prior polyclinic referral during life-threatening medical emergencies, with 100% reimbursement.',
        'Monthly home delivery of chronic prescription medicines for hypertension, diabetes, cardiac conditions, and arthritis.',
        '64KB Smart Card with embedded electronic health records for seamless verification at any Military Hospital nationwide.'
      ],
      howToAvail: [
        'Apply online at echs.gov.in using Service Number, PPO, and discharge book.',
        'Upload dependent family photograph and Aadhaar numbers for 64KB chip cards.',
        'Collect card from parent polyclinic; activate via biometric finger/face validation.'
      ],
      keyContacts: 'Toll-Free 24x7: 1800-114-115 • Email: dgoechs-mod@nic.in',
      formsCircular: 'ECHS 64KB Online Enrollment SOP & Circular 2024 (PDF)',
      icon: Building2,
      badge: '100% Cashless'
    },
    {
      id: 'csd',
      category: 'csd',
      title: 'CSD Canteen & AFD Smart Card Privileges',
      tagline: 'Subsidized Grocery, Liquor Quotas & Vehicle Purchases',
      authority: 'Canteen Stores Department (CSD) • MoD',
      eligibility: 'Retired Officers, JCOs, ORs, and Veer Naris / War Widows possessing valid CSD Smart Card.',
      privilegeDetails: [
        'Rank-wise monthly grocery monetary quota: Officers up to ₹15,000/mo, JCOs ₹10,000/mo, ORs ₹8,000/mo with zero GST markup.',
        'AFD (Against Firm Demand) online portal booking for 4-wheelers (cars) & 2-wheelers with 50% GST rebate, saving ₹1.5L to ₹4.5L on new vehicles.',
        'Entitled liquor quota: Officers 10-14 units/mo, JCOs 6-8 units/mo, ORs 4-5 units/mo.',
        'White goods (LED TVs, ACs, refrigerators, laptops) purchased directly at heavily subsidized institutional prices.'
      ],
      howToAvail: [
        'Register on the official CSD AFD portal (afd.csdindia.gov.in) with your 16-digit chip card number and PPO.',
        'Select vehicle/white-goods model, dealer showroom city, and pay online through SBI gateway.',
        'Collect delivery authorization letter and take instant vehicle delivery from authorized civilian dealership.'
      ],
      keyContacts: 'AFD Helpline: 0120-4699900 • CSD Mumbai HQ: 022-22660440',
      formsCircular: 'CSD AFD Vehicle Entitlement Matrix & Price List (PDF)',
      icon: ShoppingCart,
      badge: '50% GST Rebate'
    },
    {
      id: 'railway',
      category: 'travel',
      title: 'Indian Railways Veteran Travel Concession',
      tagline: 'Up to 75% Fare Concession & Dedicated Quotas',
      authority: 'Ministry of Railways & Indian Armed Forces Welfare',
      eligibility: 'War Widows, Gallantry Awardees (Param Vir Chakra, Maha Vir Chakra, Vir Chakra, Sena Medal), and Disabled Ex-Servicemen.',
      privilegeDetails: [
        '75% ticket concession in 1st AC, 2nd AC, 3rd AC, and Sleeper classes for Gallantry Award recipients and Veer Naris.',
        'Dedicated Defence Quota berths reserved on all Rajdhani, Shatabdi, and Express trains for serving and veteran emergencies.',
        'Free complimentary railway passes for Param Vir Chakra & Ashok Chakra awardees along with one companion for lifetime.',
        'Wheelchair assistance and priority booking counter access at all major divisional railway stations.'
      ],
      howToAvail: [
        'Carry official Gallantry Award certificate or Zila Sainik Board Ex-Serviceman Identity Card.',
        'Book directly at Railway PRS Counters under Defence Concession code or link your card to IRCTC portal profile.'
      ],
      keyContacts: 'Railway Passenger Helpline: 139 • Welfare Directorate: 011-23019888',
      formsCircular: 'Railway Board Commercial Circular on Defence Concessions (PDF)',
      icon: Train,
      badge: 'Up to 75% Off'
    },
    {
      id: 'air',
      category: 'travel',
      title: 'Aviation Air Travel Concessions',
      tagline: '50% Concession on Basic Air Fare',
      authority: 'Air India, Alliance Air & Domestic Airline Partners',
      eligibility: 'All retired Indian Armed Forces personnel, their spouses, dependent children (up to 26 yrs), and Veer Naris.',
      privilegeDetails: [
        '50% discount on basic air fare across all domestic flights of Air India and Alliance Air.',
        'Complimentary additional baggage allowance (up to 10kg extra baggage) on domestic routes.',
        'Priority boarding and lounge assistance for senior veteran war heroes and gallantry awardees.',
        'Special discounted commercial rates provided by private carriers (IndiGo, SpiceJet) under Armed Forces Fare category.'
      ],
      howToAvail: [
        'Book online on airindia.com selecting "Armed Forces" passenger category.',
        'Enter Ex-Servicemen Identity Card number and PPO reference during web check-in.',
        'Present physical ESM Identity Card at the airport check-in counter.'
      ],
      keyContacts: 'Air India Defence Desk: 1860-233-1407',
      formsCircular: 'Ministry of Civil Aviation Defence Fare Guidelines (PDF)',
      icon: Plane,
      badge: '50% Basic Fare'
    },
    {
      id: 'pmss',
      category: 'education',
      title: 'Prime Minister\'s Scholarship Scheme (PMSS)',
      tagline: 'Financial Grants for Dependent Children\'s Higher Education',
      authority: 'Kendriya Sainik Board (KSB) • Department of Ex-Servicemen Welfare',
      eligibility: 'Dependent wards & widows of Ex-Servicemen / Ex-Coast Guard personnel pursuing professional technical degree courses.',
      privilegeDetails: [
        '₹3,000 per month (₹36,000 annually) for girl students directly disbursed into their bank accounts via DBT.',
        '₹2,500 per month (₹30,000 annually) for boy students throughout the entire duration of the course (4 to 5 years).',
        'Applicable to approved professional courses: BE, B.Tech, MBBS, BDS, B.Pharm, MBA, MCA, B.Sc Nursing, B.V.Sc.',
        'Over 5,500 new scholarships awarded every academic year strictly on merit and service category.'
      ],
      howToAvail: [
        'Apply online at ksb.gov.in under PMSS application window (open July to November).',
        'Upload Bonafide Student Certificate from AICTE/UGC recognized college, Class 12 marksheet, and PPO.',
        'Track verification through ZSB and RSB approval pipeline on the KSB dashboard.'
      ],
      keyContacts: 'KSB Helpline: 011-26715250 • Email: secretaryksb@gmail.com',
      formsCircular: 'PMSS Detailed Information Brochure & Eligible Degree List (PDF)',
      icon: GraduationCap,
      badge: '₹36,000 / Year'
    },
    {
      id: 'school_reservation',
      category: 'education',
      title: 'Kendriya Vidyalaya & University Defence Quota',
      tagline: 'Priority-1 School Admissions & Higher Education Seats',
      authority: 'Kendriya Vidyalaya Sangathan (KVS) & State Higher Education Boards',
      eligibility: 'Children and grandchildren of retired defence personnel.',
      privilegeDetails: [
        'Category-1 admission priority in all Kendriya Vidyalayas (KV) across India for children of defence personnel.',
        'Horizontal 5% reservation quota in leading state universities and professional colleges (Engineering, Law, Medicine).',
        'Army Welfare Education Society (AWES) institutes: Reserved seats at Army College of Medical Sciences (ACMS Delhi), Army Institute of Technology (AIT Pune), Army Institute of Law (Mohali).',
        'Subsidized tuition fees and hostel priority for retired personnel wards.'
      ],
      howToAvail: [
        'Obtain Priority Certificate from your local Zila Sainik Welfare Office (ZSB).',
        'Submit online admission under Defence Category Priority-I through KVS Online Admission Portal.'
      ],
      keyContacts: 'KVS Helpline: 011-26858570 • AWES HQ: 011-26151564',
      formsCircular: 'AWES Prospectus & KVS Priority Admission Guidelines (PDF)',
      icon: GraduationCap,
      badge: 'Priority-1 Seats'
    },
    {
      id: 'toll_exemption',
      category: 'travel',
      title: 'National Highways Fastag Toll Tax Exemption',
      tagline: '100% Toll Plaza Exemption across India',
      authority: 'National Highways Authority of India (NHAI) • Ministry of Road Transport',
      eligibility: 'Eligible Armed Forces personnel and Gallantry Award recipients travelling on private vehicles.',
      privilegeDetails: [
        '100% exemption from user fee (toll tax) at all NHAI toll plazas across national expressways and highways.',
        'Zero-balance Exempted Fastag issued directly by IHMCL (Indian Highway Management Company Limited) linked to vehicle registration.',
        'Avoids waiting in toll lanes; RFID scanner automatically clears the barrier without fee deduction.',
        'Applicable for one personal passenger vehicle registered in the name of the veteran.'
      ],
      howToAvail: [
        'Apply online at ihmcl.co.in under "Exempted Fastag Category".',
        'Upload vehicle RC, Zila Sainik Board Identity Card, and Gallantry Award gazette notification.',
        'Fastag delivered via speed post to home address.'
      ],
      keyContacts: 'NHAI Toll Free Helpline: 1033',
      formsCircular: 'NHAI Gazette Notification on Toll Exemption for Defence (PDF)',
      icon: Car,
      badge: '100% Free Toll'
    },
    {
      id: 'sainik_rest_house',
      category: 'welfare',
      title: 'Sainik Rest Houses (SRH) Across India',
      tagline: 'Dignified & Highly Subsidized Accommodation in 300+ Cities',
      authority: 'Kendriya Sainik Board & Rajya Sainik Boards',
      eligibility: 'All retired officers, JCOs, ORs, widows, and their accompanying families.',
      privilegeDetails: [
        'Over 320 Sainik Rest Houses located in state capitals, pilgrimage towns (Haridwar, Varanasi, Tirupati), and hill stations (Shimla, Ooty).',
        'Nominal room charges: ₹150 to ₹350 per night for AC/Non-AC rooms with military canteen dining facilities.',
        'Priority booking during medical treatment visits to Metro Military Hospitals (Delhi, Pune, Lucknow, Kolkata, Mumbai).',
        'Safe, secure, and disciplined cantonment environment.'
      ],
      howToAvail: [
        'Book online via KSB Portal or call the manager of the respective Sainik Rest House in advance.',
        'Show ESM Smart Card upon check-in.'
      ],
      keyContacts: 'KSB Rest House Cell: 011-26715250',
      formsCircular: 'All-India Sainik Rest House Directory with Phone Numbers (PDF)',
      icon: Home,
      badge: '₹150 / Night'
    },
    {
      id: 'lateral_jobs',
      category: 'jobs',
      title: 'Public Sector Bank & PSU Lateral Job Reservation',
      tagline: 'Ex-Servicemen Quota with Age Relaxation up to 50 Years',
      authority: 'Directorate General Resettlement (DGR) & Staff Selection Commission (SSC)',
      eligibility: 'Retired Armed Forces personnel seeking second careers in government & banking sectors.',
      privilegeDetails: [
        '14.5% reservation in Public Sector Banks for Security Officer (Scale II), Junior Associates, and Cashiers.',
        '10% reservation in Group C and 20% in Group D posts in Central Government Ministries and PSUs.',
        'Age relaxation: Actual military service rendered PLUS 3 years deducted from current age (up to age 50).',
        'Pay protection: Previous military basic pay protected when appointed to civilian public sector jobs.'
      ],
      howToAvail: [
        'Register your profile on the DGR Portal (dgrindia.gov.in) with trade proficiency certificate.',
        'Apply against IBPS and SSC Ex-Servicemen notifications mentioning PPO and discharge book number.'
      ],
      keyContacts: 'DGR Employment Directorate: 011-26192350',
      formsCircular: 'DoPT Civil Job Reservation Master Guidelines for ESM (PDF)',
      icon: ShieldCheck,
      badge: 'Pay Protection'
    }
  ];

  const filteredBenefits = benefits.filter(b => {
    const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.authority.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
              VETERANS ENTITLEMENTS DIRECTORY
            </span>
            <span className="text-xs text-slate-400 font-mono">Ministry of Defence • KSB • DGR</span>
          </div>
          <h2 className="text-2xl font-black text-white">Forces Privileges &amp; Benefits Portal</h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Official compilation of all statutory privileges, medical schemes (ECHS), CSD AFD vehicle quotas, travel discounts, children's scholarships, and toll tax exemptions.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => alert('Downloaded Complete Defence Veterans Benefits Compendium 2026 (PDF)')}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs transition-all flex items-center space-x-2 shadow-lg shadow-amber-500/20"
          >
            <Download className="w-4 h-4" />
            <span>Download Master Compendium (PDF)</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#141414] border border-white/10">
        {/* Category Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All Benefits' },
            { id: 'healthcare', label: 'ECHS Healthcare' },
            { id: 'csd', label: 'CSD & Canteen' },
            { id: 'travel', label: 'Travel & Toll' },
            { id: 'education', label: 'Education & PMSS' },
            { id: 'welfare', label: 'Rest Houses' },
            { id: 'jobs', label: 'Bank & Civil Jobs' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search privileges, forms, circulars..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>
      </div>

      {/* Benefits Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBenefits.map(benefit => {
          const Icon = benefit.icon;
          return (
            <div
              key={benefit.id}
              className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {benefit.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-amber-400/90 font-medium mt-0.5">{benefit.tagline}</p>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">{benefit.authority}</p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 text-xs">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">Eligibility</span>
                  <p className="text-[11px] text-slate-300 line-clamp-2">{benefit.eligibility}</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={() => alert(`Downloaded ${benefit.formsCircular}`)}
                  className="text-xs text-slate-400 hover:text-white flex items-center space-x-1"
                  title="Download form"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Forms &amp; Circular</span>
                </button>

                <button
                  onClick={() => setActiveModalBenefit(benefit)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black font-extrabold text-xs transition-all flex items-center space-x-1"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal for Selected Benefit */}
      {activeModalBenefit && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#141414] border border-white/15 rounded-3xl p-6 sm:p-8 space-y-5 animate-scaleIn max-h-[90vh] overflow-y-auto text-white">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {activeModalBenefit.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{activeModalBenefit.authority}</span>
                </div>
                <h3 className="text-xl font-extrabold text-white">{activeModalBenefit.title}</h3>
                <p className="text-xs text-amber-400">{activeModalBenefit.tagline}</p>
              </div>

              <button
                onClick={() => setActiveModalBenefit(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Who is Eligible */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Eligible Beneficiaries</h4>
              <p className="text-xs text-slate-200 leading-relaxed">{activeModalBenefit.eligibility}</p>
            </div>

            {/* Statutory Privileges Granted */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Entitled Privileges &amp; Quotas</h4>
              <div className="space-y-2">
                {activeModalBenefit.privilegeDetails.map((priv, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{priv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step by Step Guide to Avail */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">How to Apply &amp; Avail (Step-by-Step)</h4>
              <div className="space-y-2">
                {activeModalBenefit.howToAvail.map((step, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact & Download links */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-400 text-[11px] block">Helpline &amp; Official Contact</span>
                <span className="text-white font-mono font-semibold">{activeModalBenefit.keyContacts}</span>
              </div>

              <button
                onClick={() => alert(`Downloaded: ${activeModalBenefit.formsCircular}`)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs transition-all flex items-center space-x-1.5 shadow"
              >
                <Download className="w-4 h-4" />
                <span>Download Form (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
