import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceTerms from "@/components/ServiceTerms";
import { contactPath } from "@/lib/contact";

/** Inicio: responde “¿cuánto cuesta y cuándo llegan?” antes de que el cliente tenga que preguntar. */
export default function TermsSection() {
  return (
    <section id="precios" className="scroll-mt-24 bg-brand-green-light/40 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-green-dark">Precios y tiempos</p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-brand-ink sm:text-4xl">
              Sabes cuánto cuesta y cuándo llegamos
            </h2>
          </div>
          <Link
            href={`${contactPath}?tipo=cotizacion`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green-dark underline-offset-4 hover:underline"
          >
            Pedir una cotización por escrito
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-10">
          <ServiceTerms />
        </div>
      </div>
    </section>
  );
}
