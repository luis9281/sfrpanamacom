import ServicePageLayout, { serviceMetadata } from "@/components/ServicePageLayout";
import { getServicePage } from "@/lib/servicePages";

const page = getServicePage("/redes-y-cableado-estructurado");

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePageLayout page={page} />;
}
