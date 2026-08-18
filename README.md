# Héctor Llumiquinga — Abogado (sitio web)

Sitio web construido en Next.js (App Router, TypeScript, Tailwind CSS v4), migrado
pixel-perfect desde el prototipo de diseño en `design_handoff_hector_llumiquinga_web/`.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

- `app/page.tsx` — ensambla todas las secciones de la landing.
- `components/` — un componente por sección (Navbar, Hero, About, Services,
  WhatsAppBanner, Education, Contact, Footer, SocialSidebar)
  más `Reveal.tsx` (scroll-reveal con IntersectionObserver).
- `hooks/useScrollNav.ts` — estado de navbar al hacer scroll.
- `hooks/useConsultationForm.ts` — estado, validación y envío compartido por ambos
  formularios de consulta (banner WhatsApp y sección de contacto).
- `lib/validation.ts` — esquema Zod compartido cliente/servidor.
- `lib/site-config.ts` — datos de contacto, links de navegación, redes sociales.
- `app/api/consultation/route.ts` — API route que valida en servidor y envía el
  email de notificación vía Resend.
- `app/globals.css` — design tokens (colores, tipografía, radios) y estilos de
  cada sección, portados del CSS del prototipo.

## Variables de entorno

Copia `.env.example` a `.env.local` y completa lo que aplique. Ver ese archivo
para el detalle de cada variable. Sin `RESEND_API_KEY`, el sitio sigue
funcionando (formularios validan y muestran éxito) pero los correos no se
envían de verdad — solo se registran en la consola del servidor.

## Pendiente de configurar / reemplazar (TODO)

Buscar `TODO` en el código para ubicar cada punto exactamente. Resumen:

| Qué | Dónde | Estado |
|---|---|---|
| API key de Resend | `.env.local` → `RESEND_API_KEY` | Requiere cuenta en resend.com |
| Dominio verificado en Resend | `.env.local` → `RESEND_FROM_EMAIL` | Mientras tanto usa el remitente de pruebas `onboarding@resend.dev` (limitado) |
| URLs de redes sociales | `lib/site-config.ts` → `socialLinks` | Instagram ya es real (usado en `SocialSidebar`); LinkedIn, Facebook y TikTok apuntan a `#` y no se muestran aún en el sitio |
| Analítica GA4 | `.env.local` → `NEXT_PUBLIC_GA_ID` | Sin configurar, script condicional ya está en `app/layout.tsx` |
| Guardar consultas en DB/Sheet | `app/api/consultation/route.ts` | Opcional, no implementado |
| Notificación automática por WhatsApp (Make/Zapier/n8n) | `app/api/consultation/route.ts` | Opcional, no implementado |
| WhatsApp Business API (Meta Cloud API) | — | No implementado; el sitio usa el enlace corto `wa.link/8leq4u` |

## Build de producción

```bash
npm run build
npm run start
```
