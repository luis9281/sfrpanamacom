import { portfolio } from "@/lib/portfolio";

export type Client = {
  name: string;
  /** Ruta al logo en /public (por ejemplo "/images/clientes/avinco.webp"). Sin logo se muestra el nombre. */
  logo?: string;
  /** true si su sitio está en el portafolio de diseño web. */
  inPortfolio?: boolean;
};

// Clientes de otros servicios (soporte, consultoría…), además de los del portafolio web.
const otherClients: Client[] = [
  { name: "Avinco Panamá" },
  { name: "Copasecuva" },
];

export const clients: Client[] = [
  ...portfolio.map((p) => ({ name: p.name, inPortfolio: true })),
  ...otherClients,
].sort((a, b) => a.name.localeCompare(b.name, "es"));
