import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { formatDateFr } from "@/lib/format";
import type { NoteDTO } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const clientId = new URL(req.url).searchParams.get("clientId");
  if (!clientId) {
    return NextResponse.json({ error: "clientId requis" }, { status: 400 });
  }

  const notes = await prisma.note.findMany({
    where: { clientId },
    orderBy: { createdAt: "desc" },
  });

  const data: NoteDTO[] = notes.map((n) => ({
    id: n.id,
    content: n.content,
    author: n.author,
    createdAt: n.createdAt.toISOString(),
  }));

  return NextResponse.json(data);
}

const CreateSchema = z.object({
  clientId: z.string().min(1),
  content: z.string().min(2, "Note trop courte"),
});

export async function POST(req: Request) {
  const parsed = CreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Données invalides" },
      { status: 400 },
    );
  }

  const { clientId, content } = parsed.data;
  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) {
    return NextResponse.json({ error: "Client introuvable" }, { status: 404 });
  }

  const settings = await prisma.appSetting.findUnique({ where: { id: "app" } });
  const author = `${settings?.displayName ?? "Dorine Gambela"} | ${formatDateFr(new Date())}`;

  const note = await prisma.note.create({
    data: { clientId, content, author },
  });

  const dto: NoteDTO = {
    id: note.id,
    content: note.content,
    author: note.author,
    createdAt: note.createdAt.toISOString(),
  };

  return NextResponse.json(dto, { status: 201 });
}
