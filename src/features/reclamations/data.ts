import {
  ClipboardIcon,
  CloseSquareIcon,
  InterventionIcon,
  PauseSquareIcon,
  RelaunchIcon,
  TimeIcon,
} from "@/components/icons";
import type { StatCardData } from "@/features/accueil/types";
import type { CaseColumn, ComplaintAction, ComplaintDetail } from "./types";

export const STATS: StatCardData[] = [
  {
    id: "open",
    label: "Nbre de cases ouverts",
    value: "176",
    unit: "Cases",
    delta: "Ce mois-ci (+10)",
    deltaNote: "",
    deltaClass: "text-brand",
    icon: ClipboardIcon,
    iconClass: "text-brand",
    iconBgClass: "bg-[#fef2ec]",
  },
  {
    id: "sla",
    label: "Temps SLA traiment moyen",
    value: "36",
    unit: "Heures",
    delta: "-1H",
    deltaNote: "vs hier",
    deltaClass: "text-success",
    icon: TimeIcon,
    iconClass: "text-accent-pink",
    iconBgClass: "bg-[#ffe2f5]",
  },
  {
    id: "resolved",
    label: "Nbre de cases résolus",
    value: "106",
    unit: "Cases",
    delta: "Ce mois-ci (+22)",
    deltaNote: "",
    deltaClass: "text-brand",
    icon: ClipboardIcon,
    iconClass: "text-brand",
    iconBgClass: "bg-[#fef2ec]",
  },
  {
    id: "ongoing",
    label: "Nbre de cases en cours",
    value: "33",
    unit: "Cases",
    delta: "depuis hier",
    deltaNote: "",
    deltaClass: "text-brand",
    icon: ClipboardIcon,
    iconClass: "text-brand",
    iconBgClass: "bg-[#fef2ec]",
  },
];

const SUBJECT = "Problème de connection internet";

export const CASE_COLUMNS: CaseColumn[] = [
  {
    id: "nouveau",
    title: "Nouveau",
    cardClass: "bg-white",
    cards: [
      { id: "n1", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "KA", name: "Kylian Amangrah" } },
      { id: "n2", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "DG", name: "David Grasso" } },
      { id: "n3", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "FF", name: "Fatim Fofana" } },
      { id: "n4", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "OS", name: "Olivia Samuel" } },
      { id: "n5", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "OS", name: "Olivia Samuel" } },
    ],
  },
  {
    id: "en-analyse",
    title: "En analyse",
    cardClass: "bg-[#fffbec]",
    cards: [
      { id: "a1", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "TY", name: "Tania Yao" } },
      { id: "a2", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "GP", name: "Grace Pooda" } },
    ],
  },
  {
    id: "intervention",
    title: "Intervention",
    cardClass: "bg-[#ffeded]",
    cards: [
      { id: "i1", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "EK", name: "Erinn Kanga" } },
      { id: "i2", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "RI", name: "Ruan Irié" } },
      { id: "i3", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "HK", name: "Hélèna Ursula Kodia" } },
    ],
  },
  {
    id: "resolution",
    title: "Résolution",
    cardClass: "bg-[#ddfff5]",
    cards: [
      { id: "r1", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "UL", name: "Urielle Légré" } },
    ],
  },
  {
    id: "cloture",
    title: "Clôture",
    cardClass: "bg-[#eaeaea]",
    cards: [
      { id: "c1", reference: "RCLM-6789-00022", subject: SUBJECT, agent: { initials: "WT", name: "Waissa Touré" } },
    ],
  },
];

export const COMPLAINT: ComplaintDetail = {
  reference: "RCLM-6789-00022",
  status: "Intervention",
  subject: SUBJECT,
  createdAt: "Créé le 20.05.2026 | Il y a 2H",
  channel: "Appel",
  slaPercent: 66,
  slaRemaining: "06:45:12 restantes",
  description: {
    intro:
      "Le client signale une instabilité de la connexion Internet Fibre depuis le 08/05/2024 aux environs de 19h.",
    points: [
      "Un redémarrage du modem ainsi qu'une vérification des branchements ont été effectués sans amélioration.",
      "Le client précise que le débit est très faible et que certaines pages ne se chargent plus correctement.",
    ],
  },
  client: {
    initials: "HK",
    name: "Hélèna Ursula Kodia",
    phone: "07 07 88 99 65 33",
    email: "helenasulakodia@gmail.com",
    address: "Abidjan, Cocody-Riviera 4",
  },
  assignee: {
    initials: "DG",
    name: "Dorine Gambela",
    role: "Technicien Cables",
  },
};

export const COMPLAINT_ACTIONS: ComplaintAction[] = [
  { id: "relaunch", label: "Relancer", icon: RelaunchIcon },
  { id: "close", label: "Clôturer", icon: CloseSquareIcon },
  { id: "hold", label: "Mettre en attente", icon: PauseSquareIcon },
  { id: "intervention", label: "Intervention", icon: InterventionIcon },
];
