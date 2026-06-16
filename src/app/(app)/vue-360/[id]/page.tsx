import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAccess } from "@/lib/auth";
import { formatDateFr, formatTimeFr, relativeFr } from "@/lib/format";
import ClientHeader from "@/features/vue-360/components/client-header";
import ProfileWorkspace from "@/features/vue-360/components/profile-workspace";
import CallPanel from "@/features/vue-360/components/call-panel";
import ActionsPanelLive from "@/features/vue-360/components/actions-panel-live";
import NotesCardLive from "@/features/vue-360/components/notes-card-live";
import type {
  ActiveService,
  ClientProfile,
  ConsumptionSlice,
  Interaction,
  InteractionChannel,
  ResolvedComplaint,
} from "@/features/vue-360/types";

export const dynamic = "force-dynamic";

const CHANNEL_MAP: Record<string, InteractionChannel> = {
  APPEL_ENTRANT: "appel-entrant",
  APPEL_SORTANT: "appel-sortant",
  AGENCE: "agence",
  CHAT: "chat",
};

export default async function Vue360ClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAccess("/vue-360");
  const { id } = await params;

  const client = await prisma.client.findUnique({
    where: { id },
    include: {
      services: { orderBy: { since: "desc" } },
      interactions: { orderBy: { occurredAt: "desc" }, take: 6 },
      consumption: true,
      reclamations: { orderBy: { createdAt: "desc" } },
      notes: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  if (!client) notFound();

  const profile: ClientProfile = {
    initials: client.initials,
    name: `${client.firstName} ${client.lastName}`,
    phone: client.phone,
    email: client.email,
    address: client.address,
    clientId: client.clientCode,
    profile: client.profile,
    subscriptionDate: formatDateFr(client.subscribedAt),
    type: client.type,
    situation: client.status === "ACTIF" ? "Actif" : "Inactif",
    idDocument: client.idDocument,
  };

  const services: ActiveService[] = client.services.map((s) => ({
    id: s.id,
    name: s.name,
    detail: s.detail,
    since: `Depuis le ${formatDateFr(s.since)}`,
  }));

  const interactions: Interaction[] = client.interactions.map((i) => ({
    id: i.id,
    channel: CHANNEL_MAP[i.channel] ?? "appel-entrant",
    title: i.title,
    subtitle: i.subtitle,
    date: formatDateFr(i.occurredAt),
    time: formatTimeFr(i.occurredAt),
  }));

  const consumption: ConsumptionSlice[] = client.consumption.map((c) => ({
    id: c.id,
    label: c.label,
    amount: c.amount,
    colorClass: "",
    hex: c.colorHex,
  }));

  const resolvedSource = client.reclamations.filter(
    (r) => r.status === "RESOLUTION" || r.status === "CLOTURE",
  );
  const list = resolvedSource.length ? resolvedSource : client.reclamations;
  const resolved: ResolvedComplaint[] = list.slice(0, 4).map((r) => ({
    id: r.id,
    reference: r.reference,
    subject: r.subject,
    createdAt: `Créé le ${formatDateFr(r.createdAt)} | ${relativeFr(r.createdAt)}`,
    sla: `${r.slaPercent}%`,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_419px]">
      <div className="space-y-6">
        <ClientHeader client={profile} />
        <ProfileWorkspace
          clientId={client.id}
          client={profile}
          services={services}
          interactions={interactions}
          consumption={consumption}
          resolved={resolved}
        />
      </div>

      <aside className="space-y-6">
        <CallPanel initials={profile.initials} clientId={client.id} />
        <ActionsPanelLive />
        <NotesCardLive clientId={client.id} />
      </aside>
    </div>
  );
}
