import { ClockIcon, ComplaintIcon } from "@/components/icons";
import type { Complaint } from "../types";

function ComplaintCard({ complaint }: { complaint: Complaint }) {
  return (
    <article className="flex items-start gap-3 rounded-[10px] bg-white p-3.5 shadow-[0_0_5px_0_rgba(160,160,160,0.35)]">
      <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#ffecec]">
        <ComplaintIcon className="h-5 w-5 text-danger" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-ink">{complaint.reference}</p>
        <p className="truncate text-xs text-ink">{complaint.subject}</p>
        <p className="mt-1 text-[10px] text-muted-soft">{complaint.createdAt}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end">
        <ClockIcon className="h-[22px] w-[22px] text-success" />
        <p className="mt-1 text-[10px] text-muted-soft">
          SLA - <span className="text-sm text-success">{complaint.sla}</span>
        </p>
      </div>
    </article>
  );
}

export default function ComplaintsPanel({
  complaints,
}: {
  complaints: Complaint[];
}) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink">Réclamations en cours</h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir tout
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {complaints.map((complaint) => (
          <ComplaintCard key={complaint.id} complaint={complaint} />
        ))}
      </div>
    </section>
  );
}
