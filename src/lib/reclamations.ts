import type { Client, Reclamation } from "@prisma/client";
import { formatDateFr, relativeFr } from "./format";
import type { ReclamationDTO, ReclamationStatus } from "@/types/api";

export const STATUS_ORDER: ReclamationStatus[] = [
  "NOUVEAU",
  "EN_ANALYSE",
  "INTERVENTION",
  "RESOLUTION",
  "CLOTURE",
];

export const STATUS_LABELS: Record<ReclamationStatus, string> = {
  NOUVEAU: "Nouveau",
  EN_ANALYSE: "En analyse",
  INTERVENTION: "Intervention",
  RESOLUTION: "Résolution",
  CLOTURE: "Clôture",
};

export const SLA_BY_STATUS: Record<ReclamationStatus, number> = {
  NOUVEAU: 100,
  EN_ANALYSE: 80,
  INTERVENTION: 66,
  RESOLUTION: 30,
  CLOTURE: 0,
};

export function serializeReclamation(r: Reclamation & { client: Client }): ReclamationDTO {
  return {
    id: r.id,
    reference: r.reference,
    clientId: r.clientId,
    clientName: `${r.client.firstName} ${r.client.lastName}`,
    clientInitials: r.client.initials,
    clientPhone: r.client.phone,
    clientEmail: r.client.email,
    clientAddress: r.client.address,
    subject: r.subject,
    description: r.description,
    status: r.status,
    channel: r.channel,
    slaPercent: r.slaPercent,
    slaRemaining: r.slaRemaining,
    assigneeName: r.assigneeName,
    assigneeRole: r.assigneeRole,
    createdAtLabel: `Créé le ${formatDateFr(r.createdAt)} | ${relativeFr(r.createdAt)}`,
    createdAt: r.createdAt.toISOString(),
  };
}
