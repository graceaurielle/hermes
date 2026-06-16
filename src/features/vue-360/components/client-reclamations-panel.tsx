"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { STATUS_LABELS, STATUS_ORDER } from "@/lib/reclamations";
import type { ReclamationDTO, ReclamationStatus } from "@/types/api";

const STATUS_BADGE: Record<ReclamationStatus, string> = {
  NOUVEAU: "bg-[#d1e3fb] text-[#0a51af]",
  EN_ANALYSE: "bg-[#fff3d1] text-[#9a6b00]",
  INTERVENTION: "bg-[#ffe0e0] text-[#c01616]",
  RESOLUTION: "bg-[#d6f7e4] text-[#08813a]",
  CLOTURE: "bg-[#e6e6e6] text-[#525252]",
};

export default function ClientReclamationsPanel({ clientId }: { clientId: string }) {
  const queryClient = useQueryClient();
  const key = ["reclamations", clientId] as const;
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const { data: items = [], isLoading } = useQuery({
    queryKey: key,
    queryFn: () => getJSON<ReclamationDTO[]>(`/api/reclamations?clientId=${clientId}`),
  });

  const create = useMutation({
    mutationFn: () =>
      sendJSON<ReclamationDTO>("/api/reclamations", "POST", {
        clientId,
        subject,
        description,
        channel: "Chat",
      }),
    onSuccess: (rec) => {
      toast.success(`Réclamation ${rec.reference} créée`);
      setSubject("");
      setDescription("");
      queryClient.invalidateQueries({ queryKey: key });
      queryClient.invalidateQueries({ queryKey: ["reclamations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const move = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReclamationStatus }) =>
      sendJSON<ReclamationDTO>(`/api/reclamations/${id}`, "PATCH", { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const prev = queryClient.getQueryData<ReclamationDTO[]>(key);
      queryClient.setQueryData<ReclamationDTO[]>(key, (old) =>
        old?.map((r) => (r.id === id ? { ...r, status } : r)) ?? [],
      );
      return { prev };
    },
    onError: (e: Error, _vars, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(key, ctx.prev);
      toast.error(e.message);
    },
    onSuccess: (updated) => toast.success(`${updated.reference} → ${STATUS_LABELS[updated.status]}`),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: key });
      queryClient.invalidateQueries({ queryKey: ["reclamations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim().length < 3) {
      toast.error("Sujet trop court");
      return;
    }
    create.mutate();
  };

  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <h2 className="text-sm font-bold text-ink">Réclamations du client</h2>

      <form onSubmit={submit} className="mt-4 grid gap-3 rounded-[12px] bg-[#f9fafb] p-4 sm:grid-cols-[1fr_1fr_auto]">
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Sujet de la réclamation"
          className="rounded-[10px] border border-black/10 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optionnel)"
          className="rounded-[10px] border border-black/10 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand"
        />
        <button
          type="submit"
          disabled={create.isPending}
          className="rounded-[10px] bg-linear-to-r from-brand to-brand-light px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {create.isPending ? "…" : "Créer"}
        </button>
      </form>

      <div className="mt-4 space-y-3">
        {isLoading ? <p className="text-sm text-muted-soft">Chargement…</p> : null}
        {!isLoading && items.length === 0 ? (
          <p className="text-sm text-muted-soft">Aucune réclamation pour ce client.</p>
        ) : null}

        {items.map((r) => (
          <article
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-black/5 p-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold text-ink">{r.reference}</p>
                <span
                  className={cn(
                    "rounded-[5px] px-2 py-0.5 text-[10px]",
                    STATUS_BADGE[r.status],
                  )}
                >
                  {STATUS_LABELS[r.status]}
                </span>
              </div>
              <p className="mt-1 truncate text-xs text-muted">{r.subject}</p>
              <p className="mt-0.5 text-[10px] text-muted-soft">{r.createdAtLabel}</p>
            </div>

            <select
              value={r.status}
              onChange={(e) => move.mutate({ id: r.id, status: e.target.value as ReclamationStatus })}
              aria-label="Changer le statut"
              className="rounded-[8px] border border-black/10 bg-white px-2 py-1.5 text-xs text-ink outline-none"
            >
              {STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </article>
        ))}
      </div>
    </section>
  );
}
