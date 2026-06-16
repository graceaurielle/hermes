"use client";

import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON } from "@/lib/api";
import { ComplaintIcon, ConnectIcon } from "@/components/icons";
import type { HistoryItemDTO } from "@/types/api";

export default function HistoryView() {
  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["history"],
    queryFn: () => getJSON<HistoryItemDTO[]>("/api/history"),
  });

  return (
    <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <h2 className="text-sm font-bold text-ink">Historique d&apos;activité</h2>

      {isLoading ? <p className="mt-4 text-sm text-muted-soft">Chargement…</p> : null}
      {isError ? (
        <p className="mt-4 text-sm text-danger">{(error as Error)?.message}</p>
      ) : null}
      {!isLoading && data.length === 0 ? (
        <p className="mt-4 text-sm text-muted-soft">Aucune activité.</p>
      ) : null}

      <ol className="mt-5 space-y-1">
        {data.map((item) => {
          const isReclamation = item.type === "reclamation";
          const Icon = isReclamation ? ComplaintIcon : ConnectIcon;
          return (
            <li key={item.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full",
                    isReclamation ? "bg-[#ffecec] text-danger" : "bg-[#dcebff] text-[#0a51af]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="my-1 w-px flex-1 bg-black/10" />
              </div>
              <div className="min-w-0 flex-1 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{item.title}</p>
                  <p className="text-[11px] text-muted-soft">
                    {item.dateLabel} · {item.timeLabel}
                  </p>
                </div>
                <p className="truncate text-xs text-muted">{item.subtitle}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-[8px] text-white">
                    {item.clientInitials}
                  </span>
                  <span className="text-[11px] text-muted-soft">{item.clientName}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
