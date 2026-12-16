import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clients } from "@/lib/clients";
import { webDesignPath } from "@/lib/site";

/** Franja de clientes reales justo debajo del mensaje principal del inicio. */
export default function ClientsStrip() {
  return (
    <section aria-labelledby="clientes-titulo" className="border-b border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="clientes-titulo" className="text-sm font-bold uppercase tracking-widest text-brand-green-dark">
            Empresas panameñas que confían en SFR
          </h2>
          <Link
            href={`${webDesignPath}#portafolio`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-charcoal underline-offset-4 transition-colors hover:text-brand-green-dark hover:underline"
          >
            Ver los sitios que hicimos
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Cuadrícula de 6 columnas en escritorio: 12 clientes = dos filas parejas */}
        <ul className="mt-5 grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <li key={client.name} className="flex min-h-10 items-center leading-tight">
              {client.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-auto max-w-36 object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              ) : (
                <span className="font-heading text-[15px] font-bold text-brand-charcoal/70 xl:text-base">
                  {client.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
