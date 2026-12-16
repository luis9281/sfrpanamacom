import { Clock, MonitorSmartphone, Wallet } from "lucide-react";
import { terms } from "@/lib/site";

export const termItems = [
  {
    icon: Wallet,
    value: `Desde ${terms.consultFrom}`,
    label: "por consulta técnica",
    text: "Te decimos el costo antes de empezar. Sin sorpresas.",
  },
  {
    icon: Clock,
    value: terms.onsiteResponse,
    label: "para visitas en sitio",
    text: "En casos fortuitos, según la distancia. Con contrato fijo, soporte 24/7.",
  },
  {
    icon: MonitorSmartphone,
    value: "Soporte remoto",
    label: "cuando la falla lo permite",
    text: "Si se puede resolver a distancia, nos conectamos sin esperar la visita.",
  },
];

/** Precio y tiempos de respuesta: la respuesta a “¿cuánto cuesta y cuándo llegan?”. */
export default function ServiceTerms({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  // Oscuro (encabezado de las páginas de servicio): filas, para que quepa en media columna.
  if (dark) {
    return (
      <ul className="space-y-3">
        {termItems.map((item) => (
          <li key={item.label} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green">
              <item.icon size={21} />
            </span>
            <div>
              <p className="text-base text-white">
                <span className="font-heading text-xl font-extrabold">{item.value}</span>{" "}
                <span className="font-semibold text-brand-green">{item.label}</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {termItems.map((item) => (
        <li key={item.label} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <item.icon size={22} className="text-brand-green-dark" />
          <p className="font-heading mt-4 text-2xl font-extrabold text-brand-ink">{item.value}</p>
          <p className="text-sm font-bold text-brand-green-dark">{item.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-brand-charcoal-light/80">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
