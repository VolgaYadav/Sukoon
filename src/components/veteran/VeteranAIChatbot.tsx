import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  Volume2,
  VolumeX,
  RefreshCw,
  Copy,
  Check,
  Shield,
  HelpCircle,
  FileText,
  CreditCard,
  Building2,
  GraduationCap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  sourceTag?: string;
  quickActions?: string[];
}

export const VeteranAIChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: 'Jai Hind, Veteran! I am your Sukoon Raksha AI Assistant, specialized in Armed Forces post-service welfare, SPARSH pensions, ECHS cashless medical care, CSD quotas, and DGR career transitions. How may I assist you today?',
      timestamp: 'Just now',
      sourceTag: 'MoD Welfare & PCDA Knowledge Base',
      quickActions: [
        'How to submit Digital Life Certificate (DLC) online?',
        'How does CSD AFD vehicle purchase work?',
        'What are the DGR IIM executive programmes?',
        'Emergency hospital admission under ECHS'
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const speakText = (text: string) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const generateBotReply = (query: string) => {
    const q = query.toLowerCase();

    if (q.includes('life certificate') || q.includes('dlc') || q.includes('jeevan pramaan')) {
      return {
        text: `**Submitting Digital Life Certificate (DLC) via Face Biometrics:**\n\n1. **No Bank Visit Required:** You can submit your annual Jeevan Pramaan directly from home using the **Jeevan Pramaan Face App** on any smartphone or right here in the Sukoon Veteran Portal.\n2. **Steps:**\n   - Select "Defence" as your Category and "SPARSH PCDA(P) Allahabad" as your Sanctioning Authority.\n   - Enter your 12-digit SPARSH PPO Number and Bank Account Number.\n   - Complete 3D face scan authentication (blink when prompted).\n3. **Confirmation:** Your DLC Pramaan ID will be generated instantly and updated in the SPARSH portal within 24 hours. Your pension will continue uninterrupted till November 2027.`,
        sourceTag: 'PCDA(P) Allahabad Circular 668 & SPARSH SOP'
      };
    }

    if (q.includes('csd') || q.includes('car') || q.includes('afd') || q.includes('vehicle')) {
      return {
        text: `**CSD AFD Portal Vehicle Purchase & 50% GST Rebate:**\n\n1. **Portal Registration:** Register at **afd.csdindia.gov.in** using your 16-digit CSD Smart Card number and PPO.\n2. **Entitlements:**\n   - **Officers:** Cars up to ₹20 Lakhs (excluding taxes) every 8 years.\n   - **JCOs:** Cars up to ₹10 Lakhs every 5 years.\n   - **ORs (Havildar & below):** Cars up to ₹8 Lakhs once in service and once after retirement.\n3. **Subsidies:** You receive a **50% exemption on GST** + CSD discounted dealer margins, saving ₹1.5L to ₹4.5L compared to civilian showroom prices.\n4. **Payment:** Purely digital payment through SBI gateway; collect the release order and drive away from your chosen civilian dealer!`,
        sourceTag: 'Canteen Stores Department (CSD) AFD Guidelines 2024'
      };
    }

    if (q.includes('dgr') || q.includes('iim') || q.includes('career') || q.includes('course') || q.includes('degree')) {
      return {
        text: `**DGR Sponsored IIM Programmes & Career Transition:**\n\n1. **IIM 6-Month Executive Management Courses:** Conducted at IIM Ahmedabad, Bangalore, Calcutta, Lucknow, and Indore.\n   - **100% Course Fee Subsidized:** Paid directly by Directorate General Resettlement (DGR).\n   - **Curriculum:** Corporate Strategy, Financial Statement Analysis, Supply Chain, and People Analytics.\n   - **Placements:** Direct on-campus corporate placement drive with average packages ranging from **₹22 LPA to ₹45 LPA**.\n2. **Certifications:** DGR also sponsors PMP (Project Management), CISSP (Cyber Security), and DGCA Drone Instructor licensing.\n3. **Application:** Apply through your Service Resettlement Directorate 1 year prior to or within 3 years of retirement.`,
        sourceTag: 'Directorate General Resettlement (DGR) Training Directory'
      };
    }

    if (q.includes('echs') || q.includes('emergency') || q.includes('hospital') || q.includes('doctor')) {
      return {
        text: `**ECHS Emergency Admission & Cashless Treatment Protocols:**\n\n1. **Emergency Walk-in:** In life-threatening emergencies (heart attack, stroke, acute trauma, severe respiratory distress), you can walk into ANY private empanelled OR non-empanelled hospital WITHOUT prior polyclinic referral.\n2. **Hospital Responsibility:** If empanelled (Medanta, Apollo, Fortis, Max), the hospital MUST provide **100% cashless treatment** under ECHS agreement.\n3. **Non-Empanelled Emergency:** Submit emergency intimations to your parent ECHS Polyclinic within 48 hours. Reimbursement claims are processed with 100% sanctioned rates under CGHS/ECHS packages.\n4. **24x7 ECHS Helpline:** Dial **1800-114-115** for immediate ambulance or bed allocation assistance.`,
        sourceTag: 'Central Organisation ECHS SOP on Emergency Medical Care'
      };
    }

    if (q.includes('orop') || q.includes('arrear') || q.includes('dr') || q.includes('pension')) {
      return {
        text: `**OROP-3 Revisions and Dearness Relief (DR 50%):**\n\n1. **OROP Periodic Equalization:** OROP revision synchronizes pensions of all past retirees with those retiring at the same rank with the same length of service.\n2. **Arrears Disbursal:** OROP-2 arrears have been 100% credited across 4 installments. OROP-3 tables are presently indexed as per 7th Central Pay Commission.\n3. **Dearness Relief (DR):** Currently at **50% of Basic Pension** following the latest Ministry of Finance notification, reflected automatically in your monthly SPARSH credit statement.\n4. **Grievances:** Track any pension discrepancy via PCDA Toll Free: **1800-180-5325**.`,
        sourceTag: 'Ministry of Defence & PCDA (Pensions) Arrears Notification'
      };
    }

    return {
      text: `Understood, Veteran. Regarding **"${query}"**: You have statutory entitlements protected under the Department of Ex-Servicemen Welfare (DESW), Ministry of Defence.\n\nWhether this pertains to SPARSH pension reconciliation, ECHS medical authorizations, Kendriya Sainik Board scholarships (PMSS ₹36,000/yr), or civilian job reservation quotas (14.5% in Public Sector Banks), our database is fully synchronized with latest gazette orders.\n\nWould you like me to guide you through the exact application procedure or download the official prescribed form?`,
      sourceTag: 'Armed Forces Veteran Welfare Compendium'
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const replyData = generateBotReply(text);
      const botMsg: ChatMessage = {
        id: `b_${Date.now()}`,
        sender: 'bot',
        text: replyData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sourceTag: replyData.sourceTag,
        quickActions: [
          'Submit Digital Life Certificate (DLC)',
          'Check CSD AFD Vehicle Quota',
          'Explore DGR Management Courses',
          'Find nearest ECHS Polyclinic'
        ]
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      speakText(botMsg.text.replace(/[*#]/g, ''));
    }, 600);
  };

  return (
    <div className="space-y-4 animate-fadeIn text-white">
      {/* Top Banner */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
              DEFENCE VETERANS INTELLIGENCE AGENT
            </span>
            <span className="text-xs text-slate-400 font-mono">SPARSH • ECHS • DGR • KSB</span>
          </div>
          <h2 className="text-2xl font-black text-white">Sukoon Veteran AI Assistant</h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Ask any questions regarding your pension slips, medical reimbursement claims, CSD car quotas, education grants, or post-service career opportunities.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSpeechEnabled(!speechEnabled)}
            className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
              speechEnabled
                ? 'bg-amber-500 text-black border-amber-400'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
            title={speechEnabled ? 'Mute AI Voice' : 'Enable AI Voice Assistant'}
          >
            {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{speechEnabled ? 'Voice On' : 'Voice Off'}</span>
          </button>

          <button
            onClick={() => {
              setMessages([
                {
                  id: 'm1',
                  sender: 'bot',
                  text: 'Jai Hind, Veteran! Conversation reset. How may I assist you with your pension, healthcare, or career today?',
                  timestamp: 'Just now',
                  sourceTag: 'MoD Welfare Knowledge Base'
                }
              ]);
            }}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-all text-xs flex items-center space-x-1.5"
            title="Clear Chat"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="p-6 rounded-[2rem] bg-[#141414] border border-white/10 h-[520px] flex flex-col justify-between">
        {/* Messages scroll area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map(msg => {
            const isBot = msg.sender === 'bot';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isBot ? 'justify-start' : 'justify-end'}`}
              >
                {isBot && (
                  <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0 mt-1">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div
                  className={`max-w-xl rounded-2xl p-4 text-xs space-y-2 relative group ${
                    isBot
                      ? 'bg-white/[0.04] border border-white/10 text-slate-200'
                      : 'bg-amber-500 text-black font-medium border border-amber-400 shadow-md'
                  }`}
                >
                  <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

                  {msg.sourceTag && (
                    <div className="text-[10px] font-mono text-amber-400/80 pt-1 border-t border-white/10 flex items-center space-x-1">
                      <Shield className="w-3 h-3 text-amber-400" />
                      <span>Source: {msg.sourceTag}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[10px] opacity-70 pt-1">
                    <span>{msg.timestamp}</span>
                    {isBot && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:opacity-100 flex items-center space-x-1 text-slate-400"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>

                  {/* Quick Action Chips from Bot */}
                  {msg.quickActions && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {msg.quickActions.map((qa, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(qa)}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/5 hover:bg-amber-500/20 text-amber-300 border border-white/10 hover:border-amber-400/40 transition-all text-left"
                        >
                          {qa}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {!isBot && (
                  <div className="p-2 rounded-xl bg-white/10 text-white border border-white/15 shrink-0 mt-1">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-amber-400 flex items-center space-x-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Consulting MoD Welfare &amp; SPARSH records...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="pt-4 border-t border-white/10">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              placeholder="Ask anything about your pension, ECHS, CSD cars, or DGR careers..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="px-5 py-3 bg-amber-500 hover:bg-amber-400 disabled:bg-white/10 disabled:text-slate-600 text-black font-extrabold rounded-2xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
