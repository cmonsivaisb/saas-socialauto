
"use client";
import { useEffect, useState } from "react";

const FB_APP_ID = process.env.NEXT_PUBLIC_FB_APP_ID || "";
const VERIFY_META_URL = "/api/onboarding/verify-meta";
const SUBMIT_URL = "/api/onboarding/submit";

export default function Onboarding() {
  const [ready, setReady] = useState(false);
  const [pages, setPages] = useState([]);
  const [pick, setPick] = useState(null);
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (document.getElementById("fb-sdk")) return setReady(true);
    const s = document.createElement("script");
    s.id = "fb-sdk";
    s.async = true;
    s.defer = true;
    s.crossOrigin = "anonymous";
    s.src = "https://connect.facebook.net/en_US/sdk.js";
    s.onload = () => {
      window.FB?.init({
        appId: FB_APP_ID,
        cookie: true,
        xfbml: true,
        version: "v21.0"
      });
      setReady(true);
    };
    document.body.appendChild(s);
  }, []);

  async function fbLogin() {
    setBusy(true);
    setResult(null);
    window.FB.login(async (response) => {
      if (response.authResponse) {
        const accessToken = response.authResponse.accessToken;
        try {
          const res = await fetch(VERIFY_META_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userAccessToken: accessToken })
          });
          const data = await res.json();
          if (!data.ok) throw new Error(data.error || "No se pudieron obtener páginas");
          setPages(data.pages || []);
          setResult({ ok:true, message:`Se detectaron ${data.pages?.length||0} páginas` });
        } catch (e) {
          setResult({ ok:false, error: e?.message || "Error obteniendo páginas" });
        }
      } else {
        setResult({ ok:false, error: "Login cancelado" });
      }
      setBusy(false);
    }, { scope: "pages_show_list,pages_manage_posts,instagram_basic,instagram_content_publish" });
  }

  async function finalize() {
    if (!pick) return setResult({ ok:false, error:"Selecciona una página" });
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_name: businessName,
          email,
          phone,
          fb_page_id: pick.id,
          fb_page_name: pick.name,
          ig_business_id: pick.ig_business_id || "",
          page_access_token: pick.page_access_token
        })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setResult({ ok:false, error: e?.message || "Error enviando onboarding" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Onboarding</h1>
      <div className="card">
        <div className="row">
          <div>
            <label>Nombre del negocio</label>
            <input value={businessName} onChange={e=>setBusinessName(e.target.value)} placeholder="Taquería El Centro" />
          </div>
          <div>
            <label>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="dueño@negocio.com" />
          </div>
        </div>
        <label>Teléfono</label>
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+52..." />

        <div className="row" style={{marginTop:12}}>
          <button onClick={fbLogin} disabled={!ready || busy}>
            {busy ? "Conectando..." : "Conectar con Facebook"}
          </button>
        </div>

        {pages?.length > 0 && (
          <div style={{marginTop:18}}>
            <h2>Selecciona una página</h2>
            {pages.map(p => (
              <div key={p.id} className="card" style={{padding:12, margin:12, border:"1px solid #253047"}}>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <div>
                    <div><strong>{p.name}</strong> <span className="small">({p.id})</span></div>
                    <div className="small">IG vinculada: {p.ig_business_id ? "Sí" : "No"}</div>
                  </div>
                  <button onClick={()=>setPick(p)} disabled={busy}>
                    {pick?.id === p.id ? "Seleccionada ✓" : "Elegir"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="row" style={{marginTop:12}}>
          <button onClick={finalize} disabled={busy || !pick}>Finalizar</button>
        </div>

        {result && (
          <div style={{marginTop:12}}>
            <h2>Resultado</h2>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
