import { requireAccess } from "@/lib/auth";
import AccueilStats from "@/features/accueil/components/accueil-stats";
import QueueTableLive from "@/features/accueil/components/queue-table-live";
import ComplaintsPanelLive from "@/features/accueil/components/complaints-panel-live";
import QuickActionsLive from "@/features/accueil/components/quick-actions-live";
import ActiveCallWidget from "@/features/accueil/components/active-call-widget";
import ClientSearch from "@/components/shared/client-search";

export default async function AccueilPage() {
  await requireAccess("/");
  return (
    <div className="space-y-6">
      <section className="rounded-[15px] bg-white p-4 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h2 className="mb-3 text-sm font-bold text-ink">Recherche client</h2>
        <ClientSearch />
      </section>

      <AccueilStats />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_344px]">
        <QueueTableLive />

        <div className="space-y-6">
          <ComplaintsPanelLive />
          <QuickActionsLive />
        </div>
      </div>

      <ActiveCallWidget />
    </div>
  );
}
