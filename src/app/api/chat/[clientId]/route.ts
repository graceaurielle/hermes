import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { formatTimeFr } from "@/lib/format";
import type { ChatMessageDTO } from "@/types/api";

export const dynamic = "force-dynamic";

function serialize(m: { id: string; author: "CLIENT" | "AGENT"; body: string; createdAt: Date }): ChatMessageDTO {
  return {
    id: m.id,
    author: m.author,
    body: m.body,
    timeLabel: formatTimeFr(m.createdAt),
    createdAt: m.createdAt.toISOString(),
  };
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ clientId: string }> },
) {
  const { clientId } = await params;
  const messages = await prisma.chatMessage.findMany({
    where: { clientId },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(messages.map(serialize));
}

const SendSchema = z.object({ body: z.string().min(1, "Message vide") });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ clientId: string }> },
) {
  const { clientId } = await params;
  const parsed = SendSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Message vide" }, { status: 400 });
  }

  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) {
    return NextResponse.json({ error: "Client introuvable" }, { status: 404 });
  }

  const message = await prisma.chatMessage.create({
    data: { clientId, author: "AGENT", body: parsed.data.body },
  });

  return NextResponse.json(serialize(message), { status: 201 });
}
