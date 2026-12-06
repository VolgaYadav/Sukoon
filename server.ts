import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// Sukoon AI Welfare Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, userContext, history = [] } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Intelligent built-in rule-based fallback response
      const fallbackResponse = generateSukoonRuleBasedResponse(message, userContext);
      return res.json({
        reply: fallbackResponse.text,
        suggestions: fallbackResponse.suggestions,
        actionType: fallbackResponse.actionType || null,
        source: "sukoon_welfare_engine_offline",
      });
    }

    const systemPrompt = `You are SUKOON AI, an intelligent, empathetic, professional wellbeing companion and welfare risk screener for personnel in the Uniformed Forces (Army, Navy, Air Force, Police).
The user's current context:
- Force: ${userContext?.force || "Uniformed Personnel"}
- Rank: ${userContext?.rank || "Officer/Personnel"}
- Name: ${userContext?.name || "Personnel"}
- Current Welfare Score: ${userContext?.welfareScore ?? 76}/100 (${userContext?.riskLevel ?? "MODERATE"})
- Sleep: ${userContext?.sleepHours ?? "5.2"}h (Baseline: ${userContext?.baselineSleep ?? "6.5"}h)
- Resting HR: ${userContext?.restingHR ?? 68} BPM (Baseline: ${userContext?.baselineHR ?? 58} BPM)
- Night duties in last 5 days: ${userContext?.nightDuties ?? 2}

IMPORTANT DIRECTIVES:
1. You are an AI-powered wellbeing, risk-screening, early-warning, and welfare-management platform.
2. DO NOT diagnose psychiatric, psychological, or medical conditions. Never claim to diagnose depression, PTSD, anxiety disorder, or cardiovascular disease. Use terms like "wellbeing indicator", "elevated stress pattern", "recovery deviation", "screened fatigue risk".
3. Provide calm, supportive, actionable guidance (e.g. hydration, sleep hygiene, breathing grounding techniques, recovery planning, routine adjustments).
4. If the user mentions suicidal thoughts, severe crisis, or immediate danger, provide urgent helpline info (Military Mental Health Helpline: 1800-11-0080, Tele-MANAS: 14416) with extreme empathy and encourage immediate human support.
5. Keep answers concise, clear, reassuring, and mission-appropriate.`;

    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      for (const item of history.slice(-6)) {
        contents.push({
          role: item.sender === "user" ? "user" : "model",
          parts: [{ text: item.text }],
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 600,
      },
    });

    const replyText = response.text || "I am here with you. Let's take a deep breath together and plan your recovery.";
    return res.json({
      reply: replyText,
      suggestions: ["Breathing Exercise", "Plan Recovery Sleep", "Book Counsellor", "Review Duty Schedule"],
      source: "gemini_2.5_flash",
    });
  } catch (error: any) {
    console.error("AI Chat Error:", error);
    const fallbackResponse = generateSukoonRuleBasedResponse(req.body.message, req.body.userContext);
    return res.json({
      reply: fallbackResponse.text,
      suggestions: fallbackResponse.suggestions,
      actionType: fallbackResponse.actionType || null,
      source: "sukoon_welfare_engine_fallback",
    });
  }
});

function generateSukoonRuleBasedResponse(message: string, context: any) {
  const lower = (message || "").toLowerCase();

  if (lower.includes("exhausted") || lower.includes("tired") || lower.includes("burnout") || lower.includes("sleep")) {
    return {
      text: `I notice your sleep has been below baseline (${context?.sleepHours || "5.2"}h vs ${context?.baselineSleep || "6.5"}h baseline) alongside duty strain. Your physiological indicators show an elevated fatigue trend. Tonight, I strongly recommend prioritizing uninterrupted recovery sleep, cutting blue light 30 minutes before sleep, and hydrating adequately. Would you like a guided 4-7-8 breathing sequence now?`,
      suggestions: ["Start Breathing Exercise", "Log Recovery Sleep", "Speak to Counsellor", "Review Routine"],
      actionType: "breathing",
    };
  }

  if (lower.includes("stress") || lower.includes("anxious") || lower.includes("pressure") || lower.includes("worried")) {
    return {
      text: `Duty demands and high-alert shifts can trigger sustained nervous system strain. Remember: acknowledging stress is an operational strength, not a weakness. Let's ground ourselves first. Try relaxing your shoulders and unclenching your jaw. You can also complete a brief 3-minute wellbeing check-in or request confidential counselling.`,
      suggestions: ["Guided Grounding 5-4-3-2-1", "Weekly Wellbeing Check", "Book Confidential Session", "Check Buddy Status"],
      actionType: "grounding",
    };
  }

  if (lower.includes("family") || lower.includes("home") || lower.includes("separation") || lower.includes("kids")) {
    return {
      text: `Being away from family during postings or deployments is one of the most demanding aspects of uniformed service. Sukoon's Family Connect allows you to share a gentle status update (like '🟢 Doing Well' or '🔵 Resting') without compromising operational security. Would you like to schedule a reminder to call home tonight?`,
      suggestions: ["Open Family Connect", "Set Call Reminder", "Talk to Peer Buddy", "Self-Care Checklist"],
      actionType: "family",
    };
  }

  if (lower.includes("suicide") || lower.includes("die") || lower.includes("end it") || lower.includes("hopeless") || lower.includes("kill myself")) {
    return {
      text: `Please know that you are not alone, and there is immediate, confidential support available for you right now. 
      
Immediate Helplines:
• Armed Forces / Police Welfare Helpline: 1800-11-0080 (24x7)
• National Tele-MANAS Mental Health Helpline: 14416 or 1800-891-4416
• Emergency Police / Medical Response: 112

Please tap 'SOS / Get Help' below to connect with a crisis welfare officer or trusted buddy immediately.`,
      suggestions: ["Emergency SOS", "Call Tele-MANAS (14416)", "Alert Buddy", "Medical Support"],
      actionType: "crisis",
    };
  }

  return {
    text: `As your Sukoon AI companion, I continuously correlate your voluntary sleep, resting heart rate, duty shifts, and self-reported wellbeing to protect your readiness. How can I support your operational welfare and recovery today?`,
    suggestions: ["Why is my score moderate/high?", "Guided 3-Min Decompression", "Check Night Duty Impact", "Nutrition Guidance"],
  };
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "SUKOON", version: "1.0.0" });
});

// Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SUKOON Welfare Engine server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
