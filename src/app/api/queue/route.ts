import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { QueueItemDTO } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const entries = await prisma.queueEntry.findMany({
    where: { status: "WAITING" },
    orderBy: { position: "asc" },
    include: { client: true },
  });

  // Nombre de contacts (interactions) du jour par client → alerte "rappel".
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const grouped = await prisma.interaction.groupBy({
    by: ["clientId"],
    where: {
      clientId: { in: entries.map((e) => e.clientId) },
      occurredAt: { gte: startOfDay },
    },
    _count: { _all: true },
  });
  const contactsByClient = new Map(grouped.map((g) => [g.clientId, g._count._all]));

  const data: QueueItemDTO[] = entries.map((e) => ({
    id: e.id,
    clientId: e.clientId,
    position: e.position,
    phone: e.client.phone,
    name: `${e.client.firstName} ${e.client.lastName}`,
    channel: e.channel === "APPEL" ? "appel" : "chat",
    waitTime: e.waitTime,
    reason: e.reason,
    contactsToday: contactsByClient.get(e.clientId) ?? 0,
  }));

  return NextResponse.json(data);
}
