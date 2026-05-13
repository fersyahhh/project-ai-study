import { GoogleGenerativeAI } from '@google/genai';
import { getSystemPrompt } from '../utils/systemPrompts';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const sendMessage = async (subject, mode, messages, onChunk) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const systemPrompt = getSystemPrompt(subject, mode);
    
    const history = messages.slice(0, -1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history,
      systemInstruction: systemPrompt
    });

    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessageStream(lastMessage);

    let fullText = '';
    for await (const chunk of result.stream) {
      const text = chunk.text();
      fullText += text;
      if (onChunk) onChunk(fullText);
    }

    return fullText;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
};
