"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ChatFillIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DotsIcon,
  PhoneIcon,
  RefreshIcon,
} from "@/components/icons";
import type { Channel, QueueEntry } from "../types";

type Tab = "tout" | "appel" | "chat";

const TABS: { id: Tab; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "appel", label: "Appel" },
  { id: "chat", label: "Chat" },
];

function ChannelCell({ channel }: { channel: Channel }) {
  const Icon = channel === "appel" ? PhoneIcon : ChatFillIcon;
  return (
    <span className="inline-flex items-center gap-1.5 text-muted">
      <Icon className="h-[15px] w-[15px] text-[#0a51af]" />
      {channel === "appel" ? "Appel" : "Chat"}
    </span>
  );
}

function QueueRow({ entry }: { entry: QueueEntry }) {
  return (
    <tr className="border-b border-black/5 last:border-b-0">
      <td className="py-3 text-center text-xs font-bold text-ink">
        {entry.position}
      </td>
      <td className="py-3">
        <p className="text-xs font-bold text-ink">{entry.phone}</p>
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
            className="rounded-[5px] px-3 py-1.5 text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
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
}

export default function QueueTable({ entries }: { entries: QueueEntry[] }) {
  const [tab, setTab] = useState<Tab>("tout");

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
            className="inline-flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
          >
            <RefreshIcon className="h-5 w-5" />
            Actualiser
          </button>
          <button
            type="button"
            className="rounded-[7px] bg-linear-to-r from-brand to-brand-light px-4 py-1.5 text-[13px] text-white transition-opacity hover:opacity-90"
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
            {visible.map((entry) => (
              <QueueRow key={entry.id} entry={entry} />
            ))}
            {visible.length === 0 ? (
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
          className="grid h-[25px] w-[25px] place-items-center rounded-[5px] text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-black/[0.03]"
        >
          2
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
