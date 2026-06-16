import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatDateFr, formatTimeFr } from "@/lib/format";
import type { HistoryItemDTO } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const [events, interactions] = await Promise.all([
    prisma.reclamationEvent.findMany({
      orderBy: { createdAt: "desc" },
      take: 40,
      include: { reclamation: { include: { client: true } } },
    }),
    prisma.interaction.findMany({
      orderBy: { occurredAt: "desc" },
      take: 40,
      include: { client: true },
    }),
  ]);

  const fromEvents: HistoryItemDTO[] = events.map((e) => ({
    id: `evt-${e.id}`,
    type: "reclamation",
    title: `${e.reclamation.reference} · ${e.label}`,
    subtitle: e.reclamation.subject,
    clientName: `${e.reclamation.client.firstName} ${e.reclamation.client.lastName}`,
    clientInitials: e.reclamation.client.initials,
    dateLabel: formatDateFr(e.createdAt),
    timeLabel: formatTimeFr(e.createdAt),
    createdAt: e.createdAt.toISOString(),
  }));

  const fromInteractions: HistoryItemDTO[] = interactions.map((i) => ({
    id: `int-${i.id}`,
    type: "interaction",
    title: i.title,
    subtitle: i.subtitle,
    clientName: `${i.client.firstName} ${i.client.lastName}`,
    clientInitials: i.client.initials,
    dateLabel: formatDateFr(i.occurredAt),
    timeLabel: formatTimeFr(i.occurredAt),
    createdAt: i.occurredAt.toISOString(),
  }));

  const data = [...fromEvents, ...fromInteractions]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 50);

  return NextResponse.json(data);
}
