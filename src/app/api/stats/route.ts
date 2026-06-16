import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { STATUS_ORDER } from "@/lib/reclamations";
import type { StatsDTO } from "@/types/api";

export const dynamic = "force-dynamic";

function parseWait(value: string): number {
  const [m, s] = value.split(":").map((n) => Number.parseInt(n, 10));
  if (Number.isNaN(m)) return 0;
  return m * 60 + (Number.isNaN(s) ? 0 : s);
}

function formatWait(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.round(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export async function GET() {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [
    clients,
    queueWaiting,
    interactions,
    interactionsToday,
    reclamationsTotal,
    servicesActive,
    grouped,
    mobile,
    waitingEntries,
    slaAgg,
  ] = await Promise.all([
    prisma.client.count(),
    prisma.queueEntry.count({ where: { status: "WAITING" } }),
    prisma.interaction.count(),
    prisma.interaction.count({ where: { occurredAt: { gte: startOfDay } } }),
    prisma.reclamation.count(),
    prisma.service.count(),
    prisma.reclamation.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.client.aggregate({ _sum: { mobileMoneyBalance: true } }),
    prisma.queueEntry.findMany({ where: { status: "WAITING" }, select: { waitTime: true } }),
    prisma.reclamation.aggregate({ _avg: { slaPercent: true } }),
  ]);

  const countByStatus = new Map(grouped.map((g) => [g.status, g._count._all]));

  const avgWaitLabel = waitingEntries.length
    ? formatWait(
        waitingEntries.reduce((sum, e) => sum + parseWait(e.waitTime), 0) /
          waitingEntries.length,
      )
    : "00:00";

  const data: StatsDTO = {
    clients,
    queueWaiting,
    interactions,
    interactionsToday,
    avgWaitLabel,
    reclamationsTotal,
    servicesActive,
    mobileMoneyTotal: mobile._sum.mobileMoneyBalance ?? 0,
    reclamationsByStatus: STATUS_ORDER.map((status) => ({
      status,
      count: countByStatus.get(status) ?? 0,
    })),
    slaAverage: Math.round(slaAgg._avg.slaPercent ?? 0),
  };

  return NextResponse.json(data);
}
