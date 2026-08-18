import Reveal from "./Reveal";
import { bookingLink } from "@/lib/site-config";

const stats = [
  { value: "+100", label: "Clientes Defendidos" },
  { value: "+8 Años", label: "Litigación Oral Activa" },
  { value: "+50", label: "Especializaciones Certificadas" },
];

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-video-wrap">
        <video autoPlay muted loop playsInline preload="auto">
          <source src="/assets/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-overlay" />
      <div className="container">
        <Reveal className="hero-content">
          <div className="eyebrow center">
            <span style={{ margin: "0 4px" }}>⚖</span> Defensa Legal de Alto Nivel
          </div>
          <h1>
            Tu Defensa Merece
            <br />
            al <span className="gold">Mejor Estratega</span>
          </h1>
          <p className="hero-sub">
            Abogado especializado en Derecho Penal y Delitos Económicos con 8 años de experiencia
            en litigación oral. Resultados que hablan por sí solos.
          </p>
          <div className="hero-actions">
            <a href={bookingLink} target="_blank" rel="noopener" className="btn btn-gold">
              Agenda tu Consulta
            </a>
            <a href="#perfil" className="btn btn-ghost">
              Conoce mi Perfil
            </a>
          </div>
          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                {stat.label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="hero-scroll">Scroll</div>
    </header>
  );
}
