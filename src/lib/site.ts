export const site = {
  name: "SFR Panamá",
  legalName: "System FR Panamá",
  url: "https://www.sfrpanama.com",
  gaId: "G-M577BGMMF1",
  title: "SFR Panamá | Soporte técnico, Cloud AWS e IA para empresas",
  description:
    "Soporte técnico outsourcing, consultoría TI, cloud AWS, inteligencia artificial, desarrollo web y ciberseguridad para pequeñas y medianas empresas en Panamá. Más de 15 años de experiencia y soporte 24/7 para empresas con contrato.",
  phoneDisplay: "+507 6671-2959",
  phoneE164: "+50766712959",
  phoneHref: "tel:+50766712959",
  whatsappNumber: "50766712959",
  email: "ventas@sfrpanama.com",
  streetAddress: "Ave. Justo Arosemena, Edificio Vallarino, piso 4, local C",
  address: "Ave. Justo Arosemena, Edificio Vallarino, piso 4, local C, Ciudad de Panamá",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Edificio Vallarino, Avenida Justo Arosemena, Panamá"),
  contactRole: "Administrador General",
  /** Ilustración de quien atiende (no es una foto real). */
  contactAvatar: "/images/equipo/avatar-sfr.svg",
};

// Precios y tiempos: un solo lugar para cambiarlos en todo el sitio.
export const terms = {
  consultFrom: "B/.\u00a035", // espacio que no se corta de línea
  onsiteResponse: "12 a 24 horas",
};

export const privacyPath = "/politica-de-privacidad";

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const webDesignPath = "/diseno-paginas-web";
export const remoteSupportPath = "/soporte-remoto-panama";
export const consultingPath = "/consultoria-de-sistemas";
export const aiPath = "/inteligencia-artificial-empresas";

/** Todas las páginas de servicio, en el orden de los menús. Las rutas coinciden con lib/servicePages.ts. */
export const serviceLinks = [
  { label: "Soporte Técnico Remoto", href: remoteSupportPath },
  { label: "Mantenimiento de Computadoras", href: "/mantenimiento-de-computadoras" },
  { label: "Redes y Cableado", href: "/redes-y-cableado-estructurado" },
  { label: "Seguridad Informática", href: "/seguridad-informatica" },
  { label: "Cloud AWS", href: "/servicios-cloud-aws" },
  { label: "Hosting, Dominios y Correo", href: "/hosting-dominios-correo-panama" },
  { label: "Diseño de Páginas Web", href: webDesignPath },
  { label: "Desarrollo de Aplicaciones", href: "/desarrollo-de-aplicaciones" },
  { label: "Inteligencia Artificial", href: aiPath },
  { label: "Consultoría de Sistemas", href: consultingPath },
];

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navLinks: NavLink[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Servicios",
    href: "/#servicios",
    children: [...serviceLinks, { label: "Ver todos los servicios", href: "/#servicios" }],
  },
  { label: "Soluciones IA", href: aiPath },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Contacto", href: "/contacto" },
];
