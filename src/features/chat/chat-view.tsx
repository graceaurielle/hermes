"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import { SendIcon } from "@/components/icons";
import type { ChatConversationDTO, ChatMessageDTO } from "@/types/api";

export default function ChatView() {
  const queryClient = useQueryClient();
  const [picked, setPicked] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const { data: conversations = [] } = useQuery({
    queryKey: ["chat"],
    queryFn: () => getJSON<ChatConversationDTO[]>("/api/chat"),
  });

  const activeId = picked ?? conversations[0]?.clientId ?? null;
  const active = conversations.find((c) => c.clientId === activeId);

  const { data: messages = [] } = useQuery({
    queryKey: ["chat", activeId],
    queryFn: () => getJSON<ChatMessageDTO[]>(`/api/chat/${activeId}`),
    enabled: !!activeId,
  });

  const send = useMutation({
    mutationFn: (body: string) =>
      sendJSON<ChatMessageDTO>(`/api/chat/${activeId}`, "POST", { body }),
    onSuccess: () => {
      setDraft("");
      queryClient.invalidateQueries({ queryKey: ["chat", activeId] });
      queryClient.invalidateQueries({ queryKey: ["chat"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body || !activeId) return;
    send.mutate(body);
  };

  return (
    <section className="grid h-[calc(100vh-140px)] grid-cols-1 overflow-hidden rounded-[15px] bg-white shadow-[0_0_2px_0_rgba(0,0,0,0.25)] lg:grid-cols-[300px_minmax(0,1fr)]">
      {/* Liste des conversations */}
      <aside className="border-b border-black/5 lg:border-b-0 lg:border-r">
        <div className="border-b border-black/5 p-4">
          <h2 className="text-sm font-bold text-ink">Conversations</h2>
        </div>
        <ul className="max-h-48 overflow-y-auto lg:max-h-full">
          {conversations.length === 0 ? (
            <li className="p-4 text-sm text-muted-soft">Aucune conversation.</li>
          ) : null}
          {conversations.map((c) => (
            <li key={c.clientId}>
              <button
                type="button"
                onClick={() => setPicked(c.clientId)}
                className={cn(
                  "flex w-full items-center gap-3 border-b border-black/5 p-3 text-left transition-colors hover:bg-brand-soft",
                  c.clientId === activeId && "bg-brand-soft",
                )}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">
                  {c.clientInitials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">{c.clientName}</span>
                  <span className="block truncate text-xs text-muted-soft">{c.lastMessage}</span>
                </span>
                <span className="shrink-0 text-[10px] text-muted-soft">{c.lastAtLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Fil de discussion */}
      <div className="flex min-h-0 flex-col">
        <div className="flex items-center gap-3 border-b border-black/5 p-4">
          {active ? (
            <>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">
                {active.clientInitials}
              </span>
              <p className="text-sm font-bold text-ink">{active.clientName}</p>
            </>
          ) : (
            <p className="text-sm text-muted-soft">Sélectionne une conversation</p>
          )}
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-[#fbfcfe] p-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn("flex", m.author === "AGENT" ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[75%] rounded-[14px] px-3 py-2 text-sm",
                  m.author === "AGENT"
                    ? "bg-brand text-white"
                    : "bg-white text-ink shadow-[0_0_2px_0_rgba(0,0,0,0.15)]",
                )}
              >
                <p>{m.body}</p>
                <p className={cn("mt-1 text-right text-[10px]", m.author === "AGENT" ? "text-white/70" : "text-muted-soft")}>
                  {m.timeLabel}
                </p>
              </div>
            </div>
          ))}
          {activeId && messages.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-soft">Aucun message.</p>
          ) : null}
        </div>

        <form onSubmit={submit} className="flex items-center gap-2 border-t border-black/5 p-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Écrire un message…"
            disabled={!activeId}
            className="flex-1 rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!activeId || send.isPending || draft.trim().length === 0}
            aria-label="Envoyer"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-linear-to-r from-brand to-brand-light text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <SendIcon className="h-5 w-5" />
          </button>
        </form>
      </div>
    </section>
  );
}
