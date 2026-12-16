import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contactPath, slugify } from "@/lib/contact";
import { consultingPath, navLinks, privacyPath, remoteSupportPath, site, webDesignPath } from "@/lib/site";

// Los servicios sin página propia llevan a su tarjeta en el inicio, no al principio de la página.
const serviceLinks = [
  { label: "Consultoría de Sistemas", href: consultingPath },
  { label: "Servicios Cloud AWS", href: `/#${slugify("Servicios Cloud AWS")}` },
  { label: "Diseño de Páginas Web", href: webDesignPath },
  { label: "Soporte Técnico Remoto", href: remoteSupportPath },
  { label: "Seguridad Informática", href: `/#${slugify("Seguridad Informática")}` },
  { label: "Soporte a Redes", href: `/#${slugify("Soporte a Redes")}` },
  { label: "Soporte a Hardware", href: `/#${slugify("Soporte a Hardware")}` },
  { label: "Soluciones con Inteligencia Artificial", href: "/#ia" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/logo-header.webp"
              alt={site.legalName}
              width={232}
              height={160}
              className="h-14 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Soluciones TI que tu empresa merece. Más de 15 años apoyando a
              pequeñas y medianas empresas en Panamá.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Navegación
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Servicios
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-green"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Contacto
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <Link
                  href={contactPath}
                  className="flex items-start gap-3 text-sm font-semibold text-white/80 transition-colors hover:text-brand-green"
                >
                  <Send size={18} className="mt-0.5 shrink-0" />
                  Formulario de contacto
                </Link>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-brand-green"
                >
                  <Phone size={18} className="mt-0.5 shrink-0" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-brand-green"
                >
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-brand-green"
                >
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  {site.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {site.legalName}. Todos los derechos
            reservados.
          </p>
          <Link
            href={privacyPath}
            className="text-xs text-white/60 underline-offset-4 transition-colors hover:text-brand-green hover:underline"
          >
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
