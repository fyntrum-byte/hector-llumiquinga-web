"use client";

import Image from "next/image";
import { useState } from "react";
import { useScrollNav } from "@/hooks/useScrollNav";
import { bookingLink, navLinks, siteConfig } from "@/lib/site-config";

export default function Navbar() {
  const scrolled = useScrollNav();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navClasses = ["nav", scrolled ? "scrolled" : "", mobileOpen ? "mobile-open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClasses}>
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setMobileOpen(false)}>
          <Image
            src="/assets/logo-blanco.png"
            alt={siteConfig.name}
            className="brand-logo"
            width={92}
            height={65}
            priority
          />
          <div>
            <div className="brand-name">HÉCTOR LLUMIQUINGA</div>
            <div className="brand-sub">{siteConfig.role}</div>
          </div>
        </a>

        <div className="nav-links" id="navLinks">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-cta">
          <a href={bookingLink} target="_blank" rel="noopener" className="btn btn-gold btn-sm">
            Consulta Gratuita
          </a>
          <button
            className="mobile-toggle"
            aria-label="Menú"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
