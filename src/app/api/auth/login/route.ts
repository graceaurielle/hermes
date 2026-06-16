import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { COOKIE_OPTIONS, SESSION_COOKIE } from "@/lib/auth";
import { createSessionToken, verifyPassword } from "@/lib/crypto";
import type { Role } from "@/lib/roles";

const LoginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export async function POST(req: Request) {
  const parsed = LoginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Identifiants invalides" }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Email ou mot de passe incorrect" }, { status: 401 });
  }

  const token = createSessionToken({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role as Role,
  });

  const res = NextResponse.json({
    name: user.name,
    email: user.email,
    role: user.role,
  });
  res.cookies.set(SESSION_COOKIE, token, COOKIE_OPTIONS);
  return res;
}
