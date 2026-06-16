"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { getJSON, sendJSON } from "@/lib/api";
import { toast } from "@/stores/toast-store";
import type { SettingsDTO } from "@/types/api";

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-[10px] border border-black/5 px-4 py-3">
      <span className="text-sm text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-brand" : "bg-black/15",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all",
            checked ? "left-[22px]" : "left-0.5",
          )}
        />
      </button>
    </div>
  );
}

export default function SettingsForm() {
  const { data, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: () => getJSON<SettingsDTO>("/api/settings"),
  });

  if (isLoading || !data) {
    return <p className="text-sm text-muted-soft">Chargement…</p>;
  }

  return <SettingsFormInner initial={data} />;
}

function SettingsFormInner({ initial }: { initial: SettingsDTO }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<SettingsDTO>(initial);

  const save = useMutation({
    mutationFn: () => sendJSON<SettingsDTO>("/api/settings", "PATCH", form),
    onSuccess: (updated) => {
      queryClient.setQueryData(["settings"], updated);
      toast.success("Paramètres enregistrés");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = <K extends keyof SettingsDTO>(key: K, value: SettingsDTO[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate();
      }}
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h2 className="text-sm font-bold text-ink">Profil agent</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Nom affiché</label>
            <input
              value={form.displayName}
              onChange={(e) => set("displayName", e.target.value)}
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Rôle</label>
            <input
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Langue</label>
            <select
              value={form.language}
              onChange={(e) => set("language", e.target.value)}
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            >
              <option>Français</option>
              <option>English</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h2 className="text-sm font-bold text-ink">Préférences</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-ink">Thème</label>
            <select
              value={form.theme}
              onChange={(e) => set("theme", e.target.value)}
              className="w-full rounded-[10px] border border-black/10 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            >
              <option>Clair</option>
              <option>Sombre</option>
            </select>
          </div>
          <Toggle
            label="Notifications par email"
            checked={form.notifEmail}
            onChange={(v) => set("notifEmail", v)}
          />
          <Toggle
            label="Notifications push"
            checked={form.notifPush}
            onChange={(v) => set("notifPush", v)}
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={save.isPending}
            className="rounded-[8px] bg-linear-to-r from-brand to-brand-light px-5 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {save.isPending ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </section>
    </form>
  );
}
