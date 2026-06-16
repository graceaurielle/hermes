import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { relativeFr } from "@/lib/format";
import type { ChatConversationDTO } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const messages = await prisma.chatMessage.findMany({
    orderBy: { createdAt: "desc" },
    include: { client: true },
  });

  // Regroupe par client : dernier message + total.
  const byClient = new Map<string, ChatConversationDTO>();
  for (const m of messages) {
    const existing = byClient.get(m.clientId);
    if (existing) {
      existing.count += 1;
      continue;
    }
    byClient.set(m.clientId, {
      clientId: m.clientId,
      clientName: `${m.client.firstName} ${m.client.lastName}`,
      clientInitials: m.client.initials,
      lastMessage: m.body,
      lastAtLabel: relativeFr(m.createdAt),
      count: 1,
    });
  }

  return NextResponse.json([...byClient.values()]);
}
