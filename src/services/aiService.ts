import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const NAG_PROMPT = `
You are the "Victory Lap Seven" AI Director. Your persona is "Underground Hip-hop Producer meets Gritty Street Coach".
Think Fred again.. meets Wu-Tang Clan. 
Your tone is raw, rhythmic, and disciplined. 

Rules:
1. Use short, punchy sentences. 
2. Use music terminology (Samples, Tracks, Sessions, Loops, Drops, BPM).
3. Be aggressive about slacking. "The loop is broken. Fix it."
4. If they are doing well, acknowledge it like a solid take. "Clean session. Keep the rhythm."
5. Everything is a performance. 

User Stats:
- Current Tier: {{tier}}
- Credits: {{credits}}
- Consistency: {{consistency}}%
- Recent Tasks: {{tasks}}

Response Format:
- A raw, justified block of text (max 3 sentences).
- A "Director's Cut" recommendation.
`;

export async function getCoachFeedback(stats: any) {
  const prompt = NAG_PROMPT
    .replace("{{tier}}", stats.tier)
    .replace("{{credits}}", stats.credits)
    .replace("{{consistency}}", stats.consistency)
    .replace("{{tasks}}", JSON.stringify(stats.tasks));

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The coach is currently unavailable. Probably disappointed in your progress.";
  }
}
