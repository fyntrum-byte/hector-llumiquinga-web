"use client";

import Reveal from "./Reveal";
import { useConsultationForm } from "@/hooks/useConsultationForm";
import { consultationAreas, siteConfig, whatsappLink } from "@/lib/site-config";

export default function Contact() {
  const { values, errors, status, errorMessage, setField, blurField, submit } = useConsultationForm(
    "contact-form",
    { area: consultationAreas[0] }
  );

  return (
    <section className="contact" id="contacto">
      <div className="contact-grid">
        <Reveal className="contact-info">
          <div className="eyebrow">Contacto</div>
          <h2>¿Listo para Defender tus Derechos?</h2>
          <p>
            Cuéntame tu caso y te orientaré con honestidad sobre las mejores opciones legales
            disponibles. Tu información es 100% confidencial.
          </p>
          <ul className="contact-list">
            <li>
              <div className="ic">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M4 6l8 6 8-6" />
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                </svg>
              </div>
              {siteConfig.email}
            </li>
            <li>
              <div className="ic">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              {siteConfig.phoneDisplay}
            </li>
            <li>
              <div className="ic">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              {siteConfig.location}
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="btn btn-wa"
            style={{ width: "100%", maxWidth: 360 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.2c-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.2.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1 0-.2-.1-.5-.2zm-5.5 7.5h0a9.85 9.85 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.92 9.92 0 0 1-1.5-5.2c0-5.5 4.5-9.9 10-9.9a9.86 9.86 0 0 1 7 2.9 9.74 9.74 0 0 1 2.9 7c-.1 5.4-4.5 9.8-10.1 9.8zm8.4-18.3A11.83 11.83 0 0 0 12 .1a11.91 11.91 0 0 0-11.9 11.9c0 2.1.6 4.1 1.6 5.9L.1 24l6.3-1.6a12.05 12.05 0 0 0 5.7 1.4h0c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" />
            </svg>
            Contactar por WhatsApp
          </a>
        </Reveal>

        <Reveal className="contact-form-col">
          <ContactFormFields
            values={values}
            errors={errors}
            status={status}
            errorMessage={errorMessage}
            setField={setField}
            blurField={blurField}
            submit={submit}
          />
        </Reveal>
      </div>
    </section>
  );
}

type FieldsProps = ReturnType<typeof useConsultationForm>;

function ContactFormFields({ values, errors, status, errorMessage, setField, blurField, submit }: FieldsProps) {
  return (
    <form className="contact-form" noValidate onSubmit={submit}>
      <div className="form-row">
        <div className={`field${errors.name ? " error" : ""}`}>
          <label htmlFor="name">Nombre completo *</label>
          <input
            type="text"
            id="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            onBlur={() => blurField("name")}
          />
          <div className="err-msg">{errors.name}</div>
        </div>
        <div className={`field${errors.city ? " error" : ""}`}>
          <label htmlFor="city">Ciudad *</label>
          <input
            type="text"
            id="city"
            value={values.city}
            onChange={(e) => setField("city", e.target.value)}
            onBlur={() => blurField("city")}
          />
          <div className="err-msg">{errors.city}</div>
        </div>
      </div>
      <div className="form-row">
        <div className={`field${errors.phone ? " error" : ""}`}>
          <label htmlFor="phone">Número de WhatsApp *</label>
          <input
            type="tel"
            id="phone"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            onBlur={() => blurField("phone")}
          />
          <div className="err-msg">{errors.phone}</div>
        </div>
        <div className={`field${errors.email ? " error" : ""}`}>
          <label htmlFor="email">Correo electrónico *</label>
          <input
            type="email"
            id="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => blurField("email")}
          />
          <div className="err-msg">{errors.email}</div>
        </div>
      </div>
      <div className="field">
        <label htmlFor="area">Área legal de interés</label>
        <select id="area" value={values.area} onChange={(e) => setField("area", e.target.value)}>
          {consultationAreas.map((area) => (
            <option key={area}>{area}</option>
          ))}
        </select>
      </div>
      <div className={`field${errors.detail ? " error" : ""}`}>
        <label htmlFor="detail">Detalle de tu consulta *</label>
        <textarea
          id="detail"
          placeholder="Cuéntame brevemente sobre tu caso..."
          value={values.detail}
          onChange={(e) => setField("detail", e.target.value)}
          onBlur={() => blurField("detail")}
        />
        <div className="err-msg">{errors.detail}</div>
      </div>
      <button type="submit" className="btn btn-gold" style={{ width: "100%" }} disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Enviar Consulta →"}
      </button>
      <div className="form-foot">🔒 Tu información es estrictamente confidencial</div>
      <div className={`form-success${status === "success" ? " show" : ""}`}>
        ✓ Mensaje enviado correctamente. Te contactaré en menos de 24 horas.
      </div>
      <div className={`form-error${status === "error" ? " show" : ""}`}>
        {errorMessage || "No se pudo enviar tu consulta. Inténtalo de nuevo."}
      </div>
    </form>
  );
}
