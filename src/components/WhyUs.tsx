import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { site, terms } from "@/lib/site";

const reasons = [
  {
    title: "15+ años de experiencia",
    description: "Trayectoria comprobada apoyando pymes en Panamá.",
  },
  {
    title: "Soporte 24/7 con contrato",
    description: "Para empresas con contrato fijo, tu operación TI no se detiene.",
  },
  {
    title: `Consultas desde ${terms.consultFrom}`,
    description: "Te decimos el costo antes de empezar, sin sorpresas.",
  },
  {
    title: `Visitas en ${terms.onsiteResponse}`,
    description: "En casos fortuitos, según la distancia, o soporte remoto si la falla lo permite.",
  },
];

const values = [
  "Confianza",
  "Responsabilidad",
  "Conocimiento",
  "Soporte TI",
  "Cloud AWS",
  "Inteligencia Artificial",
  "Ciberseguridad",
  "Desarrollo Web",
  "Outsourcing TI",
];

export default function WhyUs() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-brand-green-light/40 py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-parallax="0.2" className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl" />
        <div data-parallax="-0.15" className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div data-reveal="left">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-green-dark">
              Nosotros
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-brand-ink sm:text-4xl">
              No vendemos servicios, entregamos soluciones reales
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-charcoal-light/80">
              En System FR Panamá llevamos más de 15 años ayudando a pequeñas
              y medianas empresas a resolver sus retos tecnológicos. Nuestro
              equipo de técnicos especializados trabaja en mantenimiento,
              reparaciones, servidores, seguridad, Windows, Linux y cableado
              estructurado, siempre enfocados en la continuidad de tu
              operación.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-brand-green/30 bg-white px-4 py-1.5 text-xs font-bold text-brand-charcoal"
                >
                  {value}
                </span>
              ))}
            </div>

            <dl className="mt-8 grid gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-brand-green-dark" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-brand-charcoal-light/70">Oficina</dt>
                  <dd className="mt-1 text-sm font-semibold leading-relaxed text-brand-ink">
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-brand-green-dark hover:underline"
                    >
                      {site.streetAddress}
                    </a>
                    <span className="block font-normal text-brand-charcoal-light/80">Ciudad de Panamá</span>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Image
                  src={site.contactAvatar}
                  alt="Ilustración del técnico de SFR que te atiende"
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 shrink-0 rounded-full ring-2 ring-brand-green/30"
                />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-brand-charcoal-light/70">Te atiende</dt>
                  <dd className="mt-1 text-sm font-semibold leading-relaxed text-brand-ink">
                    {site.contactRole}
                    <a
                      href={site.phoneHref}
                      className="block font-normal text-brand-charcoal-light/80 hover:text-brand-green-dark"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div data-reveal="right" className="relative">
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-green/40"
            />
            <div
              aria-hidden="true"
              className="animate-spin-slower pointer-events-none absolute left-1/2 top-1/2 h-[105%] w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-green/20"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-green shadow-[0_0_12px_rgba(124,194,66,0.8)]" />
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white p-10 shadow-xl">
              <Image
                src="/images/logo-full.webp"
                alt="System FR Panamá"
                width={768}
                height={685}
                className="mx-auto h-auto w-full max-w-sm"
              />
            </div>
          </div>
        </div>

        <div
          data-reveal-stagger="up"
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <CheckCircle2 className="text-brand-green" size={26} />
              <h3 className="font-heading mt-4 text-base font-bold text-brand-ink">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal-light/80">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
