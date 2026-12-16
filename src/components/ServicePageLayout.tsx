import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import ClientsStrip from "@/components/ClientsStrip";
import ServiceTerms from "@/components/ServiceTerms";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollEffects from "@/components/ScrollEffects";
import HeroCubes from "@/components/HeroCubes";
import type { ServicePage } from "@/lib/servicePages";
import { contactPath, slugify } from "@/lib/contact";
import { serviceLinks, site, whatsappLink } from "@/lib/site";

export function serviceMetadata(page: ServicePage): Metadata {
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: page.path },
    openGraph: {
      title: `${page.title} | SFR Panamá`,
      description: page.description,
      url: page.path,
      siteName: site.name,
      locale: "es_PA",
      type: "website",
    },
  };
}

const primaryBtn =
  "inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-3.5 text-sm font-bold text-brand-ink shadow-lg shadow-brand-green/20 transition-transform hover:scale-105 hover:bg-brand-green-dark hover:text-white";
const ghostBtn =
  "inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:border-brand-green hover:text-brand-green";

/** Plantilla común para las páginas de servicio sin diseño propio. */
export default function ServicePageLayout({ page }: { page: ServicePage }) {
  const formHref = `${contactPath}?tipo=cotizacion&servicio=${slugify(page.service)}`;
  const related = page.related
    .map((href) => serviceLinks.find((l) => l.href === href))
    .filter((l): l is (typeof serviceLinks)[number] => !!l);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.title,
        serviceType: page.label,
        description: page.description,
        url: `${site.url}${page.path}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Country", name: "Panamá" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: page.label,
          itemListElement: page.includes.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item.title, description: item.text },
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${site.url}/#servicios` },
          { "@type": "ListItem", position: 3, name: page.label, item: `${site.url}${page.path}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        {/* Encabezado: mensaje + precio y tiempos a la vista */}
        <section className="relative overflow-hidden bg-brand-charcoal">
          <div className="bg-grid absolute inset-0 opacity-70" />
          <HeroCubes />
          <div className="pointer-events-none absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-brand-green/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:py-24">
            <div className="animate-fade-up">
              <nav aria-label="Ruta de navegación" className="text-xs font-semibold text-white/50">
                <Link href="/" className="hover:text-brand-green">Inicio</Link>
                <span className="mx-2">/</span>
                <Link href="/#servicios" className="hover:text-brand-green">Servicios</Link>
                <span className="mx-2">/</span>
                <span className="text-white/80">{page.label}</span>
              </nav>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-green">{page.eyebrow}</p>
              <h1 className="font-heading mt-4 text-4xl font-bold leading-tight text-balance text-white sm:text-5xl">
                {page.heading} <span className="text-brand-green">{page.highlight}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{page.intro}</p>

              <ul className="mt-7 flex flex-wrap gap-3">
                {page.chips.map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85"
                  >
                    <CheckCircle2 size={16} className="text-brand-green" />
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href={formHref} className={primaryBtn}>
                  <FileText size={18} />
                  Solicitar cotización
                </Link>
                <a href={whatsappLink(page.cta.whatsapp)} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="animate-fade-up">
              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-white/60">Cómo cobramos y cuándo llegamos</p>
              <ServiceTerms tone="dark" />
            </div>
          </div>
        </section>

        <ClientsStrip />

        {/* ¿Te pasa esto? */}
        <section className="relative overflow-hidden bg-white py-20 lg:py-24">
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
            <div data-reveal="up">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-green-dark">¿Te suena?</p>
              <h2 className="font-heading mt-3 text-3xl font-bold text-brand-ink sm:text-4xl">
                Señales de que es momento de llamarnos
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-charcoal-light/80">
                Si te pasa alguna de estas, escríbenos. Te decimos qué resolver primero y cuánto
                cuesta antes de empezar.
              </p>
            </div>
            <ul data-reveal-stagger="up" className="space-y-3">
              {page.pains.map((pain) => (
                <li
                  key={pain}
                  className="flex items-start gap-3 rounded-2xl border border-black/5 bg-brand-green-light/40 p-5 text-base font-semibold text-brand-ink"
                >
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-brand-green-dark" />
                  {pain}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="relative overflow-hidden bg-brand-green-light/40 py-20 lg:py-28">
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div data-reveal="up" className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-green-dark">Qué hacemos</p>
              <h2 className="font-heading mt-3 text-3xl font-bold text-brand-ink sm:text-4xl">
                {page.title.replace(/ en Panamá$/, "")}: lo que incluye
              </h2>
            </div>
            <div data-reveal-stagger="up" className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {page.includes.map((item) => (
                <div key={item.title} className="rounded-2xl border border-black/5 bg-white p-7 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-light text-brand-green-dark">
                    <item.icon size={22} />
                  </span>
                  <h3 className="font-heading mt-5 text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-charcoal-light/80">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section className="relative overflow-hidden bg-brand-charcoal py-20 lg:py-28">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div data-reveal="up" className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-green">Paso a paso</p>
              <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">Así trabajamos contigo</h2>
            </div>
            <ol data-reveal-stagger="up" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-7">
                  <span className="font-heading flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-base font-extrabold text-brand-ink">
                    {i + 1}
                  </span>
                  <h3 className="font-heading mt-5 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <FAQ items={page.faqs} title={`Lo que más nos preguntan sobre ${page.label}`} />

        {/* Otros servicios */}
        {related.length > 0 && (
          <section className="border-t border-black/5 bg-white py-14">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <h2 className="font-heading text-xl font-bold text-brand-ink">También te puede interesar</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-brand-green-light/30 p-5 font-bold text-brand-ink transition-colors hover:border-brand-green/40 hover:bg-brand-green-light"
                    >
                      {link.label}
                      <ArrowRight size={18} className="shrink-0 text-brand-green-dark transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <CTA title={page.cta.title} text={page.cta.text} whatsapp={page.cta.whatsapp} formHref={formHref} />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollEffects />
    </>
  );
}
