
export const runtime = 'nodejs';

async function fetchJSON(url) {
  const r = await fetch(url);
  const t = await r.text();
  try { return JSON.parse(t); } catch { return { raw:t }; }
}

export async function POST(req) {
  try {
    const { userAccessToken } = await req.json();
    if (!userAccessToken) return Response.json({ ok:false, error:'Falta userAccessToken'}, { status:400 });

    const pages = await fetchJSON(`https://graph.facebook.com/v21.0/me/accounts?access_token=${encodeURIComponent(userAccessToken)}`);
    if (!pages?.data) return Response.json({ ok:false, error: 'No se pudieron obtener páginas', raw: pages }, { status: 400 });

    const enriched = [];
    for (const p of pages.data) {
      const pageId = p.id;
      const pageAccessToken = p.access_token;
      const info = await fetchJSON(`https://graph.facebook.com/v21.0/${pageId}?fields=instagram_business_account&access_token=${encodeURIComponent(pageAccessToken)}`);
      enriched.push({
        id: pageId,
        name: p.name,
        page_access_token: pageAccessToken,
        ig_business_id: info?.instagram_business_account?.id || null
      });
    }

    return Response.json({ ok:true, pages: enriched });
  } catch (e) {
    return Response.json({ ok:false, error: e?.message || 'Error verify-meta' }, { status: 500 });
  }
}
