
export const runtime = 'nodejs';

export async function POST(req) {
  try {
    const N8N_BASE = process.env.NEXT_PUBLIC_N8N_BASE;
    if (!N8N_BASE) {
      return new Response(JSON.stringify({ ok:false, error: 'Falta NEXT_PUBLIC_N8N_BASE en env' }), { status: 400 });
    }
    const fd = await req.formData();
    const out = new FormData();
    for (const [k, v] of fd.entries()) {
      out.append(k, v);
    }
    const r = await fetch(`${N8N_BASE}/webhook/inbox`, { method: 'POST', body: out });
    const text = await r.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { passthrough: text }; }
    return Response.json(json, { status: r.status });
  } catch (e) {
    return Response.json({ ok:false, error: e?.message || 'Error proxy' }, { status: 500 });
  }
}
