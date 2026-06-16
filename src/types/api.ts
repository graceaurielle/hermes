export type ReclamationStatus =
  | "NOUVEAU"
  | "EN_ANALYSE"
  | "INTERVENTION"
  | "RESOLUTION"
  | "CLOTURE";

export interface QueueItemDTO {
  id: string;
  clientId: string;
  position: number;
  phone: string;
  name: string;
  channel: "appel" | "chat";
  waitTime: string;
  reason: string;
  contactsToday: number;
}

export interface ActiveCallDTO {
  id: string;
  clientId: string;
  name: string;
  initials: string;
  reason: string;
  startedAt: string;
}

export interface ClientSummaryDTO {
  id: string;
  name: string;
  initials: string;
  phone: string;
  email: string;
  clientCode: string;
}

export interface ReclamationDTO {
  id: string;
  reference: string;
  clientId: string;
  clientName: string;
  clientInitials: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  subject: string;
  description: string | null;
  status: ReclamationStatus;
  channel: string;
  slaPercent: number;
  slaRemaining: string | null;
  assigneeName: string | null;
  assigneeRole: string | null;
  createdAtLabel: string;
  createdAt: string;
}

export type InteractionChannelDTO =
  | "appel-entrant"
  | "appel-sortant"
  | "agence"
  | "chat";

export interface InteractionDTO {
  id: string;
  clientId: string;
  clientName: string;
  clientInitials: string;
  channel: InteractionChannelDTO;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  createdAt: string;
}

export interface ServiceAggDTO {
  name: string;
  detail: string;
  subscribers: number;
}

export interface StatsDTO {
  clients: number;
  queueWaiting: number;
  interactions: number;
  interactionsToday: number;
  avgWaitLabel: string;
  reclamationsTotal: number;
  reclamationsByStatus: { status: ReclamationStatus; count: number }[];
  slaAverage: number;
  mobileMoneyTotal: number;
  servicesActive: number;
}

export interface HistoryItemDTO {
  id: string;
  type: "reclamation" | "interaction";
  title: string;
  subtitle: string;
  clientName: string;
  clientInitials: string;
  dateLabel: string;
  timeLabel: string;
  createdAt: string;
}

export interface ChatConversationDTO {
  clientId: string;
  clientName: string;
  clientInitials: string;
  lastMessage: string;
  lastAtLabel: string;
  count: number;
}

export interface ChatMessageDTO {
  id: string;
  author: "CLIENT" | "AGENT";
  body: string;
  timeLabel: string;
  createdAt: string;
}

export interface SettingsDTO {
  displayName: string;
  role: string;
  language: string;
  notifEmail: boolean;
  notifPush: boolean;
  theme: string;
}

export interface NoteDTO {
  id: string;
  content: string;
  author: string;
  createdAt: string;
}
