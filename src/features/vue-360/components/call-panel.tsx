"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { MicIcon, PauseIcon, PhoneHangupIcon } from "@/components/icons";
import type { QueueItemDTO } from "@/types/api";

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function CallPanel({
  initials,
  clientId,
}: {
  initials: string;
  clientId: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [muted, setMuted] = useState(false);
  const [onHold, setOnHold] = useState(false);
  const [ended, setEnded] = useState(false);
  const [seconds, setSeconds] = useState(165); // 02:45

  useEffect(() => {
    if (ended || onHold) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [ended, onHold]);

  const hangup = useMutation({
    mutationFn: () =>
      sendJSON(`/api/interactions`, "POST", {
        clientId,
        channel: "APPEL_ENTRANT",
        title: "Appel terminé",
        subtitle: `Durée ${formatDuration(seconds)}`,
      }),
    onSuccess: () => {
      setEnded(true);
      toast.success("Appel terminé · interaction journalisée");
      queryClient.invalidateQueries({ queryKey: ["interactions"] });
      queryClient.invalidateQueries({ queryKey: ["history"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      queryClient.invalidateQueries({ queryKey: ["interactions", clientId] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const next = useMutation({
    mutationFn: async () => {
      const queue = await getJSON<QueueItemDTO[]>("/api/queue");
      const first = queue[0];
      if (!first) throw new Error("File d'attente vide");
      await sendJSON(`/api/queue/${first.id}`, "PATCH");
      return first;
    },
    onSuccess: (first) => {
      toast.success(`Client suivant : ${first.name}`);
      queryClient.invalidateQueries({ queryKey: ["queue"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      router.push(`/vue-360/${first.clientId}`);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <section className="rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-6 text-white shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold">Appel en cours</h2>
        <span className="h-[15px] w-[15px] animate-pulse rounded-full border border-[#a41212] bg-danger shadow-[0_0_20px_5px_rgba(230,6,6,0.3)]" />
      </div>

      <div className="mt-6 flex flex-col items-center">
        <span className="grid h-[88px] w-[88px] place-items-center rounded-full bg-brand text-[35px]">
          {initials}
        </span>
        <p className="mt-4 text-xl tabular-nums">
          {ended ? "Terminé" : formatDuration(seconds)}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setMuted((v) => !v)}
          aria-pressed={muted}
          disabled={ended}
          className={cn(
            "flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-[15px] text-[11px] transition-colors disabled:opacity-40",
            muted ? "bg-brand" : "bg-[#272c35] hover:bg-[#323845]",
          )}
        >
          <MicIcon className="h-5 w-5" />
          Muet
        </button>
        <button
          type="button"
          onClick={() => setOnHold((v) => !v)}
          aria-pressed={onHold}
          disabled={ended}
          className={cn(
            "flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-[15px] text-[11px] transition-colors disabled:opacity-40",
            onHold ? "bg-brand" : "bg-[#272c35] hover:bg-[#323845]",
          )}
        >
          <PauseIcon className="h-5 w-5" />
          Attente
        </button>
        <button
          type="button"
          onClick={() => hangup.mutate()}
          aria-label="Raccrocher"
          disabled={ended || hangup.isPending}
          className="grid h-14 w-[69px] place-items-center rounded-[15px] bg-[#d22727] transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <PhoneHangupIcon className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => next.mutate()}
          disabled={next.isPending}
          className="h-14 flex-1 rounded-[15px] bg-linear-to-r from-brand to-brand-light px-3 text-[15px] transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Client Suivant
        </button>
      </div>

      <div className="mt-6 border-t border-[#35383c] pt-4">
        <dl className="space-y-3 text-[13px]">
          <div className="flex items-center justify-between">
            <dt>Heure de début</dt>
            <dd>11:22</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="shrink-0">Motif</dt>
            <dd className="text-right">Problème de connection internet</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
