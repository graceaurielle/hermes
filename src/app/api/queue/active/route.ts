import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ActiveCallDTO } from "@/types/api";

export const dynamic = "force-dynamic";

/** Appel en cours = entrée de file prise en charge (IN_PROGRESS). */
export async function GET() {
  const entry = await prisma.queueEntry.findFirst({
    where: { status: "IN_PROGRESS" },
    orderBy: { startedAt: "desc" },
    include: { client: true },
  });

  if (!entry) {
    return NextResponse.json(null);
  }

  const data: ActiveCallDTO = {
    id: entry.id,
    clientId: entry.clientId,
    name: `${entry.client.firstName} ${entry.client.lastName}`,
    initials: entry.client.initials,
    reason: entry.reason,
    startedAt: (entry.startedAt ?? entry.createdAt).toISOString(),
  };

  return NextResponse.json(data);
}

/** Raccrocher → clôture l'appel en cours. */
export async function DELETE() {
  await prisma.queueEntry.updateMany({
    where: { status: "IN_PROGRESS" },
    data: { status: "DONE" },
  });

  return NextResponse.json({ ok: true });
}
