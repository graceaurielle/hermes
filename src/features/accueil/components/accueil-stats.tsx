"use client";

import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import StatCard from "./stat-card";
import {
  ComplaintIcon,
  ConnectIcon,
  LikeIcon,
  PersonIcon,
  TimeIcon,
} from "@/components/icons";
import type { StatCardData } from "../types";
import type { StatsDTO } from "@/types/api";

function buildStats(s: StatsDTO): StatCardData[] {
  const open = s.reclamationsByStatus
    .filter((r) => r.status !== "CLOTURE" && r.status !== "RESOLUTION")
    .reduce((sum, r) => sum + r.count, 0);

  const resolved = s.reclamationsByStatus
    .filter((r) => r.status === "CLOTURE" || r.status === "RESOLUTION")
    .reduce((sum, r) => sum + r.count, 0);

  const satisfaction = s.reclamationsTotal
    ? Math.round((resolved / s.reclamationsTotal) * 100)
    : 0;

  return [
    {
      id: "waiting",
      label: "Clients en attente",
      value: String(s.queueWaiting),
      unit: "Clients",
      delta: "",
      deltaNote: "en temps réel",
      deltaClass: "text-brand",
      icon: PersonIcon,
      iconClass: "text-brand",
      iconBgClass: "bg-[#fef2ec]",
    },
    {
      id: "avg-wait",
      label: "Temps d'attente moyen",
      value: s.avgWaitLabel,
      unit: "min",
      delta: "",
      deltaNote: "file actuelle",
      deltaClass: "text-muted-soft",
      icon: TimeIcon,
      iconClass: "text-accent-pink",
      iconBgClass: "bg-[#ffe2f5]",
    },
    {
      id: "interactions",
      label: "Nbre interactions du jour",
      value: String(s.interactionsToday),
      unit: "Intéractions",
      delta: "",
      deltaNote: "aujourd'hui",
      deltaClass: "text-[#0a51af]",
      icon: ConnectIcon,
      iconClass: "text-[#0a51af]",
      iconBgClass: "bg-[#dcebff]",
    },
    {
      id: "complaints",
      label: "Réclamations ouvertes",
      value: String(open),
      unit: "réclamations",
      delta: "",
      deltaNote: "non clôturées",
      deltaClass: "text-info",
      icon: ComplaintIcon,
      iconClass: "text-danger",
      iconBgClass: "bg-[#ffecec]",
    },
    {
      id: "satisfaction",
      label: "Satisfaction Client",
      value: String(satisfaction),
      unit: "%",
      delta: "",
      deltaNote: "taux de résolution",
      deltaClass: "text-success",
      icon: LikeIcon,
      iconClass: "text-[#036f4f]",
      iconBgClass: "bg-[#c3ffce]",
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

export default function AccueilStats() {
  const { data } = useQuery({
    queryKey: ["stats"],
    queryFn: () => getJSON<StatsDTO>("/api/stats"),
  });

  const stats = data ? buildStats(data) : PLACEHOLDER;

  return (
    <section className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-5">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
