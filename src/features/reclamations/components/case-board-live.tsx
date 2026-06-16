"use client";

import { Fragment, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { STATUS_LABELS, STATUS_ORDER } from "@/lib/reclamations";
import { useReclamationStore } from "@/stores/reclamation-store";
import { ArrowRightIcon } from "@/components/icons";
import NewReclamationDialog from "./new-reclamation-dialog";
import type { ReclamationDTO, ReclamationStatus } from "@/types/api";

const CARD_CLASS: Record<ReclamationStatus, string> = {
  NOUVEAU: "bg-white",
  EN_ANALYSE: "bg-[#fffbec]",
  INTERVENTION: "bg-[#ffeded]",
  RESOLUTION: "bg-[#ddfff5]",
  CLOTURE: "bg-[#eaeaea]",
};

export default function CaseBoardLive() {
  const queryClient = useQueryClient();
  const selectedId = useReclamationStore((s) => s.selectedId);
  const select = useReclamationStore((s) => s.select);
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    data: items = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reclamations"],
    queryFn: () => getJSON<ReclamationDTO[]>("/api/reclamations"),
  });

  const move = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReclamationStatus }) =>
      sendJSON<ReclamationDTO>(`/api/reclamations/${id}`, "PATCH", { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["reclamations"] });
      const prev = queryClient.getQueryData<ReclamationDTO[]>(["reclamations"]);
      queryClient.setQueryData<ReclamationDTO[]>(["reclamations"], (old) =>
        old?.map((r) => (r.id === id ? { ...r, status } : r)) ?? [],
      );
      return { prev };
    },
    onError: (e: Error, _vars, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(["reclamations"], ctx.prev);
      toast.error(e.message);
    },
    onSuccess: (updated) => {
      toast.success(`${updated.reference} → ${STATUS_LABELS[updated.status]}`);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["reclamations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  return (
    <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-sm font-bold text-ink">Suivi du traitement des cas</h2>
        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className="rounded-[7px] bg-linear-to-r from-brand to-brand-light px-4 py-2 text-[13px] text-white transition-opacity hover:opacity-90"
        >
          + Nouvelle réclamation
        </button>
      </div>

      {isLoading ? <p className="mt-6 text-sm text-muted">Chargement du board…</p> : null}
      {isError ? (
        <p className="mt-6 text-sm text-danger">{(error as Error)?.message}</p>
      ) : null}

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex min-w-[860px] items-stretch gap-2">
          {STATUS_ORDER.map((status, index) => {
            const cards = items.filter((r) => r.status === status);
            return (
              <Fragment key={status}>
                {index > 0 ? (
                  <div className="flex w-5 shrink-0 justify-center pt-1.5">
                    <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full bg-[#75b1ff] text-white">
                      <ArrowRightIcon className="h-3 w-3" />
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col rounded-[15px] bg-[#fbfbfc] p-2.5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
                  <p className="px-1 pb-3 pt-1 text-xs text-ink">
                    {STATUS_LABELS[status]}{" "}
                    <span className="text-muted-soft">({cards.length})</span>
                  </p>

                  <div className="space-y-3">
                    {cards.map((r) => (
                      <article
                        key={r.id}
                        onClick={() => select(r.id)}
                        className={cn(
                          "cursor-pointer rounded-[15px] p-3 shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-shadow",
                          CARD_CLASS[status],
                          selectedId === r.id && "ring-2 ring-brand",
                        )}
                      >
                        <p className="text-[11px] font-bold text-ink">{r.reference}</p>
                        <p className="mt-2 text-[11px] leading-tight text-ink">{r.subject}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full bg-brand text-[8px] text-white">
                            {r.clientInitials}
                          </span>
                          <span className="truncate text-[8px] font-bold text-ink-soft">
                            {r.clientName}
                          </span>
                        </div>
                        <select
                          value={r.status}
                          onChange={(e) =>
                            move.mutate({ id: r.id, status: e.target.value as ReclamationStatus })
                          }
                          onClick={(e) => e.stopPropagation()}
                          aria-label="Changer le statut"
                          className="mt-3 w-full rounded-[6px] border border-black/10 bg-white px-2 py-1 text-[10px] text-ink outline-none"
                        >
                          {STATUS_ORDER.map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABELS[s]}
                            </option>
                          ))}
                        </select>
                      </article>
                    ))}

                    {cards.length === 0 ? (
                      <p className="px-1 py-4 text-center text-[10px] text-muted-soft">—</p>
                    ) : null}
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>

      {dialogOpen ? <NewReclamationDialog onClose={() => setDialogOpen(false)} /> : null}
    </section>
  );
}
