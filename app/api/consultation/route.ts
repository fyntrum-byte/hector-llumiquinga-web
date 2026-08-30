import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { google } from "googleapis";
import { consultationSchema } from "@/lib/validation";
import { siteConfig } from "@/lib/site-config";

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

type ConsultationRecord = {
  name: string;
  city: string;
  phone: string;
  email: string;
  area: string;
  detail: string;
  sourceLabel: string;
};

async function saveToSheet(data: ConsultationRecord) {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawPrivateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !rawPrivateKey) {
    // TODO: configurar GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL y
    // GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY para guardar cada consulta en Google Sheets (ver README).
    return;
  }

  try {
    const auth = new google.auth.JWT({
      email: clientEmail,
      // El valor pegado en Vercel suele traer "\n" literal en vez de saltos de línea reales.
      key: rawPrivateKey.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "A:H",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toISOString(),
            data.sourceLabel,
            data.name,
            data.city,
            data.phone,
            data.email,
            data.area,
            data.detail,
          ],
        ],
      },
    });
  } catch (err) {
    console.error("[consultation] No se pudo guardar en Google Sheets:", err);
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Cuerpo de la solicitud inválido." }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Datos inválidos.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, city, phone, email, area, detail, source } = parsed.data;
  const sourceLabel =
    source === "whatsapp-banner" ? "Banner WhatsApp (Consulta Gratuita)" : "Formulario de Contacto";

  // Se guarda en Google Sheets sin importar si el correo se envía o falla — la hoja es
  // el registro de respaldo de cada consulta recibida.
  await saveToSheet({ name, city, phone, email, area, detail, sourceLabel });

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL || siteConfig.email;

  if (!apiKey) {
    // TODO: configurar RESEND_API_KEY en .env.local para enviar correos reales.
    // La consulta se valida y se registra en el log del servidor, pero no se envía por email
    // hasta que se configure una API key de Resend. Esto permite probar el flujo del
    // formulario (loading/success) en desarrollo sin credenciales reales.
    console.warn("[consultation] RESEND_API_KEY no configurada — consulta recibida pero NO enviada por email:", {
      name,
      city,
      phone,
      email,
      area,
      detail,
      source: sourceLabel,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Sitio Web <onboarding@resend.dev>",
      to: toEmail,
      replyTo: email,
      subject: `Nueva consulta — ${area} (${sourceLabel})`,
      html: `
        <h2>Nueva consulta desde el sitio web</h2>
        <p><strong>Origen:</strong> ${sourceLabel}</p>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Ciudad:</strong> ${escapeHtml(city)}</p>
        <p><strong>WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Área de consulta:</strong> ${escapeHtml(area)}</p>
        <p><strong>Detalle:</strong></p>
        <p>${escapeHtml(detail).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("[consultation] Resend error:", error);
      return NextResponse.json(
        { message: "No se pudo enviar el correo. Inténtalo de nuevo más tarde." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[consultation] Unexpected error sending email:", err);
    return NextResponse.json(
      { message: "No se pudo enviar tu consulta. Inténtalo de nuevo más tarde." },
      { status: 500 }
    );
  }

  // TODO (opcional): disparar notificación automática por WhatsApp vía Make/Zapier/n8n.

  return NextResponse.json({ ok: true, delivered: true });
}
