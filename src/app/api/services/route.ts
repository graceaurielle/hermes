import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ServiceAggDTO } from "@/types/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const services = await prisma.service.findMany({ orderBy: { name: "asc" } });

  // Agrégation par nom de service (nombre d'abonnés).
  const byName = new Map<string, ServiceAggDTO>();
  for (const s of services) {
    const existing = byName.get(s.name);
    if (existing) {
      existing.subscribers += 1;
    } else {
      byName.set(s.name, { name: s.name, detail: s.detail, subscribers: 1 });
    }
  }

  const data = [...byName.values()].sort((a, b) => b.subscribers - a.subscribers);
  return NextResponse.json(data);
}
