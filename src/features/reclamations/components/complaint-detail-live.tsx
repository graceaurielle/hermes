"use client";

import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { STATUS_LABELS } from "@/lib/reclamations";
import { useReclamationStore } from "@/stores/reclamation-store";
import {
  CloseSquareIcon,
  InterventionIcon,
  PauseSquareIcon,
  RelaunchIcon,
} from "@/components/icons";
import type { IconComponent } from "../types";
import type { ReclamationDTO, ReclamationStatus } from "@/types/api";

const STATUS_BADGE: Record<ReclamationStatus, string> = {
  NOUVEAU: "bg-[#d1e3fb] text-[#0a51af]",
  EN_ANALYSE: "bg-[#fff3d1] text-[#9a6b00]",
  INTERVENTION: "bg-[#d1e3fb] text-[#0a51af]",
  RESOLUTION: "bg-[#d6f7e4] text-[#08813a]",
  CLOTURE: "bg-[#e6e6e6] text-[#525252]",
};

export default function ComplaintDetailLive() {
  const queryClient = useQueryClient();
  const selectedId = useReclamationStore((s) => s.selectedId);

  const { data: items = [] } = useQuery({
    queryKey: ["reclamations"],
    queryFn: () => getJSON<ReclamationDTO[]>("/api/reclamations"),
  });

  const selected = useMemo(
    () =>
      items.find((r) => r.id === selectedId) ??
      items.find((r) => r.status === "INTERVENTION") ??
      items[0],
    [items, selectedId],
  );

  const move = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReclamationStatus }) =>
      sendJSON<ReclamationDTO>(`/api/reclamations/${id}`, "PATCH", { status }),
    onSuccess: (updated) => {
      toast.success(`${updated.reference} → ${STATUS_LABELS[updated.status]}`);
      queryClient.invalidateQueries({ queryKey: ["reclamations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (!selected) {
    return (
      <section className="rounded-[15px] bg-white p-5 text-sm text-muted-soft shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        Sélectionne une réclamation dans le board pour voir son détail.
      </section>
    );
  }

  const actions: { id: string; label: string; icon: IconComponent; run: () => void }[] = [
    {
      id: "relaunch",
      label: "Relancer",
      icon: RelaunchIcon,
      run: () => toast.info(`Relance envoyée à ${selected.clientName}`),
    },
    {
      id: "close",
      label: "Clôturer",
      icon: CloseSquareIcon,
      run: () => move.mutate({ id: selected.id, status: "CLOTURE" }),
    },
    {
      id: "hold",
      label: "Mettre en attente",
      icon: PauseSquareIcon,
      run: () => toast.info(`${selected.reference} mise en attente`),
    },
    {
      id: "intervention",
      label: "Intervention",
      icon: InterventionIcon,
      run: () => move.mutate({ id: selected.id, status: "INTERVENTION" }),
    },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-sm font-bold text-ink">{selected.reference}</h2>
          <span
            className={cn(
              "shrink-0 rounded-[5px] px-3 py-1 text-xs shadow-[0_0_2px_0_rgba(0,0,0,0.25)]",
              STATUS_BADGE[selected.status],
            )}
          >
            {STATUS_LABELS[selected.status]}
          </span>
        </div>

        <p className="mt-2 text-xs text-ink">{selected.subject}</p>
        <p className="mt-2 text-[10px] text-muted-soft">{selected.createdAtLabel}</p>
        <ul className="ml-4 list-disc text-[10px] text-muted-soft">
          <li>{selected.channel}</li>
        </ul>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-muted-soft">
            <span>SLA</span>
            <span>{selected.slaPercent}%</span>
          </div>
          <div className="mt-2 h-[7px] w-full overflow-hidden rounded-[5px] bg-[#edeef2]">
            <div
              className="h-full rounded-[5px] bg-[#22b278]"
              style={{ width: `${selected.slaPercent}%` }}
            />
          </div>
          {selected.slaRemaining ? (
            <p className="mt-2 text-xs text-danger">{selected.slaRemaining}</p>
          ) : null}
        </div>

        <div className="mt-4 rounded-[15px] p-4 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <div className="flex items-start gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-xl text-white">
              {selected.clientInitials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-ink-soft">{selected.clientName}</p>
              <p className="text-[10px] text-ink">{selected.clientPhone}</p>
              <p className="truncate text-[10px] text-ink">{selected.clientEmail}</p>
              <p className="text-[10px] text-ink">{selected.clientAddress}</p>
            </div>
          </div>
        </div>

        {selected.description ? (
          <div className="mt-5">
            <h3 className="text-xs font-bold text-ink">Description</h3>
            <p className="mt-2 text-xs text-ink">{selected.description}</p>
          </div>
        ) : null}

        <div className="mt-5 rounded-[15px] p-4 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <h3 className="text-[13px] font-bold text-ink-soft">Equipe assignée</h3>
          <div className="mt-3 flex items-center gap-3">
            <span className="grid h-[35px] w-[35px] shrink-0 place-items-center rounded-full bg-brand text-[11px] text-white">
              DG
            </span>
            <div>
              <p className="text-[10px] font-bold text-ink">
                {selected.assigneeName ?? "Non assignée"}
              </p>
              <p className="text-[10px] text-ink">{selected.assigneeRole ?? "—"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h2 className="text-sm font-bold text-ink">Actions rapides</h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                disabled={move.isPending}
                className="flex flex-col items-center justify-center gap-2 rounded-[15px] bg-white py-4 shadow-[0_0_8px_0_rgba(160,160,160,0.56)] transition-colors hover:bg-brand-soft disabled:opacity-50"
              >
                <Icon className="h-[26px] w-[26px] text-brand" />
                <span className="text-center text-xs leading-[13px] text-brand">{action.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
