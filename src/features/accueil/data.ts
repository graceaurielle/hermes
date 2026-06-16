import {
  ComplaintIcon,
  ConnectIcon,
  HashIcon,
  InterventionIcon,
  LikeIcon,
  PersonIcon,
  SignalIcon,
  TimeIcon,
} from "@/components/icons";
import type { Complaint, QueueEntry, QuickAction, StatCardData } from "./types";

export const STATS: StatCardData[] = [
  {
    id: "waiting",
    label: "Clients en attente",
    value: "12",
    unit: "Clients",
    delta: "+3",
    deltaNote: "depuis 11H00",
    deltaClass: "text-brand",
    icon: PersonIcon,
    iconClass: "text-brand",
    iconBgClass: "bg-[#fef2ec]",
  },
  {
    id: "avg-wait",
    label: "Temps d'attente moyen",
    value: "02:45",
    unit: "min",
    delta: "-00:45",
    deltaNote: "vs hier",
    deltaClass: "text-success",
    icon: TimeIcon,
    iconClass: "text-accent-pink",
    iconBgClass: "bg-[#ffe2f5]",
  },
  {
    id: "interactions",
    label: "Nbre interactions du jour",
    value: "29",
    unit: "Intéractions",
    delta: "-9",
    deltaNote: "vs hier",
    deltaClass: "text-danger",
    icon: ConnectIcon,
    iconClass: "text-[#0a51af]",
    iconBgClass: "bg-[#dcebff]",
  },
  {
    id: "complaints",
    label: "Réclamations ouvertes",
    value: "08",
    unit: "réclamations",
    delta: "+3",
    deltaNote: "en cours",
    deltaClass: "text-info",
    icon: ComplaintIcon,
    iconClass: "text-danger",
    iconBgClass: "bg-[#ffecec]",
  },
  {
    id: "satisfaction",
    label: "Satisfaction Client",
    value: "92",
    unit: "%",
    delta: "+3",
    deltaNote: "% vs hier",
    deltaClass: "text-success",
    icon: LikeIcon,
    iconClass: "text-[#036f4f]",
    iconBgClass: "bg-[#c3ffce]",
  },
];

export const QUEUE: QueueEntry[] = [
  { id: "q1", position: 1, phone: "07 09 00 45 67", name: "Arnaud Godo", channel: "appel", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q2", position: 2, phone: "07 09 00 45 67", name: "Laetitia Poda", channel: "appel", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q3", position: 3, phone: "07 09 00 45 67", name: "Zackary Davo", channel: "chat", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q4", position: 4, phone: "07 09 00 45 67", name: "Idrissa Koné", channel: "appel", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q5", position: 5, phone: "07 09 00 45 67", name: "Quentin Silué", channel: "appel", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q6", position: 6, phone: "07 09 00 45 67", name: "Sandra Fofana", channel: "appel", waitTime: "02:15", reason: "Problème de connection internet" },
  { id: "q7", position: 7, phone: "07 09 00 45 67", name: "Josia Kouao", channel: "chat", waitTime: "02:15", reason: "Problème de connection internet" },
];

export const COMPLAINTS: Complaint[] = [
  { id: "c1", reference: "RCLM-6789-00022", subject: "Problème de connection internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
  { id: "c2", reference: "RCLM-6789-00022", subject: "Demande remboursement", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
  { id: "c3", reference: "RCLM-6789-00022", subject: "Problème de connection internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
  { id: "c4", reference: "RCLM-6789-00022", subject: "Problème de connection internet", createdAt: "Créé le 20.05.2026 | Il y a 2H", sla: "46h" },
];

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "complaint", label: "Réclamtion", icon: ComplaintIcon },
  { id: "special-number", label: "N° spécifique", icon: HashIcon },
  { id: "intervention", label: "Intervention", icon: InterventionIcon },
  { id: "report", label: "Signaler", icon: SignalIcon },
];
