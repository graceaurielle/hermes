import { requireAccess } from "@/lib/auth";
import DashboardView from "@/features/dashboard/dashboard-view";

export default async function TableauDeBordPage() {
  await requireAccess("/tableau-de-bord");
  return <DashboardView />;
}
