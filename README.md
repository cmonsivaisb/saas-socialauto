
# SocialAuto (Vercel, Next.js App Router)

Frontend + APIs que hablan con n8n (webhooks) y Supabase.

## Variables de entorno (Vercel)
Configura en Settings → Environment Variables:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL (gpt-4o-mini)
- CLOUD_NAME
- CLOUD_UPLOAD_PRESET
- NEXT_PUBLIC_FB_APP_ID
- NEXT_PUBLIC_N8N_BASE  (ej. https://<tu-subdominio>.koyeb.app)

## Scripts
npm i
npm run dev

## Rutas
- / → formulario principal. Envía a /api/proxy/submit → n8n /webhook/inbox
- /onboarding → Login FB, obtiene páginas + IG, envía a /api/onboarding/submit → n8n /webhook/onboarding
- /api/ai/suggest → OpenAI (Responses API)
