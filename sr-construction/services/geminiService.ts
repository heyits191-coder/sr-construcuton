import { GoogleGenAI, Type } from "@google/genai";
import { ConsultationResponse } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize responsibly; if no key, we will handle gracefully in the UI layer, 
// but technically we assume it exists as per instructions.
const ai = new GoogleGenAI({ apiKey });

export const getDesignConsultation = async (userPrompt: string): Promise<ConsultationResponse> => {
  try {
    if (!apiKey) {
      // Fallback simulation if key is missing in dev environment
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            palette: ["#E0E0E0", "#F5F5F7", "#1D1D1F", "#C0B283"],
            style: "Modern Minimalist",
            suggestion: "Based on your description, we recommend a serene approach focusing on texture over color. Use unpolished woods, linen fabrics, and a monochromatic base to achieve that airy, premium feel."
          });
        }, 1500);
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a world-class interior designer for Aartique. 
      Analyze this user request: "${userPrompt}". 
      Provide a sophisticated design suggestion, a 4-color palette (hex codes), and a style name.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            palette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 4 hex color codes"
            },
            style: { type: Type.STRING, description: "Name of the architectural style" },
            suggestion: { type: Type.STRING, description: "A sophisticated paragraph describing the design direction." }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as ConsultationResponse;
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};
