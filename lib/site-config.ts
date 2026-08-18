export const siteConfig = {
  name: "Héctor Llumiquinga",
  role: "Abogado Defensor Privado",
  email: "hectoralexander14@hotmail.com",
  phoneDisplay: "+593 99 593 2136",
  whatsappNumber: "593995932136",
  location: "Sangolquí, Rumiñahui — Ecuador",
} as const;

export const whatsappLink = () => "https://wa.link/8leq4u";

export const bookingLink = "https://calendar.app.google/88mxehxtVbFC9vVXA";

export const navLinks = [
  { href: "#top", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#perfil", label: "Perfil" },
  { href: "#contacto", label: "Contacto" },
];

// TODO: reemplazar con URLs reales de redes sociales del abogado.
export const socialLinks = {
  instagram: "https://www.instagram.com/hectorllumiquingamarcillo?igsh=MXY2bHVmdTl2OWg5bw==",
  linkedin: "#",
  facebook: "#",
  tiktok: "#",
};

export const sidebarLinks = {
  whatsapp: whatsappLink(),
  booking: bookingLink,
  instagram: socialLinks.instagram,
  email: "Info@hectorllumiquinga.lat",
};

export const consultationAreas = [
  "Derecho Penal",
  "Derecho Civil",
  "Derecho Laboral",
  "Derecho Societario",
  "Delitos Económicos y Estafas",
  "Otro",
] as const;
