import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { canAccess } from "./roles";
import { verifySessionToken, type SessionPayload } from "./crypto";

export const SESSION_COOKIE = "hermes_session";

export const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 8, // 8h
};

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/** À appeler en tête d'une page protégée. Redirige si non connecté / non autorisé. */
export async function requireAccess(key: string): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!canAccess(session.role, key)) redirect("/");
  return session;
}
