import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Prise en charge d'un client depuis la file → ouvre sa Vue 360°. */
export async function PATCH(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const entry = await prisma.queueEntry.findUnique({
    where: { id },
    include: { client: true },
  });
  if (!entry) {
    return NextResponse.json({ error: "Entrée de file introuvable" }, { status: 404 });
  }

  await prisma.queueEntry.update({
    where: { id },
    data: { status: "IN_PROGRESS", startedAt: new Date() },
  });

  await prisma.interaction.create({
    data: {
      clientId: entry.clientId,
      channel: "APPEL_ENTRANT",
      title: "Prise en charge",
      subtitle: entry.reason,
    },
  });

  return NextResponse.json({ clientId: entry.clientId });
}
