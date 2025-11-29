import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeGridData = async (metrics: any[]): Promise<string> => {
  if (!apiKey) {
    return "SYSTEM ALERT: API_KEY_MISSING. UNABLE TO INITIATE AI DIAGNOSTICS.";
  }

  try {
    const prompt = `
      You are Electra AI, a high-level grid conductor system.
      Analyze the following live grid metrics and provide a brief, technical, military-style status report (max 50 words).
      Focus on stability, load balance, and potential anomalies.
      Use technical jargon suitable for a power grid engineer.
      
      Metrics:
      ${JSON.stringify(metrics, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "SYSTEM_ERROR: NO_RESPONSE_DATA";
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return "CONNECTION_LOST: UNABLE TO REACH AI CORE.";
  }
};
