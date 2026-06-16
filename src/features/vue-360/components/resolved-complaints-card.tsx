import { ClockIcon, ComplaintIcon } from "@/components/icons";
import type { ResolvedComplaint } from "../types";

function ComplaintRow({ complaint }: { complaint: ResolvedComplaint }) {
  return (
    <article className="flex items-start gap-3 rounded-[10px] bg-white p-3 shadow-[0_0_5px_0_rgba(160,160,160,0.35)]">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffecec]">
        <ComplaintIcon className="h-[18px] w-[18px] text-danger" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold text-ink">{complaint.reference}</p>
        <p className="truncate text-[11px] text-ink">{complaint.subject}</p>
        <p className="mt-1 text-[10px] text-muted-soft">{complaint.createdAt}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <ClockIcon className="h-[18px] w-[18px] text-brand" />
        <p className="mt-1 text-[11px] text-brand">{complaint.sla}</p>
      </div>
    </article>
  );
}

export default function ResolvedComplaintsCard({
  complaints,
}: {
  complaints: ResolvedComplaint[];
}) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">
          Réclamations résolues ({complaints.length})
        </h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir tout
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {complaints.map((complaint) => (
          <ComplaintRow key={complaint.id} complaint={complaint} />
        ))}
      </div>
    </section>
  );
}
