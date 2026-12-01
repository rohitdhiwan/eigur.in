// Minimal Gemini client with model fallback. Server-side only.

export type ChatTurn = { role: 'user' | 'assistant'; content: string };

const MODELS = (process.env.GEMINI_MODELS || 'gemini-flash-latest,gemini-2.5-flash,gemini-2.0-flash')
  .split(',')
  .map((m) => m.trim())
  .filter(Boolean);

export async function geminiChat(system: string, history: ChatTurn[], maxTokens = 350): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('no-key');

  // Gemini requires the conversation to start with a user turn.
  const turns = [...history];
  while (turns.length && turns[0].role !== 'user') turns.shift();

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: system }] },
    contents: turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.content }] })),
    generationConfig: { maxOutputTokens: maxTokens, temperature: 0.5 },
  });

  let lastErr = '';
  for (const model of MODELS) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body },
    );
    if (res.ok) {
      const data = await res.json();
      const text: string = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('') ?? '';
      if (text.trim()) return text.trim();
      lastErr = `${model}: empty`;
      continue;
    }
    lastErr = `${model}: ${res.status}`;
    if (res.status !== 404 && res.status !== 400) break; // only fall through on model-not-found style errors
  }
  throw new Error(lastErr);
}
