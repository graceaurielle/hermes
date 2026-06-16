import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface CaseCard {
  id: string;
  reference: string;
  subject: string;
  agent: { initials: string; name: string };
}

export interface CaseColumn {
  id: string;
  title: string;
  cards: CaseCard[];
  /** Classe Tailwind du fond des cartes de la colonne. */
  cardClass: string;
}

export interface ComplaintAction {
  id: string;
  label: string;
  icon: IconComponent;
}

export interface ComplaintDetail {
  reference: string;
  status: string;
  subject: string;
  createdAt: string;
  channel: string;
  slaPercent: number;
  slaRemaining: string;
  description: { intro: string; points: string[] };
  client: {
    initials: string;
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  assignee: { initials: string; name: string; role: string };
}
