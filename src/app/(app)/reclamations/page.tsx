import { requireAccess } from "@/lib/auth";
import ReclamationsStats from "@/features/reclamations/components/reclamations-stats";
import CaseBoardLive from "@/features/reclamations/components/case-board-live";
import ComplaintDetailLive from "@/features/reclamations/components/complaint-detail-live";

export default async function ReclamationsPage() {
  await requireAccess("/reclamations");
  return (
    <div className="space-y-6">
      <ReclamationsStats />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_344px]">
        <CaseBoardLive />
        <ComplaintDetailLive />
      </div>
    </div>
  );
}
