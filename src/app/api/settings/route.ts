import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import type { SettingsDTO } from "@/types/api";

export const dynamic = "force-dynamic";

async function getOrCreate() {
  const existing = await prisma.appSetting.findUnique({ where: { id: "app" } });
  if (existing) return existing;
  return prisma.appSetting.create({ data: { id: "app" } });
}

function serialize(s: {
  displayName: string;
  role: string;
  language: string;
  notifEmail: boolean;
  notifPush: boolean;
  theme: string;
}): SettingsDTO {
  return {
    displayName: s.displayName,
    role: s.role,
    language: s.language,
    notifEmail: s.notifEmail,
    notifPush: s.notifPush,
    theme: s.theme,
  };
}

export async function GET() {
  const settings = await getOrCreate();
  return NextResponse.json(serialize(settings));
}

const UpdateSchema = z.object({
  displayName: z.string().min(1).optional(),
  role: z.string().min(1).optional(),
  language: z.string().min(1).optional(),
  notifEmail: z.boolean().optional(),
  notifPush: z.boolean().optional(),
  theme: z.string().min(1).optional(),
});

export async function PATCH(req: Request) {
  const parsed = UpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  await getOrCreate();
  const updated = await prisma.appSetting.update({
    where: { id: "app" },
    data: parsed.data,
  });

  return NextResponse.json(serialize(updated));
}
