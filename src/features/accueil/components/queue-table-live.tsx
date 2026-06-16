"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import {
  ChatFillIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DotsIcon,
  PhoneIcon,
  RefreshIcon,
} from "@/components/icons";
import type { QueueItemDTO } from "@/types/api";

type Tab = "tout" | "appel" | "chat";

/** Seuil d'alerte : client ayant contacté plus d'une fois dans la journée. */
const REPEAT_THRESHOLD = 2;

const TABS: { id: Tab; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "appel", label: "Appel" },
  { id: "chat", label: "Chat" },
];

function ChannelCell({ channel }: { channel: "appel" | "chat" }) {
  const Icon = channel === "appel" ? PhoneIcon : ChatFillIcon;
  return (
    <span className="inline-flex items-center gap-1.5 text-muted">
      <Icon className="h-[15px] w-[15px] text-[#0a51af]" />
      {channel === "appel" ? "Appel" : "Chat"}
    </span>
  );
}

export default function QueueTableLive() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("tout");

  const {
    data: entries = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["queue"],
    queryFn: () => getJSON<QueueItemDTO[]>("/api/queue"),
  });

  const take = useMutation({
    mutationFn: (entry: QueueItemDTO) =>
      sendJSON<{ clientId: string }>(`/api/queue/${entry.id}`, "PATCH"),
    onSuccess: (res, entry) => {
      toast.success(`Prise en charge de ${entry.name}`);
      queryClient.invalidateQueries({ queryKey: ["queue"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      router.push(`/vue-360/${res.clientId}`);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const visible = useMemo(
    () => (tab === "tout" ? entries : entries.filter((e) => e.channel === tab)),
    [entries, tab],
  );

  return (
    <section className="flex flex-col rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-bold text-ink">{"File d'attente"}</h2>
          <span className="grid h-[25px] min-w-[35px] place-items-center rounded-[5px] bg-brand-soft px-2 text-xs font-bold text-brand shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
            {entries.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              refetch();
              toast.info("File actualisée");
            }}
            className="inline-flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
          >
            <RefreshIcon className={cn("h-5 w-5", isFetching && "animate-spin")} />
            Actualiser
          </button>
          <button
            type="button"
            onClick={() => {
              const next = visible[0];
              if (next) take.mutate(next);
            }}
            disabled={visible.length === 0 || take.isPending}
            className="rounded-[7px] bg-linear-to-r from-brand to-brand-light px-4 py-1.5 text-[13px] text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Client Suivant
          </button>
        </div>
      </div>

      <div className="mt-5 flex gap-8 border-b border-black/10">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px border-b-[3px] pb-2 text-sm transition-colors",
              tab === t.id
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-2 flex-1 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left text-sm font-bold text-ink">
              <th className="py-3 text-center font-bold">Position</th>
              <th className="py-3 font-bold">Client</th>
              <th className="py-3 font-bold">Canal</th>
              <th className="py-3 text-center font-bold">{"Temps d'attente"}</th>
              <th className="py-3 font-bold">Motif</th>
              <th className="py-3 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((entry) => {
              const isRepeat = entry.contactsToday >= REPEAT_THRESHOLD;
              return (
              <tr key={entry.id} className="border-b border-black/5 last:border-b-0">
                <td className="py-3 text-center text-xs font-bold text-ink">{entry.position}</td>
                <td className="py-3">
                  <div className="flex items-center gap-1.5">
                    <p
                      className={cn(
                        "text-xs font-bold text-ink",
                        isRepeat && "animate-pulse text-danger",
                      )}
                    >
                      {entry.phone}
                    </p>
                    {isRepeat ? (
                      <span
                        title={`Ce client a contacté ${entry.contactsToday} fois aujourd'hui`}
                        className="inline-flex animate-pulse items-center gap-1 rounded-full bg-danger/10 px-2 py-0.5 text-[10px] font-bold text-danger"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-danger" />
                        Rappel · {entry.contactsToday}×
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs text-muted">{entry.name}</p>
                </td>
                <td className="py-3 text-xs">
                  <ChannelCell channel={entry.channel} />
                </td>
                <td className="py-3 text-center text-xs text-muted">{entry.waitTime}</td>
                <td className="py-3 text-xs text-muted">{entry.reason}</td>
                <td className="py-3">
                  <div className="flex items-center justify-end gap-2 pr-2">
                    <button
                      type="button"
                      onClick={() => take.mutate(entry)}
                      disabled={take.isPending}
                      className="rounded-[5px] px-3 py-1.5 text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03] disabled:opacity-40"
                    >
                      Prendre en charge
                    </button>
                    <button
                      type="button"
                      aria-label="Plus d'actions"
                      className="grid h-7 w-7 place-items-center rounded text-ink hover:bg-black/[0.04]"
                    >
                      <DotsIcon className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
              );
            })}

            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-muted">
                  Chargement de la file…
                </td>
              </tr>
            ) : null}
            {isError ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-danger">
                  {(error as Error)?.message ?? "Erreur de chargement"}
                </td>
              </tr>
            ) : null}
            {!isLoading && !isError && visible.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-muted">
                  Aucun client dans cette file.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Page précédente"
          className="grid h-[25px] w-[25px] place-items-center rounded-[5px] text-ink shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="grid h-[25px] w-[25px] place-items-center rounded-[5px] bg-brand-light text-[13px] text-white"
        >
          1
        </button>
        <button
          type="button"
          aria-label="Page suivante"
          className="grid h-[25px] w-[25px] place-items-center rounded-[5px] text-ink shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
