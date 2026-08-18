import { z } from "zod";

const phoneRegex = /^[\d+\-\s()]{7,}$/;

export const consultationSchema = z.object({
  name: z.string().trim().min(1, "Ingresa tu nombre."),
  city: z.string().trim().min(1, "Ingresa tu ciudad."),
  phone: z.string().trim().regex(phoneRegex, "Ingresa un número válido."),
  email: z.string().trim().email("Ingresa un correo válido."),
  area: z.string().trim().min(1, "Selecciona un área."),
  detail: z.string().trim().min(1, "Cuéntanos brevemente tu caso."),
  source: z.enum(["whatsapp-banner", "contact-form"]),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export type ConsultationFieldErrors = Partial<
  Record<keyof Omit<ConsultationInput, "source">, string>
>;
