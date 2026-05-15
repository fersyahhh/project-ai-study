import { getSystemPrompt } from '../utils/systemPrompts';

const GROQ_API_URL = `${import.meta.env.VITE_GROQ_BASE_URL}/chat/completions`;
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const sendMessage = async (subject, mode, messages, onChunk) => {
  try {
    const systemPrompt = getSystemPrompt(subject, mode);
    
    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }))
    ];

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: formattedMessages,
        stream: true,
        temperature: 0.7,
        max_tokens: 2048,
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Groq API error response:', errorText);
      throw new Error(`API error: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullText = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              if (onChunk) onChunk(fullText);
            }
          } catch (e) {
            // Skip invalid JSON
          }
        }
      }
    }

    return fullText;
  } catch (error) {
    console.error('Groq API error:', error);
    throw error;
  }
};

export const generateQuizQuestions = async (subject, level) => {
  const levelDesc = {
    easy: 'mudah untuk pemula',
    medium: 'sedang untuk yang sudah memahami dasar',
    hard: 'sulit untuk yang sudah mahir'
  };

  const prompt = `Generate 5 soal quiz pilihan ganda untuk mata kuliah ${subject} dengan tingkat kesulitan ${levelDesc[level]}.

Format JSON yang HARUS diikuti:
[
  {
    "q": "Pertanyaan soal?",
    "a": "Jawaban yang benar",
    "opts": ["Opsi A", "Opsi B", "Jawaban yang benar", "Opsi D"]
  }
]

PENTING:
- Buat 5 soal berbeda
- Setiap soal harus punya 4 pilihan jawaban
- Jawaban benar (field "a") HARUS ada di dalam array "opts"
- Hanya return JSON array, tanpa teks tambahan
- Soal harus relevan dengan ${subject}`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 2048,
      })
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('Invalid response format');
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Generate quiz error:', error);
    throw error;
  }
};
