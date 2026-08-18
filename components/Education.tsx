import Image from "next/image";
import Reveal from "./Reveal";

const degrees = [
  {
    title: "Magíster en Derecho Procesal Penal y Litigación Oral",
    description: "Especialización de posgrado en argumentación oral y proceso penal moderno.",
    image: "/education/maestria.jpg",
    alt: "Graduación de posgrado",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4}>
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "Abogado de los Tribunales y Juzgados de la República",
    description: "Habilitado para ejercer en todas las instancias del sistema judicial ecuatoriano.",
    image: "/education/tribunales.jpg",
    alt: "Interior de un tribunal",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4}>
        <path d="M12 3v18M5 8h14M7 8l-3 7a4 4 0 0 0 6 0L7 8zm10 0l-3 7a4 4 0 0 0 6 0l-3-7z" />
      </svg>
    ),
  },
];

const certifications = [
  "Formación Legislativa — Asamblea Nacional / UTPL · 120h",
  "Acción de Protección — Latin Iuris · 60h",
  "Prevención de Lavado de Activos — UAFE",
  "Administración Integral de Riesgos — SEPS",
  "Gestión de Riesgo Operativo — SEPS · 14h",
  "Constitución y Ejercicio de Derechos en GADs · 60h",
  "Justicia y Crimen Organizado — Fundación Ciudadanía y Desarrollo",
];

const certIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="5" />
    <path d="M9 12.5 7 21l5-3 5 3-2-8.5" />
  </svg>
);

export default function Education() {
  return (
    <section className="education section-pad" id="formacion">
      <div className="education-watermark" aria-hidden="true">
        <Image src="/watermarks/law-books.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="container">
        <Reveal className="section-head">
          <div className="eyebrow center">Formación</div>
          <h2>Preparación Académica Continua</h2>
          <p>Conocimiento riguroso, en constante actualización</p>
        </Reveal>

        <h3 className="edu-subhead">Formación Académica</h3>
        <div className="edu-story">
          {degrees.map((degree, i) => {
            const parity = i % 2 === 0 ? "odd" : "even";
            return (
              <Reveal className={`edu-story-item ${parity}`} key={degree.title}>
                <div className="edu-story-card">
                  <div className="edu-story-media">
                    <Image
                      src={degree.image}
                      alt={degree.alt}
                      fill
                      sizes="(max-width: 980px) 100vw, 260px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="edu-story-body">
                    <div className="edu-story-icon">{degree.icon}</div>
                    <h4>{degree.title}</h4>
                    <p>{degree.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <h3 className="edu-subhead">Especialización Continua</h3>
        <Reveal className="edu-tiles edu-tiles-compact">
          {certifications.map((cert) => (
            <div className="edu-tile" key={cert}>
              <div className="edu-tile-media">
                <Image
                  src="/education/certificaciones.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 980px) 45vw, 190px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="edu-tile-scrim" />
              <div className="edu-tile-icon">{certIcon}</div>
              <span>{cert}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
