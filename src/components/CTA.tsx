import Link from "next/link";
import { MessageCircle, Phone, Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { contactPath } from "@/lib/contact";

type Props = {
  title?: string;
  text?: string;
  /** Mensaje con el que se abre WhatsApp. */
  whatsapp?: string;
  /** Destino del formulario (por ejemplo con ?servicio=...). */
  formHref?: string;
};

export default function CTA({
  title = "¿Listo para una operación TI sin interrupciones?",
  text = "Escríbenos hoy y agenda una consulta gratuita. Te mostramos cómo optimizar tu tecnología y reducir costos operativos.",
  whatsapp = "Hola, quiero agendar una consulta gratuita.",
  formHref = `${contactPath}?tipo=cotizacion`,
}: Props) {
  return (
    <section id="contacto" className="relative overflow-hidden bg-brand-green">
      <div aria-hidden="true" className="bg-grid animate-grid-drift absolute -inset-11 opacity-25" />
      <div aria-hidden="true" data-parallax="0.3" className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
      <div data-reveal="zoom" className="relative mx-auto max-w-5xl px-5 py-16 text-center lg:px-8 lg:py-20">
        <h2 className="font-heading text-3xl font-bold text-brand-ink sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-ink/80">
          {text}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink(whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle size={18} />
            Escríbenos por WhatsApp
          </a>
          <Link
            href={formHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-ink shadow-lg transition-transform hover:scale-105"
          >
            <Send size={18} />
            Solicitar cotización
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-ink px-7 py-3.5 text-sm font-bold text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
          >
            <Phone size={18} />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
