import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface ClientProfile {
  initials: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  clientId: string;
  profile: string;
  subscriptionDate: string;
  type: string;
  situation: string;
  idDocument: string;
}

export interface ActiveService {
  id: string;
  name: string;
  detail: string;
  since: string;
}

export type InteractionChannel = "appel-entrant" | "agence" | "appel-sortant" | "chat";

export interface Interaction {
  id: string;
  channel: InteractionChannel;
  title: string;
  subtitle: string;
  date: string;
  time: string;
}

export interface ResolvedComplaint {
  id: string;
  reference: string;
  subject: string;
  createdAt: string;
  sla: string;
}

export interface ConsumptionSlice {
  id: string;
  label: string;
  amount: number;
  /** Classe Tailwind de couleur (texte + fond pastille). */
  colorClass: string;
  /** Couleur hex pour l'arc du donut. */
  hex: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: IconComponent;
}

export interface Note {
  content: string;
  author: string;
}
