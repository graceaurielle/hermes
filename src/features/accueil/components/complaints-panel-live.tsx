"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import { ClockIcon, ComplaintIcon } from "@/components/icons";
import type { ReclamationDTO } from "@/types/api";

export default function ComplaintsPanelLive() {
  const router = useRouter();

  const { data = [] } = useQuery({
    queryKey: ["reclamations"],
    queryFn: () => getJSON<ReclamationDTO[]>("/api/reclamations"),
  });

  const open = data.filter((r) => r.status !== "CLOTURE").slice(0, 4);

  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink">Réclamations en cours</h2>
        <button
          type="button"
          onClick={() => router.push("/reclamations")}
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir tout
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {open.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted-soft">Aucune réclamation en cours.</p>
        ) : null}

        {open.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => router.push(`/vue-360/${r.clientId}`)}
            className="flex items-start gap-3 rounded-[10px] bg-white p-3.5 text-left shadow-[0_0_5px_0_rgba(160,160,160,0.35)] transition-colors hover:bg-brand-soft"
          >
            <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#ffecec]">
              <ComplaintIcon className="h-5 w-5 text-danger" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-ink">{r.reference}</p>
              <p className="truncate text-xs text-ink">{r.subject}</p>
              <p className="mt-1 text-[10px] text-muted-soft">{r.createdAtLabel}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end">
              <ClockIcon className="h-[22px] w-[22px] text-success" />
              <p className="mt-1 text-[10px] text-muted-soft">
                SLA - <span className="text-sm text-success">{r.slaPercent}%</span>
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
