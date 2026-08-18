"use client";

import Reveal from "./Reveal";
import { useConsultationForm } from "@/hooks/useConsultationForm";
import { consultationAreas, whatsappLink } from "@/lib/site-config";

export default function WhatsAppBanner() {
  const { values, errors, status, errorMessage, setField, blurField, submit } =
    useConsultationForm("whatsapp-banner");

  return (
    <section className="wa-banner">
      <div className="wa-banner-inner">
        <Reveal className="wa-left-col">
          <div className="wa-badge">Sin Costo · Sin Compromiso</div>
          <h2>¿Tu caso no puede esperar?</h2>
          <p className="sub">
            Agenda una consulta online gratuita hoy mismo y recibe orientación jurídica
            profesional desde donde estés.
          </p>
          <div className="wa-feature">
            <div className="ic">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            Consulta Online Gratuita
          </div>
          <div className="wa-cta-block">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-wa">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.2c-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.2.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1 0-.2-.1-.5-.2zm-5.5 7.5h0a9.85 9.85 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.92 9.92 0 0 1-1.5-5.2c0-5.5 4.5-9.9 10-9.9a9.86 9.86 0 0 1 7 2.9 9.74 9.74 0 0 1 2.9 7c-.1 5.4-4.5 9.8-10.1 9.8zm8.4-18.3A11.83 11.83 0 0 0 12 .1a11.91 11.91 0 0 0-11.9 11.9c0 2.1.6 4.1 1.6 5.9L.1 24l6.3-1.6a12.05 12.05 0 0 0 5.7 1.4h0c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" />
              </svg>
              Escribir por WhatsApp
            </a>
            <small>Respuesta en menos de 24 horas</small>
          </div>
        </Reveal>

        <Reveal className="wa-form-col">
          <h3>Cuéntanos tu Caso</h3>
          <div className="form-sub">Recibe orientación jurídica personalizada</div>
          <form className="wa-form" noValidate onSubmit={submit}>
            <div className="form-row">
              <div className={`field${errors.name ? " error" : ""}`}>
                <input
                  type="text"
                  placeholder="Nombre completo *"
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  onBlur={() => blurField("name")}
                />
                <div className="err-msg">{errors.name}</div>
              </div>
              <div className={`field${errors.city ? " error" : ""}`}>
                <input
                  type="text"
                  placeholder="Ciudad *"
                  value={values.city}
                  onChange={(e) => setField("city", e.target.value)}
                  onBlur={() => blurField("city")}
                />
                <div className="err-msg">{errors.city}</div>
              </div>
            </div>
            <div className="form-row">
              <div className={`field${errors.phone ? " error" : ""}`}>
                <input
                  type="tel"
                  placeholder="+593 99 000 0000"
                  value={values.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  onBlur={() => blurField("phone")}
                />
                <div className="err-msg">{errors.phone}</div>
              </div>
              <div className={`field${errors.email ? " error" : ""}`}>
                <input
                  type="email"
                  placeholder="Correo electrónico *"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  onBlur={() => blurField("email")}
                />
                <div className="err-msg">{errors.email}</div>
              </div>
            </div>
            <div className={`field${errors.area ? " error" : ""}`}>
              <select
                value={values.area}
                onChange={(e) => setField("area", e.target.value)}
                onBlur={() => blurField("area")}
              >
                <option value="">Área de consulta *</option>
                {consultationAreas.map((area) => (
                  <option key={area}>{area}</option>
                ))}
              </select>
              <div className="err-msg">{errors.area}</div>
            </div>
            <div className={`field${errors.detail ? " error" : ""}`}>
              <textarea
                rows={4}
                placeholder="Detalle de tu consulta *"
                value={values.detail}
                onChange={(e) => setField("detail", e.target.value)}
                onBlur={() => blurField("detail")}
              />
              <div className="err-msg">{errors.detail}</div>
            </div>
            <button type="submit" className="btn-submit-gold" disabled={status === "loading"}>
              {status === "loading" ? "Enviando…" : "Enviar Consulta →"}
            </button>
            <div className="foot-note">🔒 Tu información es estrictamente confidencial</div>
            <div className={`wa-form-success${status === "success" ? " show" : ""}`}>
              ✓ Consulta enviada. Te contactaré en menos de 24 horas.
            </div>
            <div className={`wa-form-error${status === "error" ? " show" : ""}`}>
              {errorMessage || "No se pudo enviar tu consulta. Inténtalo de nuevo."}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
