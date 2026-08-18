import Image from "next/image";
import Reveal from "./Reveal";

const pillars = [
  {
    label: "Litigación Oral",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" />
      </svg>
    ),
  },
  {
    label: "Derecho Penal",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M5 8h14M7 8l-3 7a4 4 0 0 0 6 0L7 8zm10 0l-3 7a4 4 0 0 0 6 0l-3-7z" />
      </svg>
    ),
  },
  {
    label: "Sector Financiero",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />
      </svg>
    ),
  },
  {
    label: "Consultoría Internacional",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section className="about section-pad" id="perfil">
      <div
        className="about-blur-bg"
        style={{ backgroundImage: "url(/assets/hector-portrait.jpg)" }}
        aria-hidden="true"
      />
      <div className="about-media">
        <Image
          src="/assets/hector-portrait.jpg"
          alt="Héctor Llumiquinga, Abogado Defensor Privado"
          fill
          sizes="(max-width: 980px) 100vw, 56vw"
          style={{ objectFit: "cover", objectPosition: "center 20%" }}
        />
      </div>
      <div className="about-scrim" />
      <div className="about-edge-fade" aria-hidden="true" />
      <div className="container">
        <Reveal className="about-text">
          <div className="eyebrow">Sobre mí</div>
          <h2>
            Estrategia Jurídica que{" "}
            <em style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: 400 }}>
              Marca la Diferencia
            </em>
          </h2>
          <p>
            Soy <strong>Héctor Llumiquinga</strong>, Abogado de los Tribunales y Juzgados de la
            República del Ecuador, con Maestría en Derecho Procesal Penal y Litigación Oral. Mi
            trayectoria de 8 años está construida sobre casos reales, argumentos sólidos y una
            defensa técnica que no deja cabos sueltos.
          </p>
          <p>
            Mi especialización en delitos económicos y el sector financiero cooperativo me
            permite anticipar estrategias, proteger tus derechos y representarte con la precisión
            que cada caso exige.
          </p>
          <div className="about-pillars">
            {pillars.map((pillar) => (
              <div className="pillar" key={pillar.label}>
                <div className="pillar-icon">{pillar.icon}</div>
                <div className="pillar-rule" />
                <div className="pillar-label">{pillar.label}</div>
              </div>
            ))}
          </div>
          <a href="#formacion" className="btn btn-gold">
            Ver mi Trayectoria Completa
          </a>
        </Reveal>
      </div>
    </section>
  );
}
