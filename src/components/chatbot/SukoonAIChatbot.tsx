import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Wind,
  ShieldCheck,
  AlertCircle,
  Clock,
  Compass,
  HeartHandshake,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';

interface ChatMessage {
  id: string;
  sender: 'user' | 'sukoon_ai';
  text: string;
  timestamp: string;
  actionType?: string | null;
  suggestions?: string[];
}

export const SukoonAIChatbot: React.FC = () => {
  const { isChatbotOpen, setIsChatbotOpen, currentUser, welfareResult, sleep, heart, setActiveTab, setIsSosOpen } = useSukoon();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'sukoon_ai',
      text: `Jai Hind, ${currentUser.name}. I am Sukoon AI, your personal personnel wellbeing companion. I continuously correlate your voluntary sleep, resting heart rate, duty shifts, and self-reported wellbeing to protect your readiness. How can I support your operational welfare and recovery today?`,
      timestamp: 'Just now',
      suggestions: [
        'Why is my score moderate/high?',
        'I feel completely exhausted today',
        'Start 4-7-8 Breathing Exercise',
        'Book Counselling Support',
      ],
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeExercise, setActiveExercise] = useState<'breathing' | 'grounding' | null>(null);

  // Breathing exercise state
  const [breathPhase, setBreathPhase] = useState<'Inhale (4s)' | 'Hold (7s)' | 'Exhale (8s)'>('Inhale (4s)');
  const [breathCount, setBreathCount] = useState(4);
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeExercise]);

  // 4-7-8 Breathing Timer Loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBreathingActive && activeExercise === 'breathing') {
      timer = setInterval(() => {
        setBreathCount(prev => {
          if (prev <= 1) {
            if (breathPhase === 'Inhale (4s)') {
              setBreathPhase('Hold (7s)');
              return 7;
            } else if (breathPhase === 'Hold (7s)') {
              setBreathPhase('Exhale (8s)');
              return 8;
            } else {
              setBreathPhase('Inhale (4s)');
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBreathingActive, breathPhase, activeExercise]);

  const handleSendMessage = async (textToSend?: string) => {
    const message = textToSend || inputText.trim();
    if (!message) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    // Check for explicit local triggers (e.g. breathing)
    if (message.toLowerCase().includes('breathing')) {
      setActiveExercise('breathing');
      setIsBreathingActive(true);
    } else if (message.toLowerCase().includes('grounding')) {
      setActiveExercise('grounding');
    }

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          userContext: {
            name: currentUser.name,
            rank: currentUser.rank,
            force: currentUser.force,
            welfareScore: welfareResult.welfareScore,
            riskLevel: welfareResult.riskLevel,
            sleepHours: (sleep.totalMinutes / 60).toFixed(1),
            baselineSleep: (currentUser.baseline.typicalSleepMinutes / 60).toFixed(1),
            restingHR: heart.restingHR,
            baselineHR: currentUser.baseline.typicalRestingHR,
            nightDuties: 3,
          },
          history: messages.slice(-4),
        }),
      });

      const data = await res.json();
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'sukoon_ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: data.suggestions || ['Guided Breathing', 'Plan Recovery', 'Talk to Counsellor'],
        actionType: data.actionType,
      };

      setMessages(prev => [...prev, aiMsg]);
      if (data.actionType === 'breathing') {
        setActiveExercise('breathing');
        setIsBreathingActive(true);
      }
    } catch (e) {
      console.error('Chat API Error:', e);
      // Fallback
      const fallbackMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'sukoon_ai',
        text: `Your recent sleep and activity data also suggests lower recovery than usual. Would you like help planning recovery tonight, a short breathing exercise, or information about speaking with a counsellor?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: ['Start Breathing Exercise', 'Plan Recovery', 'Book Counsellor', 'Just Talk'],
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion.toLowerCase().includes('breathing')) {
      setActiveExercise('breathing');
      setIsBreathingActive(true);
    } else if (suggestion.toLowerCase().includes('counsellor') || suggestion.toLowerCase().includes('counsel')) {
      setActiveTab('counselling');
      setIsChatbotOpen(false);
    } else if (suggestion.toLowerCase().includes('routine')) {
      setActiveTab('routine');
      setIsChatbotOpen(false);
    } else if (suggestion.toLowerCase().includes('sos') || suggestion.toLowerCase().includes('tele-manas')) {
      setIsSosOpen(true);
    } else {
      handleSendMessage(suggestion);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isChatbotOpen && (
        <button
          id="floating-sukoon-ai-button"
          onClick={() => setIsChatbotOpen(true)}
          className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-slate-900 via-indigo-900 to-sky-900 dark:from-sky-600 dark:to-indigo-600 text-white rounded-full shadow-2xl hover:scale-105 transition-all duration-200 border border-sky-400/30 group"
          title="Open Sukoon AI Welfare Companion"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-sky-300 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
          </div>
          <span className="font-bold text-xs tracking-wide">SUKOON AI</span>
        </button>
      )}

      {/* Floating Chat Drawer Modal */}
      {isChatbotOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[95vw] sm:w-[420px] h-[600px] max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-slate-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <Sparkles className="w-4 h-4 text-sky-300" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wide">SUKOON AI</h3>
                <p className="text-[10px] text-sky-200">Your AI wellbeing companion</p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setActiveExercise(activeExercise ? null : 'breathing')}
                className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeExercise === 'breathing' ? 'bg-sky-500 text-white' : 'hover:bg-white/10 text-slate-300'
                }`}
                title="Guided Breathing"
              >
                <Wind className="w-4 h-4" />
              </button>
              <button
                id="chatbot-close-button"
                onClick={() => setIsChatbotOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Safety Notice */}
          <div className="bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 border-b border-slate-100 dark:border-slate-700/60 flex items-center space-x-1.5 text-[10px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>AI wellbeing screener • Does not diagnose medical conditions</span>
          </div>

          {/* Interactive Breathing Exercise Component */}
          {activeExercise === 'breathing' && (
            <div className="bg-gradient-to-b from-indigo-50 to-sky-50 dark:from-indigo-950/60 dark:to-sky-950/60 p-4 border-b border-indigo-100 dark:border-indigo-900/60 text-center relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[11px] font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider">
                  4-7-8 Autonomic Recovery Breathing
                </span>
                <button
                  onClick={() => setActiveExercise(null)}
                  className="text-slate-400 hover:text-slate-600 text-xs"
                >
                  Close
                </button>
              </div>

              {/* Animated visualizer */}
              <div className="my-3 flex flex-col items-center justify-center">
                <div
                  className={`w-24 h-24 rounded-full border-4 border-sky-400 flex items-center justify-center transition-all duration-1000 ${
                    breathPhase.startsWith('Inhale')
                      ? 'scale-125 bg-sky-200/50 dark:bg-sky-500/20'
                      : breathPhase.startsWith('Hold')
                      ? 'scale-125 bg-indigo-200/50 dark:bg-indigo-500/20 border-indigo-400'
                      : 'scale-90 bg-slate-200/30 dark:bg-slate-700/30 border-slate-400'
                  }`}
                >
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {breathCount}s
                  </span>
                </div>
                <div className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200 mt-2">
                  {breathPhase}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  Calms sympathetic nervous system &amp; stabilizes resting HR
                </div>
              </div>

              <div className="flex justify-center space-x-2">
                <button
                  onClick={() => setIsBreathingActive(!isBreathingActive)}
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
                >
                  {isBreathingActive ? 'Pause' : 'Start Cycle'}
                </button>
                <button
                  onClick={() => {
                    setBreathPhase('Inhale (4s)');
                    setBreathCount(4);
                  }}
                  className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs"
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {/* Interactive Grounding Exercise Component */}
          {activeExercise === 'grounding' && (
            <div className="bg-emerald-50 dark:bg-emerald-950/50 p-3 border-b border-emerald-100 dark:border-emerald-900/60 text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-emerald-900 dark:text-emerald-300">5-4-3-2-1 Sensory Grounding</span>
                <button onClick={() => setActiveExercise(null)} className="text-slate-400 hover:text-slate-600">Close</button>
              </div>
              <div className="space-y-1 text-slate-700 dark:text-slate-300 text-[11px]">
                <div>• <strong>5 things:</strong> Look for 5 objects in your immediate room.</div>
                <div>• <strong>4 things:</strong> Touch 4 physical textures (uniform, desk, watch).</div>
                <div>• <strong>3 things:</strong> Listen for 3 distinct sounds around your sector.</div>
                <div>• <strong>2 things:</strong> Identify 2 scents in the air.</div>
                <div>• <strong>1 thing:</strong> Take 1 deep conscious breath to center your focus.</div>
              </div>
            </div>
          )}

          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
            {messages.map(m => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-slate-900 text-white dark:bg-sky-500 rounded-br-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-xs border border-slate-200/50 dark:border-slate-700/50'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 mt-1 px-1">{m.timestamp}</span>

                {/* Suggestions Pills */}
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSuggestionClick(sug)}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs py-2">
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce delay-150" />
                <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce delay-300" />
                <span className="text-[10px]">Sukoon AI analyzing welfare patterns...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center space-x-2"
            >
              <input
                id="chatbot-message-input"
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Ask Sukoon AI about your stress, sleep, or routine..."
                className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <button
                id="chatbot-send-button"
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-600 text-white rounded-xl disabled:opacity-40 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
