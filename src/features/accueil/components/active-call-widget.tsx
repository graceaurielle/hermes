"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { formatTimeFr } from "@/lib/format";
import { MicIcon, PauseIcon, PhoneHangupIcon } from "@/components/icons";
import type { ActiveCallDTO, QueueItemDTO } from "@/types/api";

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function ActiveCallWidget() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [muted, setMuted] = useState(false);
  const [onHold, setOnHold] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const { data: call } = useQuery({
    queryKey: ["active-call"],
    queryFn: () => getJSON<ActiveCallDTO | null>("/api/queue/active"),
    refetchInterval: 5000,
  });

  const startedAt = call?.startedAt;

  // Chrono basé sur l'heure réelle de prise en charge.
  useEffect(() => {
    if (!startedAt || onHold) return;
    const start = new Date(startedAt).getTime();
    const tick = () => setElapsed(Math.max(0, Math.floor((Date.now() - start) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [startedAt, onHold]);

  const hangup = useMutation({
    mutationFn: () => sendJSON("/api/queue/active", "DELETE"),
    onSuccess: () => {
      toast.info("Appel terminé");
      setMuted(false);
      setOnHold(false);
      queryClient.invalidateQueries({ queryKey: ["active-call"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const next = useMutation({
    mutationFn: async () => {
      await sendJSON("/api/queue/active", "DELETE");
      const queue = await getJSON<QueueItemDTO[]>("/api/queue");
      const first = queue[0];
      if (!first) throw new Error("File d'attente vide");
      await sendJSON(`/api/queue/${first.id}`, "PATCH");
      return first;
    },
    onSuccess: (first) => {
      toast.success(`Client suivant : ${first.name}`);
      setMuted(false);
      setOnHold(false);
      queryClient.invalidateQueries({ queryKey: ["active-call"] });
      queryClient.invalidateQueries({ queryKey: ["queue"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      router.push(`/vue-360/${first.clientId}`);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  // Pas d'appel pris en charge → pas de bulle.
  if (!call) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 w-[300px] rounded-[15px] bg-ink p-5 text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold">Appel en cours</p>
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-danger" />
      </div>

      <div className="mt-4 flex flex-col items-center">
        <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-brand text-xl font-bold">
          {call.initials}
        </span>
        <p className="mt-3 text-2xl font-bold tabular-nums">{formatDuration(elapsed)}</p>
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setMuted((v) => !v)}
          aria-pressed={muted}
          className={cn(
            "flex flex-col items-center gap-1 rounded-xl px-3 py-2 text-[11px] transition-colors",
            muted ? "bg-brand text-white" : "bg-white/10 text-white hover:bg-white/15",
          )}
        >
          <MicIcon className="h-5 w-5" />
          Muet
        </button>
        <button
          type="button"
          onClick={() => setOnHold((v) => !v)}
          aria-pressed={onHold}
          className={cn(
            "flex flex-col items-center gap-1 rounded-xl px-3 py-2 text-[11px] transition-colors",
            onHold ? "bg-brand text-white" : "bg-white/10 text-white hover:bg-white/15",
          )}
        >
          <PauseIcon className="h-5 w-5" />
          Attente
        </button>
        <button
          type="button"
          onClick={() => hangup.mutate()}
          disabled={hangup.isPending || next.isPending}
          aria-label="Raccrocher"
          className="grid h-11 w-11 place-items-center rounded-xl bg-danger text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <PhoneHangupIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => next.mutate()}
          disabled={next.isPending || hangup.isPending}
          className="rounded-xl bg-linear-to-r from-brand to-brand-light px-3 py-2 text-[11px] text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Client Suivant
        </button>
      </div>

      <dl className="mt-5 space-y-2 text-xs">
        <div className="flex justify-between text-white/70">
          <dt>Heure de début</dt>
          <dd className="text-white">{formatTimeFr(new Date(call.startedAt))}</dd>
        </div>
        <div className="flex justify-between text-white/70">
          <dt>Motif</dt>
          <dd className="text-white">{call.reason}</dd>
        </div>
        <div className="flex justify-between text-white/70">
          <dt>Client</dt>
          <dd className="text-white">{call.name}</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => router.push(`/vue-360/${call.clientId}`)}
        className="mt-4 w-full rounded-lg bg-linear-to-r from-brand to-brand-light py-2.5 text-[13px] text-white transition-opacity hover:opacity-90"
      >
        Voir vue 360°
      </button>
    </div>
  );
}
