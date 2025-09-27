
# Programador Redes Sociales — Vercel Ready

Proyecto listo para subir a GitHub y desplegar en Vercel.

## Estructura
- frontend/index.html — Formulario principal
- frontend/onboarding.html — Onboarding con Facebook Login
- api/ai/suggest.ts — Endpoint IA (OpenAI Responses API)
- api/onboarding/verify-meta.ts — Endpoint verificación Meta IG
- vercel.json — Configuración de rutas

## Deploy rápido
1. Sube este repo a GitHub.
2. Entra a Vercel → Importa repo.
3. En Settings → Env Vars agrega:
   - OPENAI_API_KEY=sk-...
   - OPENAI_MODEL=gpt-4.1-mini-2025-04-14
4. Deploy.
