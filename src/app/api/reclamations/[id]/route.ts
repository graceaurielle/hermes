import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { serializeReclamation, SLA_BY_STATUS, STATUS_LABELS } from "@/lib/reclamations";

const StatusSchema = z.object({
  status: z.enum(["NOUVEAU", "EN_ANALYSE", "INTERVENTION", "RESOLUTION", "CLOTURE"]),
});

/** Mise à jour du statut d'une réclamation (workflow Kanban) + historique. */
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const parsed = StatusSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Statut invalide" }, { status: 400 });
  }

  const current = await prisma.reclamation.findUnique({ where: { id } });
  if (!current) {
    return NextResponse.json({ error: "Réclamation introuvable" }, { status: 404 });
  }

  const { status } = parsed.data;
  const updated = await prisma.reclamation.update({
    where: { id },
    data: {
      status,
      slaPercent: SLA_BY_STATUS[status],
      slaRemaining: status === "CLOTURE" ? null : current.slaRemaining,
      events: {
        create: {
          fromStatus: current.status,
          toStatus: status,
          label: `Statut → ${STATUS_LABELS[status]}`,
        },
      },
    },
    include: { client: true },
  });

  return NextResponse.json(serializeReclamation(updated));
}
