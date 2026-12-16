import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const message = "Hola, quiero más información sobre sus servicios.";

/**
 * Contacto rápido.
 * - Celular: barra fija abajo con WhatsApp y Llamar (no tapa el texto como un botón flotante).
 * - Escritorio: botón flotante de WhatsApp.
 */
export default function WhatsAppFloat() {
  return (
    <>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-brand-green text-brand-ink shadow-xl transition-transform hover:scale-110 lg:flex"
      >
        <MessageCircle size={26} />
      </a>

      {/* Espacio para que la barra no tape el final del pie de página */}
      <div aria-hidden="true" className="h-[calc(3.5rem+env(safe-area-inset-bottom))] bg-brand-ink lg:hidden" />
      <nav
        aria-label="Contacto rápido"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden"
      >
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-brand-green text-sm font-bold text-brand-ink active:bg-brand-green-dark active:text-white"
        >
          <MessageCircle size={19} />
          WhatsApp
        </a>
        <a
          href={site.phoneHref}
          className="flex h-14 items-center justify-center gap-2 text-sm font-bold text-brand-ink active:bg-brand-green-light"
        >
          <Phone size={19} />
          Llamar
        </a>
      </nav>
    </>
  );
}
