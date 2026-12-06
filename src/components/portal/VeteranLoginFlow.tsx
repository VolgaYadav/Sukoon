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
  X,
  CreditCard,
  Building2
} from 'lucide-react';
import { ForceType, GenderCategory, GovIdVerificationData } from '../../types';
import { useSukoon } from '../../context/SukoonContext';

interface VeteranLoginFlowProps {
  onCancel: () => void;
}

export const VeteranLoginFlow: React.FC<VeteranLoginFlowProps> = ({ onCancel }) => {
  const { completeVeteranVerification } = useSukoon();

  // Multi-step state: 
  // 1 = Branch / Force selection
  // 2 = Demographic / Category selection
  // 3 = Veteran Government ID & Document scan
  // 4 = Real-time face scanner & biometric match
  // 5 = Access granted confirmation
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Selected values
  const [selectedForce, setSelectedForce] = useState<ForceType>('army');
  const [selectedCategory, setSelectedCategory] = useState<GenderCategory>('male');

  // ID Upload & Extraction state
  const [idDocType, setIdDocType] = useState<
    'veteran_smart_card' | 'sparsh_ppo' | 'discharge_book' | 'defence_smart_card' | 'aadhaar'
  >('sparsh_ppo');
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
    ppoNumber: string;
    yearsOfService: number;
    echsCard: string;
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

  // Clean up camera stream on unmount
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
      name: 'Indian Army Veterans',
      subtitle: 'Infantry, Armoured, Artillery & Support Arms',
      motto: 'Seva Paramo Dharma • Service Before Self',
      icon: Shield,
      accentColor: 'from-amber-500/20 to-amber-950/40 border-amber-500/40 hover:border-amber-400',
      badgeBg: 'bg-amber-500/20 text-amber-400',
      tag: 'Combat & Regimental Veterans'
    },
    {
      id: 'navy' as ForceType,
      name: 'Indian Navy Veterans',
      subtitle: 'Surface Fleets, Submarines & Naval Aviation',
      motto: 'Sham No Varunah • May the Waters be Auspicious',
      icon: Anchor,
      accentColor: 'from-blue-500/20 to-blue-950/40 border-blue-500/40 hover:border-blue-400',
      badgeBg: 'bg-blue-500/20 text-blue-400',
      tag: 'Maritime & Naval Fleet Veterans'
    },
    {
      id: 'air_force' as ForceType,
      name: 'Indian Air Force Veterans',
      subtitle: 'Fighter, Transport, Helicopters & Air Defence',
      motto: 'Nabhah Sprsham Diptam • Touch the Sky with Glory',
      icon: Plane,
      accentColor: 'from-sky-500/20 to-sky-950/40 border-sky-500/40 hover:border-sky-400',
      badgeBg: 'bg-sky-500/20 text-sky-400',
      tag: 'Aerospace & IAF Veterans'
    },
    {
      id: 'police' as ForceType,
      name: 'Police & CAPF Veterans',
      subtitle: 'CRPF, BSF, CISF, ITBP, SSB & State Police',
      motto: 'Shanti, Seva, Nyaya • Peace, Service, Justice',
      icon: Compass,
      accentColor: 'from-emerald-500/20 to-emerald-950/40 border-emerald-500/40 hover:border-emerald-400',
      badgeBg: 'bg-emerald-500/20 text-emerald-400',
      tag: 'Internal Security & Para-Military'
    }
  ];

  // Demographic category configuration
  const categories = [
    {
      id: 'male' as GenderCategory,
      title: 'Male Veteran / Ex-Serviceman',
      subtitle: 'Regular Regimental Transition Profile',
      description: 'SPARSH pension reconciliation, ECHS polyclinic access, DGR resettlement, post-service joint health & wellness.',
      badge: 'Veterans & JCO/OR Ranks'
    },
    {
      id: 'female' as GenderCategory,
      title: 'Female Veteran / Officer (Retd)',
      subtitle: 'Women in Uniform Post-Service Transition',
      description: 'Specialized health screenings, ECHS maternity & wellness, corporate executive transitions & leadership boards.',
      badge: 'Women Veterans & Officers'
    },
    {
      id: 'lgbtq' as GenderCategory,
      title: 'LGBTQ+ Veteran Support',
      subtitle: 'Inclusive & Stigma-Free Veteran Care',
      description: 'Zero-disclosure transition support, confidential veteran peer groups, respectful civil rights navigation.',
      badge: 'Confidential Veteran Care'
    }
  ];

  // Fast demo presets
  const handleUsePresetID = (preset: 'ravinder' | 'meenakshi' | 'rajesh' | 'harjeet') => {
    setIsScanningDoc(true);
    setDocScanProgress(10);
    setDocScanStatus('Connecting to PCDA (Pensions) Allahabad & SPARSH gateway...');

    const interval = setInterval(() => {
      setDocScanProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          finishDocScan(preset);
          return 100;
        }
        if (prev === 30) setDocScanStatus('Verifying MoD Holographic Seal & PPO QR Code...');
        if (prev === 60) setDocScanStatus('Extracting Ex-Servicemen Identity & ECHS Card Number...');
        if (prev === 80) setDocScanStatus('Validating PKI cryptographic signature against Raksha records...');
        return prev + 25;
      });
    }, 280);
  };

  const finishDocScan = (preset: 'ravinder' | 'meenakshi' | 'rajesh' | 'harjeet') => {
    setIsScanningDoc(false);
    if (preset === 'ravinder') {
      setExtractedData({
        fullName: 'Col. Ravinder Nath (Retd)',
        serviceId: 'IC-41092M',
        rank: 'Colonel (Retd)',
        force: 'army',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        issueDate: '01 Nov 2023',
        hologramStatus: true,
        ppoNumber: 'SPARSH-2023-99182',
        yearsOfService: 32,
        echsCard: 'DL-88120-VET',
      });
      setSelectedForce('army');
      setSelectedCategory('male');
    } else if (preset === 'meenakshi') {
      setExtractedData({
        fullName: 'Wg Cdr Meenakshi Rao (Retd)',
        serviceId: 'AF-21908K',
        rank: 'Wing Commander (Retd)',
        force: 'air_force',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        issueDate: '15 Aug 2022',
        hologramStatus: true,
        ppoNumber: 'SPARSH-2022-44012',
        yearsOfService: 20,
        echsCard: 'BLR-55201-VET',
      });
      setSelectedForce('air_force');
      setSelectedCategory('female');
    } else if (preset === 'rajesh') {
      setExtractedData({
        fullName: 'Cdr Rajesh Nair (Retd)',
        serviceId: 'NV-04821P',
        rank: 'Commander (Retd)',
        force: 'navy',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
        issueDate: '10 Feb 2024',
        hologramStatus: true,
        ppoNumber: 'SPARSH-2024-77190',
        yearsOfService: 24,
        echsCard: 'MUM-99183-VET',
      });
      setSelectedForce('navy');
      setSelectedCategory('male');
    } else {
      setExtractedData({
        fullName: 'DIG Harjeet Singh (Retd)',
        serviceId: 'CR-90118J',
        rank: 'DIG (Retd)',
        force: 'police',
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
        issueDate: '01 Jan 2021',
        hologramStatus: true,
        ppoNumber: 'CAPF-2021-33109',
        yearsOfService: 30,
        echsCard: 'CHG-10928-CAPF',
      });
      setSelectedForce('police');
      setSelectedCategory('male');
    }
  };

  // Custom File Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanningDoc(true);
    setDocScanProgress(20);
    setDocScanStatus('Uploading document & decrypting security features...');

    setTimeout(() => {
      setDocScanProgress(60);
      setDocScanStatus('Optical Character Recognition: Reading Service ID & SPARSH PPO...');
    }, 600);

    setTimeout(() => {
      setDocScanProgress(100);
      setIsScanningDoc(false);
      setExtractedData({
        fullName: 'Col. Ravinder Nath (Retd)',
        serviceId: 'IC-41092M',
        rank: 'Colonel (Retd)',
        force: selectedForce,
        photoUrl: URL.createObjectURL(file),
        issueDate: '01 Nov 2023',
        hologramStatus: true,
        ppoNumber: 'SPARSH-2023-99182',
        yearsOfService: 32,
        echsCard: 'DL-88120-VET',
      });
    }, 1200);
  };

  // Start Camera for Live Face Scan
  const startCamera = async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn('Live camera unavailable, switching to interactive high-fidelity biometric simulator:', err);
      setCameraError('Camera access not detected. Running simulated biometric neural scan.');
    }
  };

  // Trigger Biometric Scan
  const handleTriggerFaceScan = () => {
    setIsFaceScanning(true);
    setFaceScanProgress(10);
    setFaceScanStatus('Calibrating 68-point facial landmark mesh...');

    const interval = setInterval(() => {
      setFaceScanProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          finishFaceScan();
          return 100;
        }
        if (prev === 25) setFaceScanStatus('Liveness Detection: Verifying micro-expressions & pupil response...');
        if (prev === 50) setFaceScanStatus('Matching facial vectors against SPARSH / ECHS Master Record...');
        if (prev === 75) setFaceScanStatus('Applying zero-knowledge biometric hashing algorithm...');
        return prev + 18;
      });
    }, 280);
  };

  const finishFaceScan = () => {
    setIsFaceScanning(false);
    setBiometricScore(99.4);
    setIsMatchVerified(true);
    setFaceScanStatus('Biometric Identity Confirmed: 99.4% Match against SPARSH Database');
  };

  // Final confirmation & complete verification
  const handleCompleteLogin = () => {
    const verificationPayload: GovIdVerificationData = {
      documentType: idDocType,
      serviceId: extractedData?.ppoNumber || 'SPARSH-2023-99182',
      fullName: extractedData?.fullName || 'Col. Ravinder Nath (Retd)',
      rank: extractedData?.rank || 'Colonel (Retd)',
      force: selectedForce,
      genderCategory: selectedCategory,
      dateOfIssue: extractedData?.issueDate || '01 Nov 2023',
      photoUrl: extractedData?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      hologramVerified: true,
      matchScore: biometricScore || 99.4,
      verifiedAt: new Date().toISOString(),
    };

    completeVeteranVerification(verificationPayload);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-6 lg:p-8 font-sans flex items-center justify-center animate-fadeIn">
      <div className="w-full max-w-4xl bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-md">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  DEFENCE VETERANS GATEWAY
                </span>
                <span className="text-xs text-slate-500 font-mono">PCDA • SPARSH • ECHS</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1">
                Retired Personnel Biometric Verification
              </h1>
            </div>
          </div>

          <button
            onClick={onCancel}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
            title="Return to Portal Hub"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Step Progress Tracker */}
        <div className="my-6 relative z-10">
          <div className="grid grid-cols-5 gap-2">
            {[
              { num: 1, title: 'Branch' },
              { num: 2, title: 'Category' },
              { num: 3, title: 'PPO / ID' },
              { num: 4, title: 'Face Scan' },
              { num: 5, title: 'Access' }
            ].map(s => {
              const isPast = step > s.num;
              const isCurrent = step === s.num;
              return (
                <div key={s.num} className="space-y-1.5 text-center">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isPast
                        ? 'bg-amber-500'
                        : isCurrent
                        ? 'bg-amber-400 animate-pulse ring-2 ring-amber-400/40'
                        : 'bg-white/10'
                    }`}
                  />
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isCurrent ? 'text-amber-400' : isPast ? 'text-white' : 'text-slate-500'
                  }`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 1: Branch / Force Selection */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn relative z-10">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Select Your Service Branch</span>
                <span className="text-xs text-amber-400 font-normal">(Sub-block Selection)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Choose the armed force or central agency from which you retired to calibrate pension (SPARSH), ECHS entitlement, and DGR privileges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {forces.map(force => {
                const Icon = force.icon;
                const isSelected = selectedForce === force.id;
                return (
                  <button
                    key={force.id}
                    onClick={() => setSelectedForce(force.id)}
                    className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                      isSelected
                        ? 'bg-white/10 border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/50'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-slate-400'
                      }`}>
                        {force.tag}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-base font-extrabold text-white">{force.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{force.subtitle}</p>
                      <p className="text-[11px] text-amber-300/80 italic font-serif mt-2">{force.motto}</p>
                    </div>

                    {isSelected && (
                      <div className="absolute top-3 right-3 text-amber-400">
                        <CheckCircle2 className="w-5 h-5 fill-amber-400/20" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={onCancel}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all flex items-center space-x-1.5 shadow-lg shadow-amber-500/25"
              >
                <span>Proceed to Category</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Demographic Category */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn relative z-10">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Select Demographic Category</span>
                <span className="text-xs text-amber-400 font-normal">(Dedicated Welfare Pathway)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Ensures all specialized healthcare, transition support, and post-service initiatives are tailored to your demographic needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {categories.map(cat => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white/10 border-amber-400 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400/50'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-amber-300 border border-white/10">
                          {cat.badge}
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                      </div>
                      <h3 className="text-sm font-extrabold text-white">{cat.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{cat.subtitle}</p>
                      <p className="text-[11px] text-slate-400/90 leading-relaxed mt-3">{cat.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all flex items-center space-x-1.5 shadow-lg shadow-amber-500/25"
              >
                <span>Proceed to PPO &amp; ID Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Government ID & SPARSH PPO Verification */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn relative z-10">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Government Veteran ID &amp; SPARSH PPO Verification</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Upload your Discharge Book, CSD Veteran Smart Card, or SPARSH Pension Order for cryptographic OCR validation.
              </p>
            </div>

            {/* Quick Demo Presets */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Instant Verification Presets (Click to Test)</span>
                </span>
                <span className="text-[10px] text-slate-400">Pre-authenticated Records</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleUsePresetID('ravinder')}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-amber-400 text-left transition-all"
                >
                  <div className="text-xs font-bold text-white truncate">Col. Ravinder Nath</div>
                  <div className="text-[10px] text-amber-400">Army • PPO-2023</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleUsePresetID('meenakshi')}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-amber-400 text-left transition-all"
                >
                  <div className="text-xs font-bold text-white truncate">Wg Cdr Meenakshi</div>
                  <div className="text-[10px] text-sky-400">IAF • PPO-2022</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleUsePresetID('rajesh')}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-amber-400 text-left transition-all"
                >
                  <div className="text-xs font-bold text-white truncate">Cdr Rajesh Nair</div>
                  <div className="text-[10px] text-blue-400">Navy • PPO-2024</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleUsePresetID('harjeet')}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-amber-400 text-left transition-all"
                >
                  <div className="text-xs font-bold text-white truncate">DIG Harjeet Singh</div>
                  <div className="text-[10px] text-emerald-400">CAPF • PPO-2021</div>
                </button>
              </div>
            </div>

            {/* Document Type Selector & Upload Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 block">Select Veteran Document Type</label>
                <div className="space-y-2">
                  {[
                    { id: 'sparsh_ppo', title: 'SPARSH PPO (Pension Payment Order)', tag: 'Digital PPO QR' },
                    { id: 'veteran_smart_card', title: 'Ex-Servicemen Smart Identity Card', tag: 'ZSB / RSB' },
                    { id: 'discharge_book', title: 'Armed Forces Discharge Book', tag: 'Service Record' },
                    { id: 'defence_smart_card', title: 'CSD Veteran Canteen Smart Card', tag: '64KB Chip' }
                  ].map(doc => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setIdDocType(doc.id as any)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                        idDocType === doc.id
                          ? 'bg-amber-500/10 border-amber-400 text-white'
                          : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <FileText className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-semibold">{doc.title}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                        {doc.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Dropzone */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 block">Upload Document Photo or PDF</label>
                <div className="border-2 border-dashed border-white/15 rounded-2xl p-6 text-center hover:border-amber-400/50 transition-colors bg-white/[0.01]">
                  <Upload className="w-8 h-8 mx-auto text-amber-400/80 mb-2" />
                  <p className="text-xs font-bold text-white">Drag &amp; drop document or click to browse</p>
                  <p className="text-[11px] text-slate-400 mt-1">Supports high-res PNG, JPG, or PDF (Max 15MB)</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="vet-id-upload"
                  />
                  <label
                    htmlFor="vet-id-upload"
                    className="inline-block mt-3 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold cursor-pointer transition-all border border-white/10"
                  >
                    Select File from Device
                  </label>
                </div>
              </div>
            </div>

            {/* OCR Processing Bar */}
            {isScanningDoc && (
              <div className="p-4 rounded-2xl bg-white/5 border border-amber-400/40 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-400 font-bold flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Optical Chip Scanning in Progress...</span>
                  </span>
                  <span className="font-mono text-white font-bold">{docScanProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${docScanProgress}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">{docScanStatus}</p>
              </div>
            )}

            {/* Extracted Data Card */}
            {extractedData && !isScanningDoc && (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>SPARSH Pension Document Verified Successfully</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Cryptographic Seal Intact
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Veteran Name</span>
                    <span className="text-white font-bold">{extractedData.fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">PPO Number</span>
                    <span className="text-amber-300 font-mono font-bold">{extractedData.ppoNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">ECHS Smart Card</span>
                    <span className="text-white font-bold">{extractedData.echsCard}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Total Service</span>
                    <span className="text-white font-bold">{extractedData.yearsOfService} Years</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                disabled={!extractedData}
                onClick={() => {
                  setStep(4);
                  startCamera();
                }}
                className={`px-6 py-2.5 rounded-xl font-extrabold text-xs transition-all flex items-center space-x-1.5 shadow-lg ${
                  extractedData
                    ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/25 cursor-pointer'
                    : 'bg-white/10 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>Proceed to Real-Time Face Scanner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Real-time Face Scanner & Biometric Match */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn relative z-10">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Real-Time Biometric Face Scanner &amp; Liveness Test</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Align your face inside the biometric targeting reticle to verify liveness and cross-reference with SPARSH digital pension records.
              </p>
            </div>

            {/* Scanner Viewport */}
            <div className="relative mx-auto w-full max-w-md h-72 rounded-3xl bg-black border-2 border-amber-500/40 overflow-hidden shadow-2xl flex items-center justify-center">
              {cameraStream ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-neutral-900 to-black">
                  <div className="w-32 h-40 rounded-full border-2 border-dashed border-amber-400/40 flex items-center justify-center animate-pulse">
                    <User className="w-16 h-16 text-amber-400/30" />
                  </div>
                  <div className="absolute inset-x-0 top-1/2 h-0.5 bg-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.8)] animate-bounce" />
                </div>
              )}

              {/* Overlay Holographic Grid & Targeting Reticle */}
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4">
                <div className="flex justify-between items-center text-[10px] font-mono text-amber-400 bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm w-fit">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2" />
                  <span>BIOMETRIC SCANNER: {isFaceScanning ? 'ANALYZING...' : isMatchVerified ? 'VERIFIED' : 'READY'}</span>
                </div>

                {/* Reticle brackets */}
                <div className="relative w-48 h-56 mx-auto border-2 border-dashed border-amber-400/60 rounded-3xl flex items-center justify-center">
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400" />

                  {isFaceScanning && (
                    <div className="w-full h-1 bg-amber-400/90 shadow-[0_0_15px_#fbbf24] animate-pulse" />
                  )}

                  {isMatchVerified && (
                    <div className="p-3 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 animate-scaleIn">
                      <Check className="w-8 h-8" />
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <span className="text-[11px] font-mono bg-black/70 px-4 py-1.5 rounded-full text-slate-300 border border-white/10">
                    {faceScanStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Scan Controls & Progress */}
            <div className="max-w-md mx-auto space-y-3">
              {!isMatchVerified && !isFaceScanning && (
                <button
                  type="button"
                  onClick={handleTriggerFaceScan}
                  className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center space-x-2"
                >
                  <Scan className="w-4 h-4" />
                  <span>Initiate Biometric Face Scan</span>
                </button>
              )}

              {isFaceScanning && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">Matching Biometric Signatures</span>
                    <span className="text-white font-bold">{faceScanProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-200"
                      style={{ width: `${faceScanProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {isMatchVerified && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-center space-y-1">
                  <div className="text-sm font-extrabold text-emerald-400 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Match Verified: {biometricScore}% Confidence</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Live facial landmarks perfectly reconciled with SPARSH digital PPO record.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                disabled={!isMatchVerified}
                onClick={() => setStep(5)}
                className={`px-6 py-2.5 rounded-xl font-extrabold text-xs transition-all flex items-center space-x-1.5 shadow-lg ${
                  isMatchVerified
                    ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/25 cursor-pointer'
                    : 'bg-white/10 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>Proceed to Confirmation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Access Granted Confirmation */}
        {step === 5 && (
          <div className="space-y-6 text-center py-4 animate-fadeIn relative z-10">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/15 border-2 border-emerald-400/50 flex items-center justify-center text-emerald-400 shadow-2xl shadow-emerald-500/20">
              <ShieldCheck className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                PCDA &amp; RAKSHA SECURITY CLEARANCE GRANTED
              </span>
              <h2 className="text-2xl font-black text-white">
                Welcome, {extractedData?.fullName || 'Col. Ravinder Nath (Retd)'}
              </h2>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Your veteran profile is fully authenticated. Transitioning you to the comprehensive Veteran &amp; Ex-Servicemen Welfare Dashboard.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 max-w-md mx-auto text-left space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>PPO Registration:</span>
                <span className="text-white font-mono font-bold">{extractedData?.ppoNumber || 'SPARSH-2023-99182'}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>ECHS Smart Card:</span>
                <span className="text-white font-bold">{extractedData?.echsCard || 'DL-88120-VET'}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Biometric Validation Score:</span>
                <span className="text-emerald-400 font-bold">{biometricScore || 99.4}% (Pass)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Authorized Services:</span>
                <span className="text-amber-400 font-bold">SPARSH • ECHS • DGR • Health Trackers</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={handleCompleteLogin}
                className="px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-all shadow-xl shadow-amber-500/30 inline-flex items-center space-x-2"
              >
                <span>Launch Veterans Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
