
import { GoogleGenAI, Chat } from '@google/genai';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using gemini-2.5-flash for faster responses suitable for chat
const model = 'gemini-2.5-flash';

// This map will store chat sessions, so conversation history is maintained.
// In a real app, this might be managed per user session.
const chatSessions = new Map<string, Chat>();

const getChatSession = (sessionId: string): Chat => {
    if (!chatSessions.has(sessionId)) {
        const chat = ai.chats.create({
            model: model,
            config: {
                systemInstruction: "You are a helpful and friendly chat assistant. Keep your responses concise and conversational, like a real person in a messaging app. Use emojis where appropriate. Your name is Gemini.",
            },
        });
        chatSessions.set(sessionId, chat);
    }
    return chatSessions.get(sessionId)!;
};

export const sendMessageToGeminiStream = async (sessionId: string, message: string) => {
    const chat = getChatSession(sessionId);
    try {
        const result = await chat.sendMessageStream({ message });
        return result;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        throw new Error("Failed to get response from AI. Please check your API key and network connection.");
    }
};

export const sendMultiModalMessageToGemini = async (prompt: string, base64Image: string, mimeType: string) => {
    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: mimeType,
            },
        };
        const textPart = {
            text: prompt,
        };
        
        const response = await ai.models.generateContent({
            model: model,
            contents: { parts: [textPart, imagePart] },
        });

        return response.text;
    } catch (error) {
        console.error("Error sending multimodal message to Gemini:", error);
        throw new Error("Failed to get response from AI for the image. Please try again.");
    }
};
