import { requireAccess } from "@/lib/auth";
import ServicesView from "@/features/services/services-view";

export default async function ServicesPage() {
  await requireAccess("/services");
  return <ServicesView />;
}
