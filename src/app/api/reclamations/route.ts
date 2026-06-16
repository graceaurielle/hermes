import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { serializeReclamation, SLA_BY_STATUS } from "@/lib/reclamations";
import type { ReclamationStatus } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const clientId = url.searchParams.get("clientId") ?? undefined;
  const status = (url.searchParams.get("status") as ReclamationStatus | null) ?? undefined;

  const items = await prisma.reclamation.findMany({
    where: {
      ...(clientId ? { clientId } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { client: true },
  });

  return NextResponse.json(items.map(serializeReclamation));
}

const CreateSchema = z.object({
  clientId: z.string().min(1, "Client requis"),
  subject: z.string().min(3, "Sujet trop court"),
  description: z.string().optional(),
  channel: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = CreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Données invalides" },
      { status: 400 },
    );
  }

  const { clientId, subject, description, channel } = parsed.data;
  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) {
    return NextResponse.json({ error: "Client introuvable" }, { status: 404 });
  }

  const count = await prisma.reclamation.count();
  const reference = `RCLM-6789-${String(count + 23).padStart(5, "0")}`;

  const created = await prisma.reclamation.create({
    data: {
      reference,
      clientId,
      subject,
      description: description ?? null,
      channel: channel ?? "Chat",
      status: "NOUVEAU",
      slaPercent: SLA_BY_STATUS.NOUVEAU,
      slaRemaining: "08:00:00 restantes",
      assigneeName: "Dorine Gambela",
      assigneeRole: "Technicien Cables",
      events: { create: { toStatus: "NOUVEAU", label: "Réclamation créée" } },
    },
    include: { client: true },
  });

  return NextResponse.json(serializeReclamation(created), { status: 201 });
}
