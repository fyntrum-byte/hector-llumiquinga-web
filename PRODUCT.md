# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas en Sangolquí/Rumiñahui y el resto de Ecuador que enfrentan un problema legal y buscan
representación directa de un abogado defensor privado — con mayor peso en quienes enfrentan
procesos penales o delitos económicos (investigaciones, acusaciones, fraude financiero) y suelen
llegar con urgencia y necesidad de confidencialidad. Un segundo grupo, más informativo/planificado,
busca asesoría en derecho civil, laboral o societario. El formulario de contacto pide "ciudad" y
"área legal de interés", confirmando alcance nacional con base local.

## Product Purpose

Convertir visitantes en consultas agendadas (formulario o WhatsApp directo) con Héctor Llumiquinga,
comunicando que su defensa es técnica, estratégica y respaldada por resultados reales en litigación
oral. Éxito = leads calificados que completan el formulario o inician WhatsApp, con respuesta
prometida en menos de 24 horas.

## Positioning

Defensa penal y de delitos económicos con preparación técnica poco común en el mercado local:
Maestría en Derecho Procesal Penal y Litigación Oral, 8 años de litigación oral activa,
especialización en lavado de activos/fraude financiero con dominio de normativa UAFE y SEPS, y
experiencia como consultor internacional (Bolivia, 2024) en construcción normativa y seguridad
ciudadana. Es representación directa y personal (no una firma grande, no un intermediario), con
promesa explícita de confidencialidad total y respuesta en <24h.

## Operating Context

- Landing page de una sola página (Next.js App Router) con navegación por anclas: Inicio,
  Servicios, Perfil, Contacto.
- Dos puntos de conversión que comparten validación (`hooks/useConsultationForm.ts` +
  `lib/validation.ts` con Zod, servidor y cliente): el banner de WhatsApp y el formulario de la
  sección de contacto.
- El formulario envía a `app/api/consultation/route.ts`, que notifica por email vía Resend; sin
  `RESEND_API_KEY` configurada el sitio sigue funcionando (valida y muestra éxito) pero no se envía
  el correo real — solo se registra en consola del servidor.
- WhatsApp (`wa.me` directo) es el canal de contacto de mayor fricción mínima: aparece en el banner,
  en la sección de contacto y como botón flotante (`FloatingWhatsApp.tsx`).
- Seis áreas de práctica ordenadas por prioridad de exhibición: Defensa Penal, Derecho Civil,
  Derecho Laboral, Derecho Societario, Delitos Económicos y Estafas Digitales, Consultoría Jurídica
  Internacional — la primera y la quinta son la especialización insignia.

## Capabilities and Constraints

- Practicante solitario (boutique), no una firma con equipo — el sitio no debe implicar un equipo
  que no existe.
- Analítica GA4 condicional ya integrada en `app/layout.tsx`, pendiente de `NEXT_PUBLIC_GA_ID`.
- Guardado de consultas en base de datos/hoja de cálculo y notificación automática por WhatsApp
  (Make/Zapier/n8n) son mejoras opcionales, no implementadas.
- No hay integración con WhatsApp Business API (Meta Cloud API); solo enlaces directos `wa.me`.

## Brand Commitments

- Nombre: Héctor Llumiquinga, "Abogado Defensor Privado". Ubicación: Sangolquí, Rumiñahui —
  Ecuador.
- Sistema visual ya comprometido y migrado pixel-perfect desde un handoff de diseño: fondo oscuro
  ("ink"), acento dorado (`--gold: #b08d57`), tipografía serif para headings + sans para cuerpo,
  íconos de línea custom por sección. Preservar este sistema salvo que el usuario pida
  explícitamente rediseñarlo.
- Tono de voz: directo, en segunda persona ("Tu Defensa Merece al Mejor Estratega", "¿Listo para
  Defender tus Derechos?"), enfatiza honestidad, confidencialidad total y resultados reales.

## Evidence on Hand

- Estadísticas reales usadas en el hero: +100 Clientes Defendidos, +8 Años Litigación Oral Activa,
  +50 Especializaciones Certificadas.
- Biografía real en `About.tsx`: Maestría en Derecho Procesal Penal y Litigación Oral, 8 años de
  trayectoria, especialización en delitos económicos y sector financiero cooperativo.
- Las secciones de testimonios y logos de clientes se eliminaron del sitio (2026-08-11) porque solo
  contenían placeholders genéricos ("Próximamente", logos ficticios) — no reintroducir marcadores de
  posición de prueba social; solo agregar esas secciones de vuelta cuando exista contenido real que
  mostrar.
- La sección "Trayectoria Profesional" (línea de tiempo laboral) se eliminó del sitio (2026-08-18);
  su lenguaje visual (tarjetas con foto integrada, alternadas, sobre fondo oscuro con marca de agua)
  se adaptó dentro de "Formación" en su lugar. El contenido de Formación no cambió.
- Fotografía decorativa (marcas de agua de secciones, fondos de tarjetas en Servicios/Formación,
  paneles dorados de los formularios) proviene de Pexels con licencia libre — son imágenes de stock
  genéricas para ambientar, no fotos reales del cliente ni de sus casos; no reemplazar por contenido
  que implique ser real.
- **Placeholders activos que trabajo futuro NO debe tratar como reales ni reemplazar por contenido
  inventado:** URLs de redes sociales pendientes (`lib/site-config.ts` → `socialLinks`: LinkedIn,
  Facebook y TikTok siguen apuntando a `#`; Instagram ya es real). Esto es un hueco conocido
  pendiente de contenido real del cliente, no una falla de diseño a resolver visualmente.

## Product Principles

1. La defensa penal y de delitos económicos lidera la narrativa; las demás áreas de práctica
   apoyan pero no compiten por el mismo protagonismo.
2. Cada conversión debe sentirse de baja fricción y alta confianza: confidencialidad explícita,
   promesa de respuesta rápida, y WhatsApp siempre disponible como alternativa al formulario.
3. La credibilidad se construye con especificidad técnica real (normativa, credenciales, cifras),
   no con superlativos vacíos — evitar diluir esto con relleno genérico de "mejor abogado".
4. No fabricar prueba social: las secciones de testimonios y logos de clientes se retiraron del
   sitio por contener solo placeholders; solo reintroducirlas cuando el cliente entregue contenido
   real (no genérico).
5. La marca es personal y boutique — el diseño y el copy deben reflejar acceso directo a Héctor, no
   la impersonalidad de una firma grande.

## Accessibility & Inclusion

No se estableció un requisito de accesibilidad específico del producto más allá de buenas
prácticas estándar (contraste, navegación por teclado, formularios con labels asociados, que ya
usa el formulario de contacto).
