"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import ClientSearch from "@/components/shared/client-search";
import type { ClientSummaryDTO, ReclamationDTO } from "@/types/api";

export default function NewReclamationDialog({
  onClose,
  fixedClient,
}: {
  onClose: () => void;
  /** Pré-sélectionne un client (création depuis la Vue 360°). */
  fixedClient?: ClientSummaryDTO;
}) {
  const queryClient = useQueryClient();
  const [client, setClient] = useState<ClientSummaryDTO | null>(fixedClient ?? null);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const create = useMutation({
    mutationFn: () =>
      sendJSON<ReclamationDTO>("/api/reclamations", "POST", {
        clientId: client?.id,
        subject,
        description,
        channel: "Chat",
      }),
    onSuccess: (rec) => {
      toast.success(`Réclamation ${rec.reference} créée`);
      queryClient.invalidateQueries({ queryKey: ["reclamations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      onClose();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client) {
      toast.error("Sélectionne un client");
      return;
    }
    if (subject.trim().length < 3) {
      toast.error("Sujet trop court");
      return;
    }
    create.mutate();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Fermer"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      <div className="relative w-full max-w-md rounded-[15px] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <h2 className="text-sm font-bold text-ink">Nouvelle réclamation</h2>

        <form onSubmit={submit} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Client</label>
            {client ? (
              <div className="flex items-center justify-between rounded-[10px] bg-brand-soft px-3 py-2">
                <span className="truncate text-sm text-ink">
                  {client.name} · {client.phone}
                </span>
                {!fixedClient ? (
                  <button
                    type="button"
                    onClick={() => setClient(null)}
                    className="shrink-0 text-xs text-brand hover:opacity-80"
                  >
                    Changer
                  </button>
                ) : null}
              </div>
            ) : (
              <ClientSearch placeholder="Choisir un client…" onSelect={setClient} />
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Sujet</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Problème de connexion internet"
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Détails de la réclamation…"
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[8px] px-4 py-2 text-sm text-muted transition-colors hover:bg-black/[0.04]"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={create.isPending}
              className="rounded-[8px] bg-linear-to-r from-brand to-brand-light px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {create.isPending ? "Création…" : "Créer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
