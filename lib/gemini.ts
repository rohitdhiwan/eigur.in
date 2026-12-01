// Minimal Gemini client with model fallback. Server-side only.

export type ChatTurn = { role: 'user' | 'assistant'; content: string };

const MODELS = (process.env.GEMINI_MODELS || 'gemini-2.5-flash,gemini-flash-latest,gemini-2.5-flash-lite')
  .split(',')
  .map((m) => m.trim())
  .filter(Boolean);

export async function geminiChat(system: string, history: ChatTurn[], maxTokens = 500): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('no-key');

  // Gemini requires the conversation to start with a user turn.
  const turns = [...history];
  while (turns.length && turns[0].role !== 'user') turns.shift();
  const contents = turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.content }] }));

  let lastErr = '';
  for (const model of MODELS) {
    const generationConfig: Record<string, unknown> = { maxOutputTokens: maxTokens, temperature: 0.5 };
    // 2.5 models "think" by default, which eats the output budget and adds seconds; a receptionist doesn't need it.
    if (model.startsWith('gemini-2.5')) generationConfig.thinkingConfig = { thinkingBudget: 0 };
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents, generationConfig }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) {
        lastErr = `${model}: ${res.status}`;
        continue; // overloaded, retired or rejected: try the next model
      }
      const data = await res.json();
      const text: string = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('') ?? '';
      if (text.trim()) return text.trim();
      lastErr = `${model}: empty`;
    } catch (e) {
      lastErr = `${model}: ${(e as Error).message}`;
    }
  }
  throw new Error(lastErr);
}
