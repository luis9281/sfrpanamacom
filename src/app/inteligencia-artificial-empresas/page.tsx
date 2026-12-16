import ServicePageLayout, { serviceMetadata } from "@/components/ServicePageLayout";
import { getServicePage } from "@/lib/servicePages";

const page = getServicePage("/inteligencia-artificial-empresas");

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePageLayout page={page} />;
}
