import Image from "next/image";
import { siteConfig, whatsappLink } from "@/lib/site-config";

const footerNav = [
  { href: "#top", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#perfil", label: "Perfil" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand-col">
            <Image
              src="/assets/logo-color.png"
              alt={siteConfig.name}
              className="footer-logo"
              width={127}
              height={90}
            />
            <p className="footer-tagline">Defensa legal con estrategia, integridad y resultados.</p>
          </div>
          <div className="footer-col">
            <h4>Navegación</h4>
            <div className="footer-nav">
              {footerNav.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h4>Contacto Directo</h4>
            <div className="footer-contact">
              <div>📱 {siteConfig.phoneDisplay}</div>
              <div>📧 {siteConfig.email}</div>
              <div>📍 Sangolquí, Ecuador</div>
            </div>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-wa btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.2c-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.2.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1 0-.2-.1-.5-.2zm-5.5 7.5h0a9.85 9.85 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.92 9.92 0 0 1-1.5-5.2c0-5.5 4.5-9.9 10-9.9a9.86 9.86 0 0 1 7 2.9 9.74 9.74 0 0 1 2.9 7c-.1 5.4-4.5 9.8-10.1 9.8zm8.4-18.3A11.83 11.83 0 0 0 12 .1a11.91 11.91 0 0 0-11.9 11.9c0 2.1.6 4.1 1.6 5.9L.1 24l6.3-1.6a12.05 12.05 0 0 0 5.7 1.4h0c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Héctor Llumiquinga — Abogado Defensor Privado. Todos los
          derechos reservados.
        </div>
      </div>
    </footer>
  );
}
