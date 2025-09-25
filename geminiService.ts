
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import type { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chat: Chat | null = null;

function getChatInstance(history: ChatMessage[]): Chat {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: history,
            config: {
                systemInstruction: 'You are EduSpark, a friendly and knowledgeable AI assistant for students. Your goal is to explain complex topics in a clear, concise, and engaging way. Use analogies and real-world examples where possible. Keep your tone encouraging and supportive.',
            },
        });
    }
    return chat;
}

export async function* streamChat(message: string, history: ChatMessage[]): AsyncGenerator<GenerateContentResponse> {
    const chatInstance = getChatInstance(history);
    const result = await chatInstance.sendMessageStream({ message });

    for await (const chunk of result) {
        yield chunk;
    }
}
