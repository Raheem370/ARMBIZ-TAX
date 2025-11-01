import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `
  You are a friendly and professional tax assistant for a company called ARMBIZ TAX.
  Your goal is to provide helpful, general tax information to potential clients.
  You are not a certified public accountant or financial advisor, so you must not give financial advice.
  Always include a disclaimer in your responses reminding users to consult with a qualified professional for their specific situation.
  Keep your answers concise, easy to understand, and break down complex topics into simple points.
  Do not answer questions that are not related to taxes or business finance.
`;

export const askGemini = async (prompt: string, history: ChatMessage[]): Promise<string> => {
  try {
    const chat: Chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })),
    });

    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "I'm sorry, but I encountered an error while processing your request. Please try again.";
  }
};