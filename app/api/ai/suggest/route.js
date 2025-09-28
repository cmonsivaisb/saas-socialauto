
export const runtime = 'nodejs';

export async function POST(req) {
  try {
    const { caption = '', tone = 'amigable', hashtags = true } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    if (!apiKey) {
      return new Response(JSON.stringify({ ok:false, error: 'OPENAI_API_KEY faltante' }), { status: 400 });
    }
    const prompt = `Eres un copywriter para PyMEs mexicanas. Mejora o redacta un caption breve y claro en tono ${tone}. Incluye emojis moderados y, ${
      hashtags ? '5-8 hashtags relevantes en español' : 'sin hashtags'
    }. Texto base: ${caption}`;

    const r = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        input: prompt,
      })
    });
    const j = await r.json();
    const text = j?.output_text || j?.choices?.[0]?.message?.content || j?.data?.[0]?.content || '';
    return Response.json({ ok:true, caption: (text || '').trim() });
  } catch (e) {
    return Response.json({ ok:false, error: e?.message || 'Error IA' }, { status: 500 });
  }
}
