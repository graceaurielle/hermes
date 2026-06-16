"use client";

import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import StatCard from "@/features/accueil/components/stat-card";
import { ClipboardIcon, TimeIcon } from "@/components/icons";
import type { StatCardData } from "@/features/accueil/types";
import type { StatsDTO } from "@/types/api";

function buildStats(s: StatsDTO): StatCardData[] {
  const open = s.reclamationsByStatus
    .filter((r) => r.status !== "CLOTURE" && r.status !== "RESOLUTION")
    .reduce((sum, r) => sum + r.count, 0);

  const resolved = s.reclamationsByStatus
    .filter((r) => r.status === "CLOTURE" || r.status === "RESOLUTION")
    .reduce((sum, r) => sum + r.count, 0);

  const countOf = (status: StatsDTO["reclamationsByStatus"][number]["status"]) =>
    s.reclamationsByStatus.find((r) => r.status === status)?.count ?? 0;
  const inProgress = countOf("EN_ANALYSE") + countOf("INTERVENTION");

  return [
    {
      id: "open",
      label: "Nbre de cases ouverts",
      value: String(open),
      unit: "Cases",
      delta: "",
      deltaNote: "non clôturées",
      deltaClass: "text-brand",
      icon: ClipboardIcon,
      iconClass: "text-brand",
      iconBgClass: "bg-[#fef2ec]",
    },
    {
      id: "sla",
      label: "SLA moyen",
      value: String(s.slaAverage),
      unit: "%",
      delta: "",
      deltaNote: "toutes réclamations",
      deltaClass: "text-success",
      icon: TimeIcon,
      iconClass: "text-accent-pink",
      iconBgClass: "bg-[#ffe2f5]",
    },
    {
      id: "resolved",
      label: "Nbre de cases résolus",
      value: String(resolved),
      unit: "Cases",
      delta: "",
      deltaNote: "résolus / clôturés",
      deltaClass: "text-brand",
      icon: ClipboardIcon,
      iconClass: "text-brand",
      iconBgClass: "bg-[#fef2ec]",
    },
    {
      id: "ongoing",
      label: "Nbre de cases en cours",
      value: String(inProgress),
      unit: "Cases",
      delta: "",
      deltaNote: "en traitement",
      deltaClass: "text-brand",
      icon: ClipboardIcon,
      iconClass: "text-brand",
      iconBgClass: "bg-[#fef2ec]",
    },
  ];
}

const PLACEHOLDER: StatCardData[] = buildStats({
  clients: 0,
  queueWaiting: 0,
  interactions: 0,
  interactionsToday: 0,
  avgWaitLabel: "—",
  reclamationsTotal: 0,
  reclamationsByStatus: [],
  slaAverage: 0,
  mobileMoneyTotal: 0,
  servicesActive: 0,
});

export default function ReclamationsStats() {
  const { data } = useQuery({
    queryKey: ["stats"],
    queryFn: () => getJSON<StatsDTO>("/api/stats"),
  });

  const stats = data ? buildStats(data) : PLACEHOLDER;

  return (
    <section className="grid grid-cols-2 gap-5 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
