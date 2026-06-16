"use client";

import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import { formatFcfa } from "@/lib/format";
import { STATUS_LABELS } from "@/lib/reclamations";
import MiniStat from "@/components/shared/mini-stat";
import {
  ComplaintIcon,
  ConnectIcon,
  PersonIcon,
  QueueIcon,
} from "@/components/icons";
import type { ReclamationStatus, StatsDTO } from "@/types/api";

const STATUS_COLOR: Record<ReclamationStatus, string> = {
  NOUVEAU: "#2c83f4",
  EN_ANALYSE: "#f0a500",
  INTERVENTION: "#ff6600",
  RESOLUTION: "#08b13d",
  CLOTURE: "#6f6f6f",
};

export default function DashboardView() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["stats"],
    queryFn: () => getJSON<StatsDTO>("/api/stats"),
  });

  if (isLoading) {
    return <p className="text-sm text-muted-soft">Chargement du tableau de bord…</p>;
  }
  if (isError || !data) {
    return <p className="text-sm text-danger">{(error as Error)?.message ?? "Erreur"}</p>;
  }

  const maxStatus = Math.max(1, ...data.reclamationsByStatus.map((s) => s.count));

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 gap-5 xl:grid-cols-4">
        <MiniStat label="Clients" value={data.clients} icon={PersonIcon} iconBgClass="bg-[#fef2ec]" iconClass="text-brand" />
        <MiniStat label="File d'attente" value={data.queueWaiting} icon={QueueIcon} iconBgClass="bg-[#dcebff]" iconClass="text-[#0a51af]" />
        <MiniStat label="Interactions" value={data.interactions} icon={ConnectIcon} iconBgClass="bg-[#e3fff0]" iconClass="text-success" />
        <MiniStat label="Réclamations" value={data.reclamationsTotal} icon={ComplaintIcon} iconBgClass="bg-[#ffecec]" iconClass="text-danger" />
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_344px]">
        <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
          <h2 className="text-sm font-bold text-ink">Réclamations par statut</h2>
          <div className="mt-5 space-y-4">
            {data.reclamationsByStatus.map((row) => (
              <div key={row.status} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-xs text-muted">{STATUS_LABELS[row.status]}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#edeef2]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(row.count / maxStatus) * 100}%`,
                      backgroundColor: STATUS_COLOR[row.status],
                    }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right text-xs font-bold text-ink">{row.count}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
            <p className="text-sm font-bold text-ink">Solde Mobile Money (cumul)</p>
            <p className="mt-3 text-2xl font-bold text-brand">{formatFcfa(data.mobileMoneyTotal)}</p>
          </section>
          <section className="rounded-[15px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
            <p className="text-sm font-bold text-ink">Abonnements actifs</p>
            <p className="mt-3 text-2xl font-bold text-ink">{data.servicesActive}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
