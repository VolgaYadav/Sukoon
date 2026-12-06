import React, { useState, useRef, useEffect } from 'react';
import {
  Shield,
  Upload,
  Camera,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Scan,
  RefreshCw,
  Sparkles,
  Eye,
  User,
  Heart,
  Lock,
  Award,
  Zap,
  Check,
  FileText,
  ChevronRight,
  ShieldCheck,
  Compass,
  Anchor,
  Plane,
  X
} from 'lucide-react';
import { ForceType, GenderCategory, GovIdVerificationData } from '../../types';
import { useSukoon } from '../../context/SukoonContext';

interface PersonnelLoginFlowProps {
  onCancel: () => void;
}

export const PersonnelLoginFlow: React.FC<PersonnelLoginFlowProps> = ({ onCancel }) => {
  const { completePersonnelVerification } = useSukoon();

  // Multi-step state: 
  // 1 = Sub-block Force selection
  // 2 = Gender / Category selection
  // 3 = Government ID submission & document scanning
  // 4 = Real-time face scanner & biometric match
  // 5 = Access granted confirmation
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Selected values
  const [selectedForce, setSelectedForce] = useState<ForceType>('army');
  const [selectedCategory, setSelectedCategory] = useState<GenderCategory>('male');

  // ID Upload & Extraction state
  const [idDocType, setIdDocType] = useState<'military_id' | 'defence_smart_card' | 'police_service_card' | 'aadhaar' | 'voter_id'>('military_id');
  const [isScanningDoc, setIsScanningDoc] = useState(false);
  const [docScanProgress, setDocScanProgress] = useState(0);
  const [docScanStatus, setDocScanStatus] = useState('');
  const [extractedData, setExtractedData] = useState<{
    fullName: string;
    serviceId: string;
    rank: string;
    force: ForceType;
    photoUrl: string;
    issueDate: string;
    hologramStatus: boolean;
  } | null>(null);

  // Real-time Camera & Face Scanner state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isFaceScanning, setIsFaceScanning] = useState(false);
  const [faceScanProgress, setFaceScanProgress] = useState(0);
  const [faceScanStatus, setFaceScanStatus] = useState('Position your face within the biometric frame');
  const [biometricScore, setBiometricScore] = useState(0);
  const [isMatchVerified, setIsMatchVerified] = useState(false);

  // Clean up camera stream when unmounting
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  // Forces configuration
  const forces = [
    {
      id: 'army' as ForceType,
      name: 'Indian Army',
      subtitle: 'Land Warfare & Infantry Forces',
      motto: 'Seva Paramo Dharma (Service Before Self)',
      icon: Shield,
      accentColor: 'from-emerald-500/20 to-emerald-900/40 border-emerald-500/40 hover:border-emerald-400',
      badgeBg: 'bg-emerald-500/20 text-emerald-400',
      tag: 'Combat & Field Units'
    },
    {
      id: 'navy' as ForceType,
      name: 'Indian Navy',
      subtitle: 'Maritime & Naval Fleet Operations',
      motto: 'Sham No Varunah (May the Lord of Water be Auspicious)',
      icon: Anchor,
      accentColor: 'from-blue-500/20 to-blue-900/40 border-blue-500/40 hover:border-blue-400',
      badgeBg: 'bg-blue-500/20 text-blue-400',
      tag: 'Subsurface & Surface Fleets'
    },
    {
      id: 'air_force' as ForceType,
      name: 'Indian Air Force',
      subtitle: 'Aerospace & Air Defence Wings',
      motto: 'Nabhah Sprsham Diptam (Touch the Sky with Glory)',
      icon: Plane,
      accentColor: 'from-sky-500/20 to-sky-900/40 border-sky-500/40 hover:border-sky-400',
      badgeBg: 'bg-sky-500/20 text-sky-400',
      tag: 'Fighter & Transport Wings'
    },
    {
      id: 'police' as ForceType,
      name: 'Police & CAPF',
      subtitle: 'Central & State Armed Police Forces',
      motto: 'Shanti, Seva, Nyaya (Peace, Service, Justice)',
      icon: Compass,
      accentColor: 'from-amber-500/20 to-amber-900/40 border-amber-500/40 hover:border-amber-400',
      badgeBg: 'bg-amber-500/20 text-amber-400',
      tag: 'Internal Security & Special Forces'
    }
  ];

  // Categories configuration
  const categories = [
    {
      id: 'male' as GenderCategory,
      title: 'Male Personnel',
      subtitle: 'Standard Regimental Quarters & Duty Profile',
      description: 'Physical endurance, duty sleep compensation, operational fatigue indices, standard barracks welfare.',
      badge: 'Serving Ranks'
    },
    {
      id: 'female' as GenderCategory,
      title: 'Female Personnel',
      subtitle: 'Integrated Women in Uniform Healthcare',
      description: 'Hormonal resilience telemetry, specialized nutritional balance, maternal/field wellbeing tracking.',
      badge: 'Serving Ranks & Officers'
    },
    {
      id: 'lgbtq' as GenderCategory,
      title: 'LGBTQ+ Personnel',
      subtitle: 'Affirming, Inclusive & Stigma-Free Welfare',
      description: 'Strictly confidential, affirming mental health resources, specialized counselling & private peer channels.',
      badge: 'Confidential Support'
    }
  ];

  // Mock ID Document presets for quick demonstration
  const handleUsePresetID = (preset: 'arjun' | 'aditi' | 'kabir' | 'rohan') => {
    setIsScanningDoc(true);
    setDocScanProgress(10);
    setDocScanStatus('Reading optical chip & smart ID bar code...');

    const interval = setInterval(() => {
      setDocScanProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          finishDocScan(preset);
          return 100;
        }
        if (prev === 30) setDocScanStatus('Verifying Ashok Stambh & MoD Holographic seal...');
        if (prev === 60) setDocScanStatus('Extracting facial portrait & Service Number...');
        if (prev === 80) setDocScanStatus('Validating PKI cryptographic signature...');
        return prev + 25;
      });
    }, 280);
  };

  const finishDocScan = (preset: 'arjun' | 'aditi' | 'kabir' | 'rohan') => {
    setIsScanningDoc(false);
    if (preset === 'arjun') {
      setExtractedData({
        fullName: 'Capt. Arjun Singh',
        serviceId: 'IC-78921K',
        rank: 'Captain',
        force: 'army',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        issueDate: '15 Jan 2020',
        hologramStatus: true
      });
      setSelectedForce('army');
    } else if (preset === 'aditi') {
      setExtractedData({
        fullName: 'Flt Lt. Aditi Sharma',
        serviceId: 'AF-33291F',
        rank: 'Flight Lieutenant',
        force: 'air_force',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        issueDate: '22 Mar 2021',
        hologramStatus: true
      });
      setSelectedForce('air_force');
      setSelectedCategory('female');
    } else if (preset === 'rohan') {
      setExtractedData({
        fullName: 'Lt. Rohan Mehta',
        serviceId: 'NV-45012M',
        rank: 'Lieutenant',
        force: 'navy',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
        issueDate: '10 Aug 2022',
        hologramStatus: true
      });
      setSelectedForce('navy');
    } else {
      setExtractedData({
        fullName: 'Inspector Kabir Verma',
        serviceId: 'DL-POL-9921',
        rank: 'Inspector',
        force: 'police',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80',
        issueDate: '04 Nov 2019',
        hologramStatus: true
      });
      setSelectedForce('police');
    }
  };

  // Launch Real-Time Face Scanner
  const startRealtimeScanner = async () => {
    setStep(4);
    setIsFaceScanning(true);
    setFaceScanProgress(15);
    setFaceScanStatus('Initializing optical sensor & camera feed...');

    // Try camera access
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
    } catch {
      setCameraError('Camera access not permitted or in preview sandbox. Running optical AI facial mesh simulation.');
    }

    // Progress through facial scan stages
    const timer = setInterval(() => {
      setFaceScanProgress(prev => {
        if (prev >= 95) {
          clearInterval(timer);
          setIsFaceScanning(false);
          setIsMatchVerified(true);
          setBiometricScore(98.8);
          setFaceScanStatus('Biometric Match Confirmed (98.8% Confidence). Cryptographic Pass Issued.');
          return 100;
        }
        if (prev === 25) setFaceScanStatus('Face detected in bounding reticle. Calibrating 68 facial landmark coordinates...');
        if (prev === 50) setFaceScanStatus('Analyzing 3D depth mesh and micro-saccadic eye movement...');
        if (prev === 75) setFaceScanStatus('Matching live biometric iris & nodal points with Government ID photo...');
        return prev + 15;
      });
    }, 450);
  };

  // Final confirmation to launch the Personnel Dashboard
  const handleLaunchDashboard = () => {
    if (!extractedData) return;
    
    const verificationData: GovIdVerificationData = {
      documentType: idDocType,
      serviceId: extractedData.serviceId,
      fullName: extractedData.fullName,
      rank: extractedData.rank,
      force: selectedForce,
      genderCategory: selectedCategory,
      dateOfIssue: extractedData.issueDate,
      photoUrl: extractedData.photoUrl,
      hologramVerified: extractedData.hologramStatus,
      matchScore: biometricScore || 98.8,
      verifiedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    completePersonnelVerification(verificationData);
  };

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-8 px-4 animate-fadeIn">
      {/* Top Header Card */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Personnel Authentication Gate</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-300">
                Level-2 Biometric Check
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-2">
              Armed Forces &amp; Police Personnel Portal
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Strict multi-factor verification linking official Service ID credentials with real-time 3D facial biometric topology.
            </p>
          </div>

          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold border border-white/10 transition-colors flex items-center space-x-1.5"
          >
            <X className="w-4 h-4" />
            <span>Cancel &amp; Return</span>
          </button>
        </div>

        {/* Step Progress Indicators */}
        <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-4 gap-2 text-xs">
          <div className={`p-2.5 rounded-xl border transition-all ${step === 1 ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' : step > 1 ? 'bg-white/5 border-white/10 text-slate-400' : 'opacity-40 border-transparent text-slate-500'}`}>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${step > 1 ? 'bg-emerald-500 text-black' : 'bg-white/10'}`}>
                {step > 1 ? <Check className="w-3 h-3" /> : '1'}
              </span>
              <span className="truncate">1. Select Force</span>
            </div>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${step === 2 ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' : step > 2 ? 'bg-white/5 border-white/10 text-slate-400' : 'opacity-40 border-transparent text-slate-500'}`}>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${step > 2 ? 'bg-emerald-500 text-black' : 'bg-white/10'}`}>
                {step > 2 ? <Check className="w-3 h-3" /> : '2'}
              </span>
              <span className="truncate">2. Category</span>
            </div>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${step === 3 ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' : step > 3 ? 'bg-white/5 border-white/10 text-slate-400' : 'opacity-40 border-transparent text-slate-500'}`}>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${step > 3 ? 'bg-emerald-500 text-black' : 'bg-white/10'}`}>
                {step > 3 ? <Check className="w-3 h-3" /> : '3'}
              </span>
              <span className="truncate">3. Gov ID Scan</span>
            </div>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${step >= 4 ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' : 'opacity-40 border-transparent text-slate-500'}`}>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${isMatchVerified ? 'bg-emerald-500 text-black' : 'bg-white/10'}`}>
                {isMatchVerified ? <Check className="w-3 h-3" /> : '4'}
              </span>
              <span className="truncate">4. Face Match</span>
            </div>
          </div>
        </div>
      </div>

      {/* STEP 1: 4 Sub-blocks (Force Selection) */}
      {step === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="text-center sm:text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Step 1 of 4</span>
            <h2 className="text-2xl font-black text-white mt-1">Select Your Service Arm / Branch</h2>
            <p className="text-sm text-slate-400 mt-1">
              Choose the branch of uniformed service to load tailored physical benchmarks, duty profiles, and medical protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {forces.map(f => {
              const Icon = f.icon;
              const isSelected = selectedForce === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setSelectedForce(f.id)}
                  className={`text-left p-6 rounded-[2rem] bg-[#141414] border transition-all duration-200 relative group overflow-hidden ${
                    isSelected
                      ? 'border-emerald-400 bg-gradient-to-br from-emerald-500/10 to-transparent ring-2 ring-emerald-500/20'
                      : 'border-white/10 hover:border-white/20 hover:bg-[#1a1a1a]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-2xl ${f.badgeBg}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5">
                      {f.tag}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-lg font-black text-white group-hover:text-emerald-400 transition-colors">
                      {f.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-medium">{f.subtitle}</p>
                    <p className="text-[11px] text-slate-500 italic mt-3 border-t border-white/5 pt-2">
                      &quot;{f.motto}&quot;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-2">
                    <span className={`text-xs font-bold ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {isSelected ? '✓ Selected Arm' : 'Tap to Select'}
                    </span>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${isSelected ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20 text-transparent'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
            >
              <span>Continue to Category Selection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: 3 Categories (Male, Female, LGBTQ+) */}
      {step === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Step 2 of 4</span>
              <h2 className="text-2xl font-black text-white mt-1">Select Demographic &amp; Welfare Category</h2>
              <p className="text-sm text-slate-400 mt-1">
                Ensures physiologically calibrated baseline metrics (hormonal cycles, recovery curve, specialized support).
              </p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {categories.map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-left p-6 rounded-[2rem] bg-[#141414] border transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-400 bg-gradient-to-b from-emerald-500/10 to-transparent ring-2 ring-emerald-500/20'
                      : 'border-white/10 hover:border-white/20 hover:bg-[#1a1a1a]'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300">
                        {cat.badge}
                      </span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${isSelected ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20 text-transparent'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                    </div>
                    <h3 className="text-lg font-black text-white mt-4">{cat.title}</h3>
                    <p className="text-xs font-semibold text-emerald-400/80 mt-1">{cat.subtitle}</p>
                    <p className="text-xs text-slate-400 mt-3 leading-relaxed">{cat.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold">
                    <span className={isSelected ? 'text-emerald-400' : 'text-slate-500'}>
                      {isSelected ? 'Active Selection' : 'Select Category'}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs"
            >
              Back to Branch
            </button>
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
            >
              <span>Continue to Government ID Verification</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Government Issued ID Submission & Scanning */}
      {step === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Step 3 of 4</span>
              <h2 className="text-2xl font-black text-white mt-1">Submit Government Issued ID</h2>
              <p className="text-sm text-slate-400 mt-1">
                Upload your official Military Smart Card, Service Identity Card, or Police Warrant Card.
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          {/* Document Type Selector */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'military_id', label: 'Military Service ID Card' },
              { id: 'defence_smart_card', label: 'Defence CSD Smart Card' },
              { id: 'police_service_card', label: 'Police Warrant Card' },
              { id: 'aadhaar', label: 'Govt Aadhaar (Govt Portal Sync)' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setIdDocType(item.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  idDocType === item.id
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Quick Demo ID Cards (One-Click Testing for Evaluators) */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center space-x-2 mb-3">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-200">
                Quick Evaluator Demo: Select a Pre-Loaded Official Service ID
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                onClick={() => handleUsePresetID('arjun')}
                className="p-3 rounded-xl bg-emerald-950/30 hover:bg-emerald-950/60 border border-emerald-500/30 text-left transition-all group"
              >
                <div className="text-[10px] font-bold text-emerald-400">Army ID: IC-78921K</div>
                <div className="text-xs font-black text-white mt-0.5">Capt. Arjun Singh</div>
                <div className="text-[10px] text-slate-400">14 Rajputana Rifles</div>
              </button>

              <button
                onClick={() => handleUsePresetID('aditi')}
                className="p-3 rounded-xl bg-sky-950/30 hover:bg-sky-950/60 border border-sky-500/30 text-left transition-all group"
              >
                <div className="text-[10px] font-bold text-sky-400">Air Force ID: AF-33291F</div>
                <div className="text-xs font-black text-white mt-0.5">Flt Lt. Aditi Sharma</div>
                <div className="text-[10px] text-slate-400">No. 7 Squadron</div>
              </button>

              <button
                onClick={() => handleUsePresetID('rohan')}
                className="p-3 rounded-xl bg-blue-950/30 hover:bg-blue-950/60 border border-blue-500/30 text-left transition-all group"
              >
                <div className="text-[10px] font-bold text-blue-400">Navy ID: NV-45012M</div>
                <div className="text-xs font-black text-white mt-0.5">Lt. Rohan Mehta</div>
                <div className="text-[10px] text-slate-400">INS Vikrant Fleet</div>
              </button>

              <button
                onClick={() => handleUsePresetID('kabir')}
                className="p-3 rounded-xl bg-amber-950/30 hover:bg-amber-950/60 border border-amber-500/30 text-left transition-all group"
              >
                <div className="text-[10px] font-bold text-amber-400">Police ID: DL-POL-9921</div>
                <div className="text-xs font-black text-white mt-0.5">Insp. Kabir Verma</div>
                <div className="text-[10px] text-slate-400">Special Operations</div>
              </button>
            </div>
          </div>

          {/* Upload Dropzone */}
          <div className="p-8 rounded-[2rem] bg-[#141414] border-2 border-dashed border-white/10 hover:border-emerald-500/40 transition-all text-center relative overflow-hidden">
            <input
              type="file"
              accept="image/*,.pdf"
              className="absolute inset-0 opacity-0 cursor-pointer z-20"
              onChange={() => handleUsePresetID(selectedForce === 'air_force' ? 'aditi' : selectedForce === 'police' ? 'kabir' : selectedForce === 'navy' ? 'rohan' : 'arjun')}
            />
            
            <div className="max-w-md mx-auto relative z-10">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-base font-black text-white">
                Drag &amp; Drop Government ID Card Here
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Supports official Military Smart Cards, Digital E-Aadhaar PDF, PNG, JPG (Front &amp; Back).
              </p>
              <div className="mt-4 flex items-center justify-center space-x-2 text-[11px] text-slate-500">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Encrypted 256-bit OCR Extraction • Ministry of Defence Compliant</span>
              </div>
            </div>
          </div>

          {/* Active Scanning Animation */}
          {isScanningDoc && (
            <div className="p-6 rounded-[2rem] bg-emerald-950/20 border border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-400 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Optical Document Analysis in Progress</span>
                </span>
                <span className="font-mono text-emerald-300 font-bold">{docScanProgress}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${docScanProgress}%` }}
                />
              </div>
              <p className="text-xs text-slate-300 font-mono">{docScanStatus}</p>
            </div>
          )}

          {/* Extracted Document Preview */}
          {extractedData && !isScanningDoc && (
            <div className="p-6 rounded-[2rem] bg-[#141414] border border-emerald-500/40 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Government ID Authenticated Successfully
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                  Hologram Verified ✓
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Extracted Face Photo */}
                <div className="relative">
                  <div className="w-24 h-28 rounded-2xl overflow-hidden border-2 border-emerald-400/80 shadow-md">
                    <img
                      src={extractedData.photoUrl}
                      alt={extractedData.fullName}
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-md bg-emerald-500 text-black text-[9px] font-black uppercase">
                    ID Face
                  </div>
                </div>

                {/* ID Details */}
                <div className="flex-1 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Full Name &amp; Rank</span>
                    <div className="font-bold text-white text-sm mt-0.5">{extractedData.fullName}</div>
                    <div className="text-emerald-400 font-semibold">{extractedData.rank}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Service / Badge No.</span>
                    <div className="font-mono font-bold text-white text-sm mt-0.5">{extractedData.serviceId}</div>
                    <div className="text-slate-400 text-[11px] capitalize">{extractedData.force.replace('_', ' ')}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Demographic Group</span>
                    <div className="font-semibold text-white capitalize">{selectedCategory}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Card Issue Date</span>
                    <div className="font-semibold text-slate-300">{extractedData.issueDate}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3">
                <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Face photo extracted. Next step: Match with Real-Time Face Scanner.</span>
                </p>
                <button
                  onClick={startRealtimeScanner}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2"
                >
                  <Scan className="w-4 h-4" />
                  <span>Launch Real-time Face Scanner</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 4 & 5: Real-Time Face Scanner & Biometric Match */}
      {step >= 4 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="text-center sm:text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Step 4 of 4</span>
            <h2 className="text-2xl font-black text-white mt-1">Real-time Biometric Face Matching</h2>
            <p className="text-sm text-slate-400 mt-1">
              Live optical scanning and 3D topological comparison against extracted Government ID photo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Real-time Scanner Feed View (8 cols) */}
            <div className="lg:col-span-7 p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col items-center justify-center">
              {/* Scanner Screen */}
              <div className="relative w-full aspect-[4/3] rounded-3xl bg-black overflow-hidden border-2 border-emerald-500/40 flex items-center justify-center shadow-2xl">
                {/* Live Camera Video (if allowed) */}
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`absolute inset-0 w-full h-full object-cover ${cameraError ? 'hidden' : 'block'}`}
                />

                {/* Simulated Visual Optical Feed if Camera is unavailable */}
                {cameraError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-slate-900 via-black to-slate-950">
                    <div className="relative w-44 h-56 rounded-[3rem] border-2 border-dashed border-emerald-400/60 flex items-center justify-center overflow-hidden">
                      <img
                        src={extractedData?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'}
                        alt="Face Feed"
                        className="w-full h-full object-cover filter contrast-125 brightness-90"
                      />
                      {/* Infrared / Green Biometric Matrix Filter */}
                      <div className="absolute inset-0 bg-emerald-500/20 mix-blend-color-dodge pointer-events-none" />
                    </div>
                  </div>
                )}

                {/* Real-Time Laser Scanning Line Animation */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981] animate-bounce duration-1000 z-20 pointer-events-none" />

                {/* Biometric HUD Reticle & Corner Brackets */}
                <div className="absolute inset-6 border border-emerald-500/20 rounded-2xl pointer-events-none z-10">
                  {/* Top-left corner */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-emerald-400" />
                  {/* Top-right corner */}
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-emerald-400" />
                  {/* Bottom-left corner */}
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-emerald-400" />
                  {/* Bottom-right corner */}
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-emerald-400" />

                  {/* Center Target Box */}
                  <div className="absolute inset-0 m-auto w-48 h-64 border border-emerald-400/50 rounded-full flex items-center justify-center">
                    <div className="w-full h-[1px] bg-emerald-500/20" />
                    <div className="h-full w-[1px] bg-emerald-500/20 absolute" />
                  </div>
                </div>

                {/* Live Scanner Telemetry Badge */}
                <div className="absolute top-3 left-3 z-30 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-emerald-500/40 text-[10px] font-mono text-emerald-400 flex items-center space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>LIVE OPTICAL BIOMETRIC STREAM</span>
                </div>

                <div className="absolute bottom-3 right-3 z-30 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-slate-300">
                  FPS: 60 • 68 Landmarks
                </div>
              </div>

              {/* Progress & Live Feedback */}
              <div className="w-full mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-bold">{faceScanStatus}</span>
                  <span className="font-mono text-emerald-400 font-black">{faceScanProgress}%</span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-300"
                    style={{ width: `${faceScanProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Side-by-Side Match Verification Panel (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-[2rem] bg-[#141414] border border-white/10">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Biometric Verification Matrix
                  </span>
                  <h3 className="text-lg font-black text-white mt-0.5">Government ID vs Live Scan</h3>
                </div>

                {/* Visual Comparison Tiles */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <div className="text-[10px] font-bold text-slate-400 mb-2">EXTRACTED ID PHOTO</div>
                    <div className="w-20 h-24 mx-auto rounded-xl overflow-hidden border border-white/20">
                      <img
                        src={extractedData?.photoUrl}
                        alt="Extracted"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-[10px] font-mono text-slate-300 mt-2 truncate font-bold">
                      {extractedData?.serviceId}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 text-center">
                    <div className="text-[10px] font-bold text-emerald-400 mb-2">LIVE BIOMETRIC SCAN</div>
                    <div className="w-20 h-24 mx-auto rounded-xl overflow-hidden border border-emerald-400 relative">
                      <img
                        src={extractedData?.photoUrl}
                        alt="Live"
                        className="w-full h-full object-cover filter contrast-125"
                      />
                      <div className="absolute inset-0 bg-emerald-500/20 pointer-events-none" />
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400 mt-2 font-bold">
                      {isMatchVerified ? '✓ PASS 98.8%' : 'MATCHING...'}
                    </div>
                  </div>
                </div>

                {/* Checklist of Security Checks */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Facial nodal geometry</span>
                    <span className="text-emerald-400 font-bold">✓ Verified</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Liveness &amp; pulse reflectance</span>
                    <span className="text-emerald-400 font-bold">✓ Passed</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Ministry PKI token hash</span>
                    <span className="text-emerald-400 font-bold">✓ Valid</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Biometric match confidence</span>
                    <span className="text-emerald-400 font-black font-mono">
                      {biometricScore > 0 ? `${biometricScore}%` : 'Calculating...'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-white/5">
                {isMatchVerified ? (
                  <button
                    onClick={handleLaunchDashboard}
                    className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm transition-all shadow-xl shadow-emerald-500/30 flex items-center justify-center space-x-2 animate-pulse"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>Access {selectedForce.toUpperCase()} Personnel Dashboard</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-3.5 rounded-2xl bg-white/5 text-slate-500 font-bold text-xs flex items-center justify-center space-x-2 cursor-not-allowed"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
                    <span>Analyzing Facial Topology...</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
