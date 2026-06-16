import type { ComponentType, SVGProps } from "react";

export type Channel = "appel" | "chat";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  unit?: string;
  delta: string;
  deltaNote: string;
  /** Classe Tailwind de couleur pour le delta. */
  deltaClass: string;
  icon: IconComponent;
  /** Classe Tailwind de couleur de l'icône. */
  iconClass: string;
  /** Classe Tailwind de fond de la pastille d'icône. */
  iconBgClass: string;
}

export interface QueueEntry {
  id: string;
  position: number;
  phone: string;
  name: string;
  channel: Channel;
  waitTime: string;
  reason: string;
}

export interface Complaint {
  id: string;
  reference: string;
  subject: string;
  createdAt: string;
  sla: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: IconComponent;
}
