
"use client";
import { useState, useRef } from "react";

export default function Home() {
  const [caption, setCaption] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [platforms, setPlatforms] = useState("fb,ig");
  const [clientId, setClientId] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  async function suggestAI() {
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caption,
          tone: "amigable",
          hashtags: true
        })
      });
      const data = await res.json();
      if (data?.caption) setCaption(data.caption);
      setResult({ ok: true, message: "Sugerencia generada" });
    } catch (e) {
      setResult({ ok:false, error: e?.message || "Error IA" });
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setResult(null);

    try {
      const file = fileRef.current?.files?.[0];
      if (!file) return setResult({ ok:false, error:"Selecciona una imagen" });

      const fd = new FormData();
      fd.append("image", file);
      fd.append("caption", caption || "");
      fd.append("datetime", scheduledAt || new Date().toISOString());
      fd.append("platforms", platforms);
      fd.append("client_id", clientId);
      fd.append("api_key", apiKey);

      const res = await fetch("/api/proxy/submit", { method: "POST", body: fd });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setResult({ ok:false, error: e?.message || "Error enviando" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Programar publicación</h1>
      <div className="card">
        <div className="row">
          <div>
            <label>Cliente (client_id)</label>
            <input value={clientId} onChange={e=>setClientId(e.target.value)} placeholder="ej. 1" />
          </div>
          <div>
            <label>API Key</label>
            <input value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="api_key del onboarding" />
          </div>
        </div>

        <label>Imagen</label>
        <input type="file" accept="image/*" ref={fileRef} />

        <label>Caption</label>
        <textarea rows={4} value={caption} onChange={e=>setCaption(e.target.value)} placeholder="Escribe el copy o usa IA..." />

        <div className="row">
          <div>
            <label>Programar para</label>
            <input type="datetime-local" value={scheduledAt} onChange={e=>setScheduledAt(e.target.value)} />
          </div>
          <div>
            <label>Plataformas</label>
            <select value={platforms} onChange={e=>setPlatforms(e.target.value)}>
              <option value="fb,ig">Facebook + Instagram</option>
              <option value="fb">Solo Facebook</option>
              <option value="ig">Solo Instagram</option>
            </select>
          </div>
        </div>

        <div className="row">
          <button onClick={handleSubmit} disabled={busy}>{busy ? "Enviando..." : "Encolar publicación"}</button>
          <button onClick={suggestAI} disabled={busy}>Sugerir con IA</button>
        </div>

        {result && (
          <div style={{marginTop:12}}>
            <h2>Resultado</h2>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}

        <hr />
        <div className="small">
          ¿Aún no tienes credenciales? Haz el <a href="/onboarding">Onboarding</a>
        </div>
      </div>
    </main>
  );
}
