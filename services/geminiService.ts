
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDailyInsight(lang: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a short, beautiful daily Islamic reminder (Ayah or Hadith) with its explanation and a practical life application. Language: ${lang}. Return in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            reference: { type: Type.STRING },
            explanation: { type: Type.STRING },
            application: { type: Type.STRING }
          },
          required: ["title", "content", "reference", "explanation", "application"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching AI insight:", error);
    return null;
  }
}

export async function expandLibraryItem(title: string, content: string, lang: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a comprehensive, complete, and detailed narrative for this Islamic library item: "${title}". 
      Initial context: "${content}". 
      The response must be a full-length story covering all major events, milestones, and the complete narrative arc from beginning to end. 
      Do not summarize; provide the full details as found in authentic Islamic sources.
      Include a section for lessons learned and spiritual context.
      Language: ${lang}. Return in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullContent: { type: Type.STRING },
            lessons: { type: Type.ARRAY, items: { type: Type.STRING } },
            spiritualContext: { type: Type.STRING }
          },
          required: ["fullContent", "lessons", "spiritualContext"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error expanding library item:", error);
    return null;
  }
}
