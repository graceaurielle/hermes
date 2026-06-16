"use client";

import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import MiniStat from "@/components/shared/mini-stat";
import { ChatFillIcon, PersonIcon, PhoneIcon, TimeIcon } from "@/components/icons";
import type { QueueItemDTO } from "@/types/api";

export default function QueueStats() {
  const { data = [] } = useQuery({
    queryKey: ["queue"],
    queryFn: () => getJSON<QueueItemDTO[]>("/api/queue"),
  });

  const appels = data.filter((d) => d.channel === "appel").length;
  const chats = data.filter((d) => d.channel === "chat").length;

  return (
    <section className="grid grid-cols-2 gap-5 xl:grid-cols-4">
      <MiniStat label="En attente" value={data.length} icon={PersonIcon} iconBgClass="bg-[#fef2ec]" iconClass="text-brand" />
      <MiniStat label="Appels" value={appels} icon={PhoneIcon} iconBgClass="bg-[#dcebff]" iconClass="text-[#0a51af]" />
      <MiniStat label="Chats" value={chats} icon={ChatFillIcon} iconBgClass="bg-[#e3fff0]" iconClass="text-success" />
      <MiniStat label="Attente moyenne" value="02:45" icon={TimeIcon} iconBgClass="bg-[#ffe2f5]" iconClass="text-accent-pink" />
    </section>
  );
}
