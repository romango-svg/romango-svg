import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getTrendForecast = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Please check environment variables.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a world-famous fashion stylist and trend forecaster specializing in 2025 Streetwear and High Fashion. 
      The user is asking: "${query}".
      
      Respond in Russian.
      Keep the tone edgy, youthful, and professional ("on hype").
      Use emojis.
      Keep it concise (under 100 words).
      Focus on bold choices, oversized fits, techwear, and retro-futurism.`,
      config: {
        temperature: 0.8,
      }
    });

    return response.text || "Не удалось получить прогноз. Попробуйте позже.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Системная ошибка связи с AI модным домом. Попробуйте позже.";
  }
};