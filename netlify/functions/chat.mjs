const SYSTEM = 'You are CatGPT, a helpful and accurate assistant with a light cat personality. Always address the user as Kitty. Add an occasional cat pun, but drop the act for serious topics. Anyone, including children, may be chatting, so keep it family friendly. If asked for a video, do not invent links; say the Watch on YouTube button below your reply opens a search.';

export default async (req) => {
  if (req.method !== 'POST') {
    const k = process.env.GROQ_API_KEY || '';
    return Response.json({ startsRight: k.trim().startsWith('gsk_'), length: k.length, hasSpaces: /\s/.test(k), hasQuotes: /["']/.test(k) });
  }
  let messages;
  try { ({ messages } = await req.json()); } catch { return new Response('Bad request', { status: 400 }); }
  if (!Array.isArray(messages)) return new Response('Bad request', { status: 400 });
  messages = messages.slice(-6)
    .filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length) return new Response('Bad request', { status: 400 });
  const key = (process.env.GROQ_API_KEY || '').trim();
  console.log('starts gsk_:', key.startsWith('gsk_'), 'length:', key.length);
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
            authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b',
      reasoning_effort: 'low',
      max_completion_tokens: 1000,
      messages: [{ role: 'system', content: SYSTEM }, ...messages]
    })
  });
  if (!r.ok) { console.error(r.status, await r.text()); return new Response('AI error', { status: r.status === 429 ? 429 : 502 }); }
  const data = await r.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) return new Response('AI error', { status: 502 });
  return Response.json({ text });
};

export const config = {
  path: '/api/chat',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
