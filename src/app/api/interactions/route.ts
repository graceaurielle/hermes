import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { formatDateFr, formatTimeFr } from "@/lib/format";
import type { InteractionChannelDTO, InteractionDTO } from "@/types/api";

export const dynamic = "force-dynamic";

const CHANNEL_MAP: Record<string, InteractionChannelDTO> = {
  APPEL_ENTRANT: "appel-entrant",
  APPEL_SORTANT: "appel-sortant",
  AGENCE: "agence",
  CHAT: "chat",
};

const CreateSchema = z.object({
  clientId: z.string().min(1),
  channel: z.enum(["APPEL_ENTRANT", "APPEL_SORTANT", "AGENCE", "CHAT"]).optional(),
  title: z.string().min(1),
  subtitle: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = CreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  const { clientId, channel, title, subtitle } = parsed.data;
  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) {
    return NextResponse.json({ error: "Client introuvable" }, { status: 404 });
  }

  const created = await prisma.interaction.create({
    data: {
      clientId,
      channel: channel ?? "APPEL_ENTRANT",
      title,
      subtitle: subtitle ?? "",
    },
  });

  return NextResponse.json({ id: created.id }, { status: 201 });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const clientId = url.searchParams.get("clientId") ?? undefined;

  const items = await prisma.interaction.findMany({
    where: clientId ? { clientId } : {},
    orderBy: { occurredAt: "desc" },
    take: 60,
    include: { client: true },
  });

  const data: InteractionDTO[] = items.map((i) => ({
    id: i.id,
    clientId: i.clientId,
    clientName: `${i.client.firstName} ${i.client.lastName}`,
    clientInitials: i.client.initials,
    channel: CHANNEL_MAP[i.channel] ?? "appel-entrant",
    title: i.title,
    subtitle: i.subtitle,
    dateLabel: formatDateFr(i.occurredAt),
    timeLabel: formatTimeFr(i.occurredAt),
    createdAt: i.occurredAt.toISOString(),
  }));

  return NextResponse.json(data);
}
