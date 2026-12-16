import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { contactPath } from "@/lib/contact";
import { privacyPath, site } from "@/lib/site";

const title = "Política de privacidad";
const description =
  "Cómo System FR Panamá recoge, usa y protege los datos personales que nos envías por el sitio web, WhatsApp, teléfono o correo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: privacyPath },
  openGraph: {
    title: `${title} | SFR Panamá`,
    description,
    url: privacyPath,
    siteName: site.name,
    locale: "es_PA",
    type: "website",
  },
};

const updated = "16 de diciembre de 2026";

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Quién es responsable de tus datos",
    body: (
      <p>
        {site.legalName} (“SFR”), con oficina en {site.address}, es responsable de los datos
        personales que recibe a través de {site.url.replace("https://", "")}. Para cualquier
        consulta sobre esta política puedes escribir a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> o llamar al{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>.
      </p>
    ),
  },
  {
    title: "Qué datos recogemos",
    body: (
      <>
        <p>Solo los que tú nos das o los necesarios para que el sitio funcione:</p>
        <ul>
          <li>
            <strong>Formulario de contacto:</strong> nombre, empresa, correo, teléfono, tamaño de
            la empresa, el servicio que te interesa, el medio por el que prefieres que te
            contactemos y el mensaje que escribas.
          </li>
          <li>
            <strong>WhatsApp, llamadas y correo:</strong> tu número o correo y lo que nos cuentes
            en la conversación.
          </li>
          <li>
            <strong>Navegación:</strong> datos estadísticos de uso del sitio (páginas visitadas,
            tipo de dispositivo, ciudad aproximada) que no te identifican por nombre.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Para qué los usamos",
    body: (
      <ul>
        <li>Responder tu solicitud, enviarte una cotización o darte soporte técnico.</li>
        <li>Dar seguimiento al servicio que contrates con nosotros.</li>
        <li>Entender cómo se usa el sitio para mejorarlo.</li>
        <li>Proteger el formulario contra envíos automáticos y abuso.</li>
      </ul>
    ),
  },
  {
    title: "Lo que no hacemos",
    body: (
      <p>
        No vendemos, alquilamos ni cedemos tus datos a terceros para publicidad. No te
        agregamos a listas de correo masivo sin tu permiso.
      </p>
    ),
  },
  {
    title: "Servicios de terceros que usamos",
    body: (
      <>
        <p>Para que el sitio funcione nos apoyamos en proveedores que tratan datos por nuestra cuenta:</p>
        <ul>
          <li>
            <strong>Cloudflare</strong>: aloja el sitio y verifica que el formulario lo envía una
            persona (Turnstile).
          </li>
          <li>
            <strong>Resend</strong>: entrega a nuestro correo las solicitudes del formulario.
          </li>
          <li>
            <strong>Google Analytics</strong>: estadísticas de visitas al sitio.
          </li>
          <li>
            <strong>WhatsApp (Meta)</strong>: cuando decides escribirnos por ese medio.
          </li>
        </ul>
        <p>
          Estos proveedores pueden guardar datos en servidores fuera de Panamá, con sus propias
          medidas de seguridad.
        </p>
      </>
    ),
  },
  {
    title: "Cuánto tiempo los guardamos",
    body: (
      <p>
        Mientras sea necesario para atender tu solicitud o mantener la relación comercial, y
        luego el tiempo que exijan las obligaciones legales y contables. Después los borramos.
      </p>
    ),
  },
  {
    title: "Tus derechos",
    body: (
      <>
        <p>
          De acuerdo con la Ley 81 de 2019 sobre Protección de Datos Personales de Panamá, puedes
          pedirnos en cualquier momento:
        </p>
        <ul>
          <li>Saber qué datos tuyos tenemos (acceso).</li>
          <li>Corregirlos si están mal (rectificación).</li>
          <li>Borrarlos (cancelación).</li>
          <li>Que dejemos de usarlos para algún fin (oposición).</li>
          <li>Recibir una copia para llevarlos a otro proveedor (portabilidad).</li>
        </ul>
        <p>
          Escríbenos a <a href={`mailto:${site.email}`}>{site.email}</a> indicando qué
          necesitas. Te respondemos dentro de los plazos que establece la ley.
        </p>
      </>
    ),
  },
  {
    title: "Seguridad",
    body: (
      <p>
        El sitio usa conexión cifrada (HTTPS) y solo las personas de SFR que atienden tu
        solicitud tienen acceso a tus datos.
      </p>
    ),
  },
  {
    title: "Cambios a esta política",
    body: (
      <p>
        Si cambiamos esta política publicaremos la nueva versión en esta página con su fecha de
        actualización.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="relative overflow-hidden bg-brand-charcoal">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-green">Legal</p>
            <h1 className="font-heading mt-3 text-4xl font-bold text-white sm:text-5xl">{title}</h1>
            <p className="mt-4 text-base text-white/70">Última actualización: {updated}</p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8 lg:py-20">
          <p className="text-lg leading-relaxed text-brand-charcoal">
            En SFR usamos tus datos solo para atenderte. Aquí te explicamos qué recogemos, para qué
            y cómo puedes pedirnos que los corrijamos o borremos.
          </p>

          <div className="mt-12 space-y-10">
            {sections.map((section, i) => (
              <section key={section.title} aria-labelledby={`privacidad-${i}`}>
                <h2 id={`privacidad-${i}`} className="font-heading text-xl font-bold text-brand-ink sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-brand-charcoal-light [&_a]:font-semibold [&_a]:text-brand-green-dark [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:text-brand-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {section.body}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-14 rounded-2xl bg-brand-green-light/50 p-6 text-base leading-relaxed text-brand-charcoal">
            ¿Tienes dudas sobre tus datos?{" "}
            <Link href={contactPath} className="font-bold text-brand-green-dark underline underline-offset-4">
              Escríbenos
            </Link>{" "}
            y te respondemos.
          </p>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
