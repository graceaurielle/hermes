// Module sans dépendance serveur (importable côté client : sidebar, etc.)

export type Role = "ADMIN" | "CONSEILLER" | "SUPERVISEUR" | "TECHNICIEN";

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Administrateur",
  CONSEILLER: "Conseiller",
  SUPERVISEUR: "Superviseur",
  TECHNICIEN: "Technicien",
};

/**
 * Pages autorisées par rôle (clé = 1er segment de la route).
 * ADMIN a accès à tout (court-circuité dans canAccess).
 */
export const PAGE_ROLES: Record<string, Role[]> = {
  "/": ["CONSEILLER", "SUPERVISEUR", "TECHNICIEN"],
  "/fil-attente": ["CONSEILLER", "SUPERVISEUR"],
  "/interactions": ["CONSEILLER", "SUPERVISEUR", "TECHNICIEN"],
  "/vue-360": ["CONSEILLER", "SUPERVISEUR", "TECHNICIEN"],
  "/reclamations": ["SUPERVISEUR", "TECHNICIEN"],
  "/services": ["SUPERVISEUR"],
  "/tableau-de-bord": ["SUPERVISEUR"],
  "/chat": ["CONSEILLER", "SUPERVISEUR"],
  "/historique": ["CONSEILLER", "SUPERVISEUR", "TECHNICIEN"],
  "/parametres": [], // ADMIN uniquement
};

export function canAccess(role: Role, key: string): boolean {
  if (role === "ADMIN") return true;
  return (PAGE_ROLES[key] ?? []).includes(role);
}
