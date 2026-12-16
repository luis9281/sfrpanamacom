import ServicePageLayout, { serviceMetadata } from "@/components/ServicePageLayout";
import { getServicePage } from "@/lib/servicePages";

const page = getServicePage("/mantenimiento-de-computadoras");

export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePageLayout page={page} />;
}
