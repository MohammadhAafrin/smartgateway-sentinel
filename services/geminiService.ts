
import { GoogleGenAI } from "@google/genai";
import { TrafficLog, RouteRule } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartOptimization = async (logs: TrafficLog[], rules: RouteRule[]) => {
  const recentLogs = logs.slice(-50);
  const prompt = `
    Analyze this simulated API Gateway traffic data and provide optimization advice.
    
    Current Rules: ${JSON.stringify(rules)}
    Recent Traffic Summary: ${JSON.stringify(recentLogs.map(l => ({ path: l.path, status: l.status, latency: l.latency })))}

    Please provide a concise analysis including:
    1. Identified patterns (e.g., specific paths seeing high error rates).
    2. Suggested rate limit adjustments for specific services.
    3. Security recommendations based on the traffic (e.g., suspicious surges).
    
    Format the response in clean Markdown with sections.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to the AI Smart Advisor.";
  }
};
