import { requireAccess } from "@/lib/auth";
import HistoryView from "@/features/historique/history-view";

export default async function HistoriquePage() {
  await requireAccess("/historique");
  return <HistoryView />;
}
