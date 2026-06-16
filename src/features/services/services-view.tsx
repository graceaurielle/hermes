"use client";

import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import { ServicesIcon, ToolboxIcon } from "@/components/icons";
import type { ServiceAggDTO } from "@/types/api";

export default function ServicesView() {
  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["services"],
    queryFn: () => getJSON<ServiceAggDTO[]>("/api/services"),
  });

  const totalSubs = data.reduce((sum, s) => sum + s.subscribers, 0);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        <article className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <p className="text-sm font-bold text-ink">Services actifs</p>
          <p className="mt-3 text-[34px] font-bold leading-none text-ink">{data.length}</p>
        </article>
        <article className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <p className="text-sm font-bold text-ink">Abonnements</p>
          <p className="mt-3 text-[34px] font-bold leading-none text-ink">{totalSubs}</p>
        </article>
        <article className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <p className="text-sm font-bold text-ink">Catalogue</p>
          <p className="mt-3 text-sm text-muted-soft">Offres souscrites par les clients</p>
        </article>
      </section>

      <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h2 className="text-sm font-bold text-ink">Services & abonnements</h2>

        {isLoading ? <p className="mt-4 text-sm text-muted-soft">Chargement…</p> : null}
        {isError ? (
          <p className="mt-4 text-sm text-danger">{(error as Error)?.message}</p>
        ) : null}
        {!isLoading && data.length === 0 ? (
          <p className="mt-4 text-sm text-muted-soft">Aucun service.</p>
        ) : null}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((s) => (
            <article
              key={s.name}
              className="flex items-start gap-3 rounded-[15px] border border-black/5 p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft">
                <ToolboxIcon className="h-6 w-6 text-brand" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-ink">{s.name}</p>
                <p className="text-xs text-muted">{s.detail}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-[5px] bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand">
                  <ServicesIcon className="h-3.5 w-3.5" />
                  {s.subscribers} abonné{s.subscribers > 1 ? "s" : ""}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
