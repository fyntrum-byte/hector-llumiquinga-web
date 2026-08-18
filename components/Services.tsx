"use client";

import { useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const services = [
  {
    num: "01",
    tag: "Penal",
    title: "Defensa Penal",
    description:
      "Representación técnica en procesos penales de alta complejidad. Defensa estratégica en audiencias orales, aplicación rigurosa del debido proceso y argumentación jurídica de alto nivel para proteger tu libertad y derechos constitucionales.",
    image: "/services/penal.jpg",
  },
  {
    num: "02",
    tag: "Civil",
    title: "Derecho Civil",
    description:
      "Asesoría y representación en conflictos civiles: contratos, obligaciones, responsabilidad civil, bienes e inmuebles. Soluciones jurídicas efectivas que protegen tu patrimonio y resuelven disputas con fundamento legal sólido.",
    image: "/services/civil.jpg",
  },
  {
    num: "03",
    tag: "Laboral",
    title: "Derecho Laboral",
    description:
      "Defensa de trabajadores y empresas en conflictos laborales: despidos intempestivos, acoso laboral, liquidaciones y negociaciones colectivas. Tu estabilidad económica y derechos laborales, siempre protegidos.",
    image: "/services/laboral.jpg",
  },
  {
    num: "04",
    tag: "Societario",
    title: "Derecho Societario",
    description:
      "Constitución de empresas, contratos societarios, fusiones, conflictos entre socios y cumplimiento normativo corporativo. Blindaje jurídico para que tu empresa opere con seguridad y estructura legal impecable.",
    image: "/services/societario.jpg",
  },
  {
    num: "05",
    tag: "Económico",
    title: "Delitos Económicos & Estafas Digitales",
    description:
      "Especialización profunda en lavado de activos, fraude financiero, estafas digitales y delitos cibernéticos. Análisis forense-jurídico con dominio de normativa UAFE y SEPS para defensa y prevención de riesgos económicos.",
    image: "/services/economicos.jpg",
  },
  {
    num: "06",
    tag: "Internacional",
    title: "Consultoría Jurídica Internacional",
    description:
      "Asesoría legal estratégica para instituciones, gobiernos locales y organizaciones. Experiencia en construcción normativa municipal y marcos legales de seguridad ciudadana, con visión internacional y enfoque preventivo.",
    image: "/services/internacional.jpg",
  },
];

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".service-card");
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <section className="services section-pad" id="servicios">
      <div className="services-watermark" aria-hidden="true">
        <Image src="/services/watermark.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="container">
        <Reveal className="services-head">
          <div className="services-head-left">
            <div className="eyebrow">Áreas de Práctica</div>
            <h2>Áreas de Práctica Legal</h2>
          </div>
          <div className="services-head-right">
            <p>Defensa especializada en cada frente jurídico</p>
            <div className="services-nav">
              <button
                type="button"
                className="services-nav-btn"
                aria-label="Área anterior"
                onClick={() => scrollByCard(-1)}
              >
                ‹
              </button>
              <button
                type="button"
                className="services-nav-btn"
                aria-label="Siguiente área"
                onClick={() => scrollByCard(1)}
              >
                ›
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal className="services-track" as="div">
          <div className="services-track-inner" ref={trackRef}>
            {services.map((service) => (
              <article className="service-card" key={service.num}>
                <div className="service-card-media">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 980px) 78vw, 320px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="service-card-scrim" />
                <span className="service-tag">{service.tag}</span>
                <span className="service-num">{service.num}</span>
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <a
                  href="#contacto"
                  className="service-card-arrow"
                  aria-label={`Consultar sobre ${service.title}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
