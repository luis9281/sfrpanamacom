import type { MetadataRoute } from "next";
import { consultingPath, privacyPath, remoteSupportPath, site, webDesignPath } from "@/lib/site";
import { portfolio } from "@/lib/portfolio";
import { contactPath } from "@/lib/contact";
import { servicePages } from "@/lib/servicePages";

export const dynamic = "force-static";

/*
 * Fecha de la última modificación REAL del contenido de cada página.
 * Antes se usaba la fecha del build, que cambiaba en cada despliegue aunque la
 * página no cambiara; Google deja de confiar en un lastmod que siempre es "hoy".
 * Al cambiar el contenido de una página, actualiza su fecha aquí.
 */
const updated = {
  home: "2026-12-16",
  webDesign: "2026-12-16",
  remoteSupport: "2026-12-16",
  consulting: "2026-12-16",
  services: "2026-12-16",
  contact: "2026-12-16",
  privacy: "2026-12-16",
};

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const img = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Portada
    {
      url: url("/"),
      lastModified: updated.home,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        img("/images/logo-full.jpg"),
        ...["soporte-remoto-1200", "paginas-web-1600", "consultoria-it-1600", "hosting-1600"].map((name) =>
          img(`/images/hero/${name}.webp`),
        ),
      ],
    },

    // Servicios con diseño propio
    {
      url: url(remoteSupportPath),
      lastModified: updated.remoteSupport,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["mesa-de-ayuda", "tecnico-monitores", "diagnostico-laptop", "tecnico-servidores"].map((name) =>
        img(`/images/soporte-remoto/${name}.webp`),
      ),
    },
    {
      url: url(webDesignPath),
      lastModified: updated.webDesign,
      changeFrequency: "monthly",
      priority: 0.9,
      // Una captura por cada sitio del portafolio: se actualiza solo al agregar clientes.
      images: portfolio.map((p) => img(`/images/portafolio/${p.slug}.webp`)),
    },
    {
      url: url(consultingPath),
      lastModified: updated.consulting,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["equipo-de-trabajo", "revision-de-equipos"].map((name) => img(`/images/consultoria/${name}.webp`)),
    },

    // Servicios con la plantilla común
    ...servicePages.map((page) => ({
      url: url(page.path),
      lastModified: updated.services,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // Contacto y legales
    {
      url: url(contactPath),
      lastModified: updated.contact,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: url(privacyPath),
      lastModified: updated.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
