"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import type { NoteDTO } from "@/types/api";

export default function NotesCardLive({ clientId }: { clientId: string }) {
  const queryClient = useQueryClient();
  const key = ["notes", clientId] as const;
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  const { data: notes = [] } = useQuery({
    queryKey: key,
    queryFn: () => getJSON<NoteDTO[]>(`/api/notes?clientId=${clientId}`),
  });

  const create = useMutation({
    mutationFn: () => sendJSON<NoteDTO>("/api/notes", "POST", { clientId, content: draft }),
    onSuccess: () => {
      toast.success("Note ajoutée");
      setDraft("");
      setAdding(false);
      queryClient.invalidateQueries({ queryKey: key });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.trim().length < 2) {
      toast.error("Note trop courte");
      return;
    }
    create.mutate();
  };

  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink">Notes</h2>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          className="text-sm text-brand hover:opacity-80"
        >
          {adding ? "Fermer" : "Ajouter +"}
        </button>
      </div>

      {adding ? (
        <form onSubmit={submit} className="mt-4 space-y-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            autoFocus
            placeholder="Écrire une note…"
            className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={create.isPending}
              className="rounded-[8px] bg-linear-to-r from-brand to-brand-light px-4 py-1.5 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {create.isPending ? "…" : "Enregistrer"}
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-4 space-y-3">
        {notes.length === 0 ? (
          <p className="text-sm text-muted-soft">Aucune note pour ce client.</p>
        ) : null}
        {notes.map((note) => (
          <div
            key={note.id}
            className="rounded-[15px] bg-[#f9fafb] p-4 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]"
          >
            <p className="text-sm text-muted">{note.content}</p>
            <p className="mt-3 text-right text-[11px] text-muted">{note.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
