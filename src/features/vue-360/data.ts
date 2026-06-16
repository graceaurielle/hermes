import {
  ChatIcon,
  ComplaintIcon,
  InterventionIcon,
  PersonSlashIcon,
  ProfileSearchIcon,
  TransferIcon,
} from "@/components/icons";
import type {
  ActiveService,
  ClientProfile,
  ConsumptionSlice,
  Interaction,
  Note,
  QuickAction,
  ResolvedComplaint,
} from "./types";

export const CLIENT: ClientProfile = {
  initials: "HK",
  name: "Hélèna Ursula Kodia",
  phone: "07 07 88 99 65 33",
  email: "helenasulakodia@gmail.com",
  address: "Abidjan, Cocody-Riviera 4",
  clientId: "CL-RT09758345",
  profile: "Aigle",
  subscriptionDate: "20.06.2010",
  type: "Particulier",
  situation: "Actif",
  idDocument: "CNI - CI1255667GB67",
};

export const ACTIVE_SERVICES: ActiveService[] = [
  { id: "s1", name: "Max it TV", detail: "Abonnement mensuel", since: "Depuis le 20.05.2026" },
  { id: "s2", name: "Box Internet", detail: "Illimité 200M-Fibre Box", since: "Depuis le 20.05.2026" },
  { id: "s3", name: "PONT HKB", detail: "Abonnement mensuel", since: "Depuis le 20.05.2026" },
];

export const INTERACTIONS: Interaction[] = [
  { id: "i1", channel: "appel-entrant", title: "Appel entrant", subtitle: "Demande d'informations", date: "10.03.2026", time: "10:45" },
  { id: "i2", channel: "agence", title: "Visite en Agence", subtitle: "Réclamation", date: "10.03.2026", time: "10:45" },
  { id: "i3", channel: "appel-entrant", title: "Appel entrant", subtitle: "Problème de connexion", date: "10.03.2026", time: "10:45" },
  { id: "i4", channel: "chat", title: "Chat", subtitle: "Demande d'informations", date: "10.03.2026", time: "10:45" },
  { id: "i5", channel: "appel-sortant", title: "Appel sortant", subtitle: "Demande de remboursement", date: "10.03.2026", time: "10:45" },
];

export const RESOLVED_COMPLAINTS: ResolvedComplaint[] = [
  { id: "r1", reference: "RCLM-6789-00022", subject: "Problème de connexion internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
  { id: "r2", reference: "RCLM-6789-00023", subject: "Demande de remboursement", createdAt: "Créé le 19.05.2026 | Il y a 2H", sla: "30h" },
  { id: "r3", reference: "RCLM-6789-00022", subject: "Problème de connextion internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
  { id: "r4", reference: "RCLM-6789-00022", subject: "Problème de connection internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
];

export const CONSUMPTION: ConsumptionSlice[] = [
  { id: "internet", label: "Internet", amount: 10050, colorClass: "bg-success", hex: "#08b13d" },
  { id: "appels", label: "Appels", amount: 10000, colorClass: "bg-accent-pink", hex: "#ff005e" },
  { id: "autres", label: "Autres", amount: 3300, colorClass: "bg-[#0a51af]", hex: "#0a51af" },
];

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "chat", label: "Chat", icon: ChatIcon },
  { id: "complaint", label: "Réclamtion", icon: ComplaintIcon },
  { id: "special-number", label: "N° spécifique", icon: ProfileSearchIcon },
  { id: "transfer", label: "Transfert", icon: TransferIcon },
  { id: "intervention", label: "Intervention", icon: InterventionIcon },
  { id: "report", label: "Signaler", icon: PersonSlashIcon },
];

export const NOTE: Note = {
  content:
    "Client satisfait par la prise en charge. Intervention terrain potentiellement nécessaire.",
  author: "Kadi Koné | 20.05.2026",
};
