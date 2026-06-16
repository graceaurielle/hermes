"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON } from "@/lib/api";
import {
  ChatFillIcon,
  PhoneOutlineIcon,
  PhoneSolidIcon,
  TownHallIcon,
} from "@/components/icons";
import type { InteractionChannelDTO, InteractionDTO } from "@/types/api";

const CHANNEL_META: Record<
  InteractionChannelDTO,
  { label: string; icon: typeof ChatFillIcon; className: string }
> = {
  "appel-entrant": { label: "Appel entrant", icon: PhoneOutlineIcon, className: "bg-[#dcebff] text-[#0a51af]" },
  "appel-sortant": { label: "Appel sortant", icon: PhoneSolidIcon, className: "bg-[#e3fff0] text-success" },
  agence: { label: "Agence", icon: TownHallIcon, className: "bg-[#fef2ec] text-brand" },
  chat: { label: "Chat", icon: ChatFillIcon, className: "bg-[#ffe2f5] text-accent-pink" },
};

type Filter = "tout" | InteractionChannelDTO;

const TABS: { id: Filter; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "appel-entrant", label: "Appels entrants" },
  { id: "appel-sortant", label: "Appels sortants" },
  { id: "agence", label: "Agence" },
  { id: "chat", label: "Chat" },
];

export default function InteractionsView() {
  const [tab, setTab] = useState<Filter>("tout");

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["interactions"],
    queryFn: () => getJSON<InteractionDTO[]>("/api/interactions"),
  });

  const visible = useMemo(
    () => (tab === "tout" ? data : data.filter((i) => i.channel === tab)),
    [data, tab],
  );

  return (
    <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-2.5">
        <h2 className="text-sm font-bold text-ink">Interactions</h2>
        <span className="grid h-[25px] min-w-[35px] place-items-center rounded-[5px] bg-brand-soft px-2 text-xs font-bold text-brand shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          {data.length}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-6 border-b border-black/10">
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

      <div className="mt-4 space-y-3">
        {isLoading ? <p className="text-sm text-muted-soft">Chargement…</p> : null}
        {isError ? (
          <p className="text-sm text-danger">{(error as Error)?.message}</p>
        ) : null}
        {!isLoading && visible.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-soft">Aucune interaction.</p>
        ) : null}

        {visible.map((i) => {
          const meta = CHANNEL_META[i.channel];
          const Icon = meta.icon;
          return (
            <article
              key={i.id}
              className="flex items-center gap-4 rounded-[12px] border border-black/5 p-3"
            >
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full", meta.className)}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-ink">{i.title}</p>
                <p className="truncate text-xs text-muted">{i.subtitle}</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-[10px] text-white">
                  {i.clientInitials}
                </span>
                <span className="text-xs text-ink">{i.clientName}</span>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs font-bold text-ink">{i.timeLabel}</p>
                <p className="text-[10px] text-muted-soft">{i.dateLabel}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
