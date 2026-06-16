import { requireAccess } from "@/lib/auth";
import QueueStats from "@/features/fil-attente/queue-stats";
import QueueTableLive from "@/features/accueil/components/queue-table-live";

export default async function FilAttentePage() {
  await requireAccess("/fil-attente");
  return (
    <div className="space-y-6">
      <QueueStats />
      <QueueTableLive />
    </div>
  );
}
