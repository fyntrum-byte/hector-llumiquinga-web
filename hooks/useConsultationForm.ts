"use client";

import { useState } from "react";
import { consultationSchema, type ConsultationFieldErrors } from "@/lib/validation";

export type ConsultationFormValues = {
  name: string;
  city: string;
  phone: string;
  email: string;
  area: string;
  detail: string;
};

type FieldName = keyof ConsultationFormValues;
type Status = "idle" | "loading" | "success" | "error";

const emptyValues: ConsultationFormValues = {
  name: "",
  city: "",
  phone: "",
  email: "",
  area: "",
  detail: "",
};

export function useConsultationForm(
  source: "whatsapp-banner" | "contact-form",
  initialValues?: Partial<ConsultationFormValues>
) {
  const defaultValues = { ...emptyValues, ...initialValues };
  const [values, setValues] = useState<ConsultationFormValues>(defaultValues);
  const [errors, setErrors] = useState<ConsultationFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateField = (field: FieldName, value: string) => {
    const fieldSchema = consultationSchema.shape[field];
    const result = fieldSchema.safeParse(value);
    setErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
    return result.success;
  };

  const setField = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) validateField(field, value);
  };

  const blurField = (field: FieldName) => validateField(field, values[field]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = consultationSchema.safeParse({ ...values, source });
    if (!parsed.success) {
      const fieldErrors: ConsultationFieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as FieldName;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "No se pudo enviar tu consulta. Inténtalo de nuevo.");
      }

      setStatus("success");
      setValues(defaultValues);
      setErrors({});
      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "No se pudo enviar tu consulta. Inténtalo de nuevo."
      );
    }
  };

  return { values, errors, status, errorMessage, setField, blurField, submit };
}
