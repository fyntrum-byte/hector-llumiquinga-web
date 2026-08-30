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
| API key de Resend | `.env.local` → `RESEND_API_KEY` | ✅ Configurada en producción |
| Dominio verificado en Resend | `.env.local` → `RESEND_FROM_EMAIL` | ✅ `hectorllumiquinga.lat` verificado (SPF/DKIM/DMARC) |
| URLs de redes sociales | `lib/site-config.ts` → `socialLinks` | Instagram ya es real (usado en `SocialSidebar`); LinkedIn, Facebook y TikTok apuntan a `#` y no se muestran aún en el sitio |
| Analítica GA4 | `.env.local` → `NEXT_PUBLIC_GA_ID` | Sin configurar, script condicional ya está en `app/layout.tsx` |
| Guardar consultas en Google Sheets | `.env.local` → `GOOGLE_SHEETS_SPREADSHEET_ID` y variables de cuenta de servicio | Implementado (ver sección abajo); opcional, solo falta crear la cuenta de servicio |
| Notificación automática por WhatsApp (Make/Zapier/n8n) | `app/api/consultation/route.ts` | Opcional, no implementado |
| WhatsApp Business API (Meta Cloud API) | — | No implementado; el sitio usa el enlace corto `wa.link/8leq4u` |

## Guardar consultas en Google Sheets (opcional)

Cada consulta se guarda como fila nueva en una hoja, además de enviarse por email.
Se conecta directamente con la API de Google Sheets usando una **cuenta de
servicio** (una identidad de aplicación, no una cuenta personal de Gmail ni de
Workspace) — así no hace falta darle acceso a la hoja a ninguna persona.

1. Ve a [console.cloud.google.com](https://console.cloud.google.com) y crea un
   proyecto nuevo (gratis, cualquier nombre).
2. Dentro del proyecto: **APIs y servicios → Biblioteca** → busca **"Google
   Sheets API"** → **Habilitar**.
3. **APIs y servicios → Credenciales → Crear credenciales → Cuenta de servicio**.
   - Dale cualquier nombre (ej. `sitio-web-sheets`).
   - No hace falta asignar roles ni acceso adicional, dale **Listo**.
4. En la lista de cuentas de servicio, entra a la que acabas de crear → pestaña
   **Claves → Agregar clave → Crear clave nueva → JSON** → se descarga un archivo.
5. Abre ese archivo JSON descargado y copia dos valores:
   - `client_email` → algo como `sitio-web-sheets@tu-proyecto.iam.gserviceaccount.com`
   - `private_key` → el bloque largo que empieza con `-----BEGIN PRIVATE KEY-----`
6. Abre tu Google Sheet → botón **"Compartir"** → agrega ese `client_email` como
   **Editor** (es una cuenta de robot, no una persona).
7. En la primera fila de la hoja agrega los encabezados: `Fecha`, `Origen`,
   `Nombre`, `Ciudad`, `WhatsApp`, `Email`, `Área`, `Detalle`.
8. Copia el ID de la hoja desde su URL — es la parte entre `/d/` y `/edit`:
   `https://docs.google.com/spreadsheets/d/`**`ESTE_ID`**`/edit`.
9. Agrega en Vercel → Environment Variables:
   - `GOOGLE_SHEETS_SPREADSHEET_ID` → el ID del paso anterior.
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL` → el `client_email` del paso 5.
   - `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` → el `private_key` completo del paso 5
     (incluyendo las líneas `-----BEGIN/END PRIVATE KEY-----`).
10. Redeploy.

Si estas variables no están configuradas, el sitio sigue funcionando normal
(correo y validación intactos); solo no se guarda la fila en la hoja.

## Build de producción

```bash
npm run build
npm run start
```
