import { GoogleGenerativeAI, GenerateContentRequest } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_STUDIO_API_KEY || '');

export const geminiPro = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
export const geminiFlash = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function generate(
  prompt: string,
  opts?: { model?: 'pro' | 'flash'; temperature?: number; maxTokens?: number }
): Promise<string> {
  const model = opts?.model === 'flash' ? geminiFlash : geminiPro;
  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: opts?.temperature ?? 0.7,
      maxOutputTokens: opts?.maxTokens ?? 4096,
    },
  });
  return result.response.text();
}

export async function generateJSON<T>(
  prompt: string,
  opts?: { model?: 'pro' | 'flash'; temperature?: number }
): Promise<T> {
  const jsonPrompt = `${prompt}\n\nRespond ONLY with valid JSON, no markdown, no explanation.`;
  const text = await generate(jsonPrompt, { ...opts, maxTokens: 4096 });
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned) as T;
}
