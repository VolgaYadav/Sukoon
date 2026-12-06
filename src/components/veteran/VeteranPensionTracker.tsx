import React, { useState } from 'react';
import {
  CreditCard,
  Download,
  Calendar,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  ChevronRight,
  Shield,
  Building,
  TrendingUp,
  Clock,
  Sparkles,
  Camera,
  Scan,
  RefreshCw,
  ExternalLink,
  HelpCircle
} from 'lucide-react';

export const VeteranPensionTracker: React.FC = () => {
  const [showLifeCertModal, setShowLifeCertModal] = useState(false);
  const [certRenewProgress, setCertRenewProgress] = useState(0);
  const [isRenewing, setIsRenewing] = useState(false);
  const [certRenewSuccess, setCertRenewSuccess] = useState(false);
  const [lifeCertStatus, setLifeCertStatus] = useState({
    isValid: true,
    validTill: '30 November 2026',
    certificateId: 'DLC-2025-99182-RAKSHA',
    lastVerified: '14 Nov 2025 via Face Biometrics'
  });

  const [selectedDisbursement, setSelectedDisbursement] = useState<'aug' | 'jul' | 'jun'>('aug');

  // Interactive Digital Life Certificate Submission Handler
  const handleStartRenewal = () => {
    setIsRenewing(true);
    setCertRenewProgress(10);
    const interval = setInterval(() => {
      setCertRenewProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          setIsRenewing(false);
          setCertRenewSuccess(true);
          setLifeCertStatus({
            isValid: true,
            validTill: '30 November 2027',
            certificateId: `DLC-2026-${Math.floor(10000 + Math.random() * 90000)}-RAKSHA`,
            lastVerified: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} via 3D Face DLC`
          });
          return 100;
        }
        return prev + 25;
      });
    }, 350);
  };

  const pensionSlips = {
    aug: {
      month: 'August 2026',
      basicPension: 56213,
      dearnessRelief: 28107, // 50% DR
      militaryServicePay: 15500,
      gallantryAllowance: 3000,
      commutationDeduction: -8500,
      netDisbursed: 94320,
      disbursedOn: '31 Aug 2026',
      utrNumber: 'SBIN002910481920',
      bankName: 'State Bank of India (DSP Account)',
      accountMasked: '•••• •••• 9102'
    },
    jul: {
      month: 'July 2026',
      basicPension: 56213,
      dearnessRelief: 28107,
      militaryServicePay: 15500,
      gallantryAllowance: 3000,
      commutationDeduction: -8500,
      netDisbursed: 94320,
      disbursedOn: '31 Jul 2026',
      utrNumber: 'SBIN001928374612',
      bankName: 'State Bank of India (DSP Account)',
      accountMasked: '•••• •••• 9102'
    },
    jun: {
      month: 'June 2026',
      basicPension: 56213,
      dearnessRelief: 28107,
      militaryServicePay: 15500,
      gallantryAllowance: 3000,
      commutationDeduction: -8500,
      netDisbursed: 94320,
      disbursedOn: '30 Jun 2026',
      utrNumber: 'SBIN009182736451',
      bankName: 'State Bank of India (DSP Account)',
      accountMasked: '•••• •••• 9102'
    }
  };

  const activeSlip = pensionSlips[selectedDisbursement];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner with SPARSH Header */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
              SPARSH PORTAL INTEGRATION
            </span>
            <span className="text-xs text-slate-400 font-mono">PCDA(P) Allahabad • MoD</span>
          </div>
          <h2 className="text-2xl font-black text-white">SPARSH Pension &amp; OROP Tracker</h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Real-time pension disbursement reconciliation, OROP-3 revision arrears ledger, Dearness Relief (DR 50%) indexation, and biometric Digital Life Certificate verification.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowLifeCertModal(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl text-xs transition-all flex items-center space-x-2 shadow-lg shadow-emerald-600/20"
          >
            <Camera className="w-4 h-4" />
            <span>Digital Life Certificate (DLC)</span>
          </button>
          <button
            onClick={() => alert('Downloading official Form 16 & SPARSH statement PDF...')}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-bold rounded-xl text-xs transition-all flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Form 16</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Monthly Net Disbursed */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Net Monthly Pension</span>
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <CreditCard className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-black text-amber-400">₹94,320</div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
            <span>Disbursal Date:</span>
            <span className="text-white font-semibold">Last Working Day</span>
          </div>
        </div>

        {/* Card 2: Life Certificate Status */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Jeevan Pramaan (DLC)</span>
            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-lg font-bold text-emerald-400">Certified Active ✓</div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
            <span>Valid Until:</span>
            <span className="text-white font-semibold">{lifeCertStatus.validTill}</span>
          </div>
        </div>

        {/* Card 3: OROP Revision Arrears */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>OROP-3 Arrears Status</span>
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-black text-sky-400">₹0 <span className="text-xs font-normal text-slate-400">(Reconciled)</span></div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
            <span>All 4 Installments:</span>
            <span className="text-emerald-400 font-semibold">100% Credited</span>
          </div>
        </div>

        {/* Card 4: SPARSH PPO Record */}
        <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Digital PPO Identifier</span>
            <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Shield className="w-4 h-4" />
            </span>
          </div>
          <div className="text-sm font-mono font-bold text-white">SPARSH-2023-99182</div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5">
            <span>Bank Branch:</span>
            <span className="text-white font-semibold">SBI DSP Delhi Cantt</span>
          </div>
        </div>
      </div>

      {/* Main Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Monthly Slip Breakdown (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white">Itemized Monthly Pension Slip</h3>
              <p className="text-xs text-slate-400">Breakdown of credits, DR indexation, and statutory recoveries</p>
            </div>

            {/* Month selector tabs */}
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 self-start">
              {(['aug', 'jul', 'jun'] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setSelectedDisbursement(m)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedDisbursement === m
                      ? 'bg-amber-500 text-black shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {pensionSlips[m].month.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Basic Pension (Rank: Colonel / 32 yrs)</span>
              <span className="font-mono text-white font-semibold">₹{activeSlip.basicPension.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <span>Dearness Relief (DR @ 50% as per 7th CPC)</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400">Revised</span>
              </span>
              <span className="font-mono text-emerald-400 font-semibold">+₹{activeSlip.dearnessRelief.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-300">
              <span>Military Service Pay (MSP Element)</span>
              <span className="font-mono text-white font-semibold">+₹{activeSlip.militaryServicePay.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <span>Sena Medal (Gallantry Award Allowance)</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">Exempt</span>
              </span>
              <span className="font-mono text-amber-300 font-semibold">+₹{activeSlip.gallantryAllowance.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-300 pt-2 border-t border-white/5">
              <span className="text-rose-400">Commutation Deduction (Recovery Month 36/180)</span>
              <span className="font-mono text-rose-400 font-semibold">₹{activeSlip.commutationDeduction.toLocaleString('en-IN')}</span>
            </div>

            <div className="pt-3 border-t-2 border-white/10 flex justify-between items-baseline">
              <div>
                <span className="text-xs font-bold text-white uppercase tracking-wider block">Net Pension Disbursed</span>
                <span className="text-[11px] text-slate-400">Credited into {activeSlip.bankName} ({activeSlip.accountMasked})</span>
              </div>
              <span className="text-2xl font-black text-amber-400 font-mono">₹{activeSlip.netDisbursed.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs">
            <span className="text-slate-400">Transaction Reference UTR: <strong className="text-white font-mono">{activeSlip.utrNumber}</strong></span>
            <button
              onClick={() => alert(`Pension slip for ${activeSlip.month} downloaded in PDF format.`)}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <span>Download Slip (PDF)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Life Certificate & PCDA Grievance Tracker (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Life Certificate Details Box */}
          <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Digital Life Certificate (DLC)</h3>
                <p className="text-xs text-slate-400">Jeevan Pramaan Face Biometrics</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Current Status:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Valid &amp; Accepted</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Certificate ID:</span>
                <span className="text-white font-mono font-semibold">{lifeCertStatus.certificateId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last Authentication:</span>
                <span className="text-white">{lifeCertStatus.lastVerified}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Annual Renewal Due:</span>
                <span className="text-amber-300 font-bold">{lifeCertStatus.validTill}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowLifeCertModal(true);
                setCertRenewSuccess(false);
                setCertRenewProgress(0);
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black font-extrabold text-xs border border-emerald-500/30 transition-all flex items-center justify-center space-x-1.5"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Renew Early via Live 3D Face Scan</span>
            </button>
          </div>

          {/* Grievance & SPARSH Helpdesk Box */}
          <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">SPARSH Grievance &amp; Service Desk</h3>
                <p className="text-[11px] text-slate-400">PCDA (P) Allahabad Helpline</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>PCDA Toll Free:</span>
                <span className="font-bold text-amber-400">1800-180-5325</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Active Service Request:</span>
                <span className="text-emerald-400 font-semibold">SR-88219 (Resolved)</span>
              </div>
            </div>

            <button
              onClick={() => alert('Opening PCDA Grievance Redressal Form...')}
              className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs border border-white/10 transition-all"
            >
              File New Pension Grievance
            </button>
          </div>
        </div>
      </div>

      {/* Modal: Interactive Digital Life Certificate Submission */}
      {showLifeCertModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#141414] border border-white/15 rounded-3xl p-6 space-y-5 animate-scaleIn text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <Camera className="w-4 h-4" />
                <span>Jeevan Pramaan Face DLC Submission</span>
              </div>
              <button
                onClick={() => setShowLifeCertModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 bg-white/5 rounded-lg"
              >
                Close
              </button>
            </div>

            {!certRenewSuccess ? (
              <div className="space-y-4 text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-black border-2 border-dashed border-emerald-400/50 flex items-center justify-center relative overflow-hidden">
                  <Camera className="w-8 h-8 text-emerald-400 animate-pulse" />
                  {isRenewing && (
                    <div className="absolute inset-x-0 h-1 bg-emerald-400 shadow-[0_0_10px_#10b981] animate-bounce" />
                  )}
                </div>

                <div>
                  <h4 className="font-extrabold text-base text-white">Biometric Face Authentication</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Hold device steady in good lighting. Blink once when the reticle activates to complete proof of life.
                  </p>
                </div>

                {isRenewing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-emerald-400">Reconciling with SPARSH PPO...</span>
                      <span>{certRenewProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 transition-all duration-300"
                        style={{ width: `${certRenewProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                <button
                  disabled={isRenewing}
                  onClick={handleStartRenewal}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-2"
                >
                  {isRenewing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Verifying Face Biometrics...</span>
                    </>
                  ) : (
                    <>
                      <Scan className="w-4 h-4" />
                      <span>Capture Face &amp; Submit DLC</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-center py-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-white">Digital Life Certificate Renewed!</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Your certificate has been instantly synchronized with PCDA (P) Allahabad and SPARSH portal.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-left text-xs space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>New Certificate ID:</span>
                    <span className="text-emerald-400 font-mono font-bold">{lifeCertStatus.certificateId}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>New Validity:</span>
                    <span className="text-white font-bold">{lifeCertStatus.validTill}</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowLifeCertModal(false)}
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
