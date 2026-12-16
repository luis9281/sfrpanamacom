export const site = {
  name: "SFR Panamá",
  legalName: "System FR Panamá",
  url: "https://www.sfrpanama.com",
  gaId: "G-M577BGMMF1",
  title: "SFR Panamá | Soporte técnico, Cloud AWS e IA para empresas",
  description:
    "Soporte técnico outsourcing, consultoría TI, cloud AWS, inteligencia artificial, desarrollo web y ciberseguridad para pequeñas y medianas empresas en Panamá. Más de 15 años de experiencia y soporte 24/7.",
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
};

export const privacyPath = "/politica-de-privacidad";

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const webDesignPath = "/diseno-paginas-web";
export const remoteSupportPath = "/soporte-remoto-panama";
export const consultingPath = "/consultoria-de-sistemas";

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
    children: [
      { label: "Consultoría de Sistemas", href: consultingPath },
      { label: "Diseño Web", href: webDesignPath },
      { label: "Soporte Técnico", href: remoteSupportPath },
      { label: "Ver todos los servicios", href: "/#servicios" },
    ],
  },
  { label: "Soluciones IA", href: "/#ia" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Contacto", href: "/contacto" },
];
