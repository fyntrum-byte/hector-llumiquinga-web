"use client";

import { useEffect, useState } from "react";
import { sidebarLinks } from "@/lib/site-config";

function copyWithExecCommand(text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      const ok = document.execCommand("copy");
      ok ? resolve() : reject(new Error("execCommand copy failed"));
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(textarea);
    }
  });
}

async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Permission denied or unavailable — fall back to the legacy method below.
    }
  }
  return copyWithExecCommand(text);
}

export default function SocialSidebar() {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await copyToClipboard(sidebarLinks.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${sidebarLinks.email}`;
    }
  };

  return (
    <aside className={`social-sidebar${mounted ? " visible" : ""}`} aria-label="Contacto rápido">
      <a
        href={sidebarLinks.whatsapp}
        target="_blank"
        rel="noopener"
        className="social-sidebar-btn"
        aria-label="Escríbenos por WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.2c-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.2.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1 0-.2-.1-.5-.2zm-5.5 7.5h0a9.85 9.85 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.92 9.92 0 0 1-1.5-5.2c0-5.5 4.5-9.9 10-9.9a9.86 9.86 0 0 1 7 2.9 9.74 9.74 0 0 1 2.9 7c-.1 5.4-4.5 9.8-10.1 9.8zm8.4-18.3A11.83 11.83 0 0 0 12 .1a11.91 11.91 0 0 0-11.9 11.9c0 2.1.6 4.1 1.6 5.9L.1 24l6.3-1.6a12.05 12.05 0 0 0 5.7 1.4h0c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" />
        </svg>
        <span className="social-sidebar-tip">WhatsApp</span>
      </a>

      <a
        href={sidebarLinks.booking}
        target="_blank"
        rel="noopener"
        className="social-sidebar-btn"
        aria-label="Reservar una cita"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
          <path d="M9 15l2 2 4-4" />
        </svg>
        <span className="social-sidebar-tip">Reservar Cita</span>
      </a>

      <a
        href={sidebarLinks.instagram}
        target="_blank"
        rel="noopener"
        className="social-sidebar-btn"
        aria-label="Síguenos en Instagram"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
        <span className="social-sidebar-tip">Instagram</span>
      </a>

      <button
        type="button"
        onClick={handleCopyEmail}
        className="social-sidebar-btn"
        aria-label="Copiar correo electrónico"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path d="M4 6l8 6 8-6" />
          <rect x="3" y="5" width="18" height="14" rx="1" />
        </svg>
        <span className="social-sidebar-tip" role="status">
          {copied ? "¡Correo copiado!" : "Copiar correo"}
        </span>
      </button>
    </aside>
  );
}
