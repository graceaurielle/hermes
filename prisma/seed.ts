import {
  PrismaClient,
  ChatAuthor,
  ClientStatus,
  InteractionChannel,
  QueueChannel,
  QueueStatus,
  ReclamationStatus,
  Role,
  type Prisma,
} from "@prisma/client";
import { hashPassword } from "../src/lib/crypto";

const prisma = new PrismaClient();

const USERS: { email: string; name: string; role: Role; password: string }[] = [
  { email: "dorine@hermes.ci", name: "Dorine Gambela", role: Role.ADMIN, password: "admin123" },
  { email: "conseiller@hermes.ci", name: "Kadi Koné", role: Role.CONSEILLER, password: "conseiller123" },
  { email: "superviseur@hermes.ci", name: "Marc Aka", role: Role.SUPERVISEUR, password: "superviseur123" },
  { email: "technicien@hermes.ci", name: "David Grasso", role: Role.TECHNICIEN, password: "technicien123" },
];

const day = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * day);

/** Données client riches partagées (services, conso, interactions, note). */
function nested(opts?: {
  internet?: number;
  appels?: number;
  autres?: number;
}): Pick<Prisma.ClientCreateInput, "services" | "consumption" | "interactions" | "notes"> {
  return {
    services: {
      create: [
        { name: "Box Internet", detail: "Illimité 200M-Fibre Box", since: ago(40) },
        { name: "Max it TV", detail: "Abonnement mensuel", since: ago(40) },
        { name: "PONT HKB", detail: "Abonnement mensuel", since: ago(120) },
      ],
    },
    consumption: {
      create: [
        { label: "Internet", amount: opts?.internet ?? 10050, colorHex: "#08b13d" },
        { label: "Appels", amount: opts?.appels ?? 10000, colorHex: "#ff005e" },
        { label: "Autres", amount: opts?.autres ?? 3300, colorHex: "#0a51af" },
      ],
    },
    interactions: {
      create: [
        { channel: InteractionChannel.APPEL_ENTRANT, title: "Appel entrant", subtitle: "Demande d'informations", occurredAt: ago(5) },
        { channel: InteractionChannel.AGENCE, title: "Visite en Agence", subtitle: "Réclamation", occurredAt: ago(8) },
        { channel: InteractionChannel.CHAT, title: "Chat", subtitle: "Demande d'informations", occurredAt: ago(12) },
        { channel: InteractionChannel.APPEL_SORTANT, title: "Appel sortant", subtitle: "Demande de remboursement", occurredAt: ago(20) },
      ],
    },
    notes: {
      create: [
        {
          content:
            "Client satisfait par la prise en charge. Intervention terrain potentiellement nécessaire.",
          author: "Kadi Koné | 20.05.2026",
        },
      ],
    },
  };
}

type ClientSeed = {
  code: string;
  firstName: string;
  lastName: string;
  initials: string;
  phone: string;
  email: string;
  address: string;
  idDocument: string;
  subscribedAt: Date;
  mobileMoneyBalance: number;
};

const CLIENTS: ClientSeed[] = [
  { code: "CL-RT09758345", firstName: "Hélèna Ursula", lastName: "Kodia", initials: "HK", phone: "07 07 88 99 65 33", email: "helenasulakodia@gmail.com", address: "Abidjan, Cocody-Riviera 4", idDocument: "CNI - CI1255667GB67", subscribedAt: new Date("2010-06-20"), mobileMoneyBalance: 85600 },
  { code: "CL-RT09758346", firstName: "Kylian", lastName: "Amangrah", initials: "KA", phone: "07 09 11 22 33 44", email: "kylian.amangrah@gmail.com", address: "Abidjan, Yopougon Selmer", idDocument: "CNI - CI8841223KA09", subscribedAt: new Date("2018-02-11"), mobileMoneyBalance: 12400 },
  { code: "CL-RT09758347", firstName: "Fatim", lastName: "Fofana", initials: "FF", phone: "05 45 78 90 12 34", email: "fatim.fofana@gmail.com", address: "Bouaké, Quartier Commerce", idDocument: "CNI - CI7712009FF21", subscribedAt: new Date("2016-09-03"), mobileMoneyBalance: 240300 },
  { code: "CL-RT09758348", firstName: "Olivia", lastName: "Samuel", initials: "OS", phone: "01 23 45 67 89 01", email: "olivia.samuel@gmail.com", address: "Abidjan, Marcory Zone 4", idDocument: "CNI - CI3320981OS77", subscribedAt: new Date("2020-11-25"), mobileMoneyBalance: 5600 },
  { code: "CL-RT09758349", firstName: "Tania", lastName: "Yao", initials: "TY", phone: "07 88 12 90 45 67", email: "tania.yao@gmail.com", address: "Abidjan, Plateau", idDocument: "CNI - CI5567234TY12", subscribedAt: new Date("2015-04-18"), mobileMoneyBalance: 78900 },
  { code: "CL-RT09758350", firstName: "Grace", lastName: "Pooda", initials: "GP", phone: "05 67 34 21 09 88", email: "grace.pooda@gmail.com", address: "Yamoussoukro, Habitat", idDocument: "CNI - CI9908712GP34", subscribedAt: new Date("2019-07-30"), mobileMoneyBalance: 33450 },
  { code: "CL-RT09758351", firstName: "Erinn", lastName: "Kanga", initials: "EK", phone: "01 90 88 77 66 55", email: "erinn.kanga@gmail.com", address: "Abidjan, Abobo", idDocument: "CNI - CI2231908EK56", subscribedAt: new Date("2017-12-09"), mobileMoneyBalance: 9200 },
  { code: "CL-RT09758352", firstName: "Ruan", lastName: "Irié", initials: "RI", phone: "07 12 65 43 21 09", email: "ruan.irie@gmail.com", address: "San-Pédro, Bardot", idDocument: "CNI - CI4456123RI88", subscribedAt: new Date("2021-03-14"), mobileMoneyBalance: 154000 },
  { code: "CL-RT09758353", firstName: "Urielle", lastName: "Légré", initials: "UL", phone: "05 33 22 11 00 99", email: "urielle.legre@gmail.com", address: "Abidjan, Treichville", idDocument: "CNI - CI6678450UL23", subscribedAt: new Date("2014-08-22"), mobileMoneyBalance: 46700 },
  { code: "CL-RT09758354", firstName: "Waissa", lastName: "Touré", initials: "WT", phone: "01 45 89 23 67 10", email: "waissa.toure@gmail.com", address: "Korhogo, Centre", idDocument: "CNI - CI1129087WT45", subscribedAt: new Date("2013-01-05"), mobileMoneyBalance: 201500 },
  { code: "CL-RT09758355", firstName: "Idrissa", lastName: "Koné", initials: "IK", phone: "07 65 43 21 98 76", email: "idrissa.kone@gmail.com", address: "Abidjan, Adjamé", idDocument: "CNI - CI8800231IK67", subscribedAt: new Date("2022-06-19"), mobileMoneyBalance: 18300 },
  { code: "CL-RT09758356", firstName: "Arnaud", lastName: "Godo", initials: "AG", phone: "05 09 88 76 54 32", email: "arnaud.godo@gmail.com", address: "Abidjan, Cocody Angré", idDocument: "CNI - CI3345987AG12", subscribedAt: new Date("2019-10-02"), mobileMoneyBalance: 67800 },
];

const QUEUE: { code: string; position: number; channel: QueueChannel; reason: string; waitTime: string }[] = [
  { code: "CL-RT09758356", position: 1, channel: QueueChannel.APPEL, reason: "Problème de connection internet", waitTime: "02:15" },
  { code: "CL-RT09758349", position: 2, channel: QueueChannel.APPEL, reason: "Demande de remboursement", waitTime: "03:40" },
  { code: "CL-RT09758355", position: 3, channel: QueueChannel.CHAT, reason: "Problème de connection internet", waitTime: "01:05" },
  { code: "CL-RT09758347", position: 4, channel: QueueChannel.APPEL, reason: "Facture incorrecte", waitTime: "04:22" },
  { code: "CL-RT09758348", position: 5, channel: QueueChannel.CHAT, reason: "Activation de service", waitTime: "00:55" },
  { code: "CL-RT09758352", position: 6, channel: QueueChannel.APPEL, reason: "Problème de connection internet", waitTime: "05:10" },
  { code: "CL-RT09758350", position: 7, channel: QueueChannel.APPEL, reason: "Demande d'informations", waitTime: "02:48" },
];

/** Clients de la file ayant déjà contacté plusieurs fois aujourd'hui (alerte "rappel"). */
const REPEAT_TODAY: { code: string; reason: string; minutesAgo: number[] }[] = [
  { code: "CL-RT09758356", reason: "Problème de connection internet", minutesAgo: [240, 95, 18] },
  { code: "CL-RT09758349", reason: "Demande de remboursement", minutesAgo: [180, 40] },
];

type ReclamationSeed = {
  code: string;
  subject: string;
  status: ReclamationStatus;
  channel: string;
  description?: string;
  createdDaysAgo: number;
};

const SLA_BY_STATUS: Record<ReclamationStatus, number> = {
  NOUVEAU: 100,
  EN_ANALYSE: 80,
  INTERVENTION: 66,
  RESOLUTION: 30,
  CLOTURE: 0,
};

const FULL_DESCRIPTION =
  "Le client signale une instabilité de la connexion Internet Fibre depuis le 08/05/2024 aux environs de 19h. Un redémarrage du modem ainsi qu'une vérification des branchements ont été effectués sans amélioration. Le client précise que le débit est très faible et que certaines pages ne se chargent plus correctement.";

const RECLAMATIONS: ReclamationSeed[] = [
  { code: "CL-RT09758346", subject: "Problème de connection internet", status: ReclamationStatus.NOUVEAU, channel: "Appel", createdDaysAgo: 1 },
  { code: "CL-RT09758347", subject: "Facture incorrecte", status: ReclamationStatus.NOUVEAU, channel: "Chat", createdDaysAgo: 1 },
  { code: "CL-RT09758348", subject: "Problème de connection internet", status: ReclamationStatus.NOUVEAU, channel: "Appel", createdDaysAgo: 2 },
  { code: "CL-RT09758355", subject: "Activation de service échouée", status: ReclamationStatus.NOUVEAU, channel: "Chat", createdDaysAgo: 0 },
  { code: "CL-RT09758349", subject: "Demande de remboursement", status: ReclamationStatus.EN_ANALYSE, channel: "Appel", createdDaysAgo: 3 },
  { code: "CL-RT09758350", subject: "Problème de connection internet", status: ReclamationStatus.EN_ANALYSE, channel: "Agence", createdDaysAgo: 4 },
  { code: "CL-RT09758351", subject: "Problème de connection internet", status: ReclamationStatus.INTERVENTION, channel: "Appel", description: FULL_DESCRIPTION, createdDaysAgo: 2 },
  { code: "CL-RT09758352", subject: "Problème de connection internet", status: ReclamationStatus.INTERVENTION, channel: "Appel", description: FULL_DESCRIPTION, createdDaysAgo: 2 },
  { code: "CL-RT09758345", subject: "Problème de connection internet", status: ReclamationStatus.INTERVENTION, channel: "Appel", description: FULL_DESCRIPTION, createdDaysAgo: 2 },
  { code: "CL-RT09758353", subject: "Problème de connection internet", status: ReclamationStatus.RESOLUTION, channel: "Chat", createdDaysAgo: 6 },
  { code: "CL-RT09758354", subject: "Demande de remboursement", status: ReclamationStatus.CLOTURE, channel: "Agence", createdDaysAgo: 9 },
  { code: "CL-RT09758345", subject: "Demande de remboursement", status: ReclamationStatus.RESOLUTION, channel: "Appel", createdDaysAgo: 5 },
  { code: "CL-RT09758345", subject: "Problème de connection internet", status: ReclamationStatus.CLOTURE, channel: "Chat", createdDaysAgo: 14 },
];

const CHAT: { code: string; author: ChatAuthor; body: string; minutesAgo: number }[] = [
  { code: "CL-RT09758345", author: ChatAuthor.CLIENT, body: "Bonjour, ma connexion internet est instable depuis hier soir.", minutesAgo: 32 },
  { code: "CL-RT09758345", author: ChatAuthor.AGENT, body: "Bonjour Hélèna, je vérifie votre ligne tout de suite.", minutesAgo: 30 },
  { code: "CL-RT09758345", author: ChatAuthor.CLIENT, body: "Merci, c'est urgent pour le télétravail.", minutesAgo: 28 },
  { code: "CL-RT09758355", author: ChatAuthor.CLIENT, body: "L'activation de mon forfait a échoué.", minutesAgo: 15 },
  { code: "CL-RT09758355", author: ChatAuthor.AGENT, body: "Je relance l'activation, comptez 5 minutes.", minutesAgo: 12 },
  { code: "CL-RT09758348", author: ChatAuthor.CLIENT, body: "Comment activer l'option Max it TV ?", minutesAgo: 90 },
  { code: "CL-RT09758348", author: ChatAuthor.AGENT, body: "Depuis l'app Max it, rubrique Services. Je vous envoie le lien.", minutesAgo: 88 },
];

async function main() {
  console.log("🧹 Nettoyage…");
  await prisma.user.deleteMany();
  await prisma.appSetting.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.reclamationEvent.deleteMany();
  await prisma.reclamation.deleteMany();
  await prisma.queueEntry.deleteMany();
  await prisma.note.deleteMany();
  await prisma.consumptionSlice.deleteMany();
  await prisma.interaction.deleteMany();
  await prisma.service.deleteMany();
  await prisma.client.deleteMany();

  console.log("👥 Création des clients…");
  const idByCode = new Map<string, string>();
  for (const c of CLIENTS) {
    const created = await prisma.client.create({
      data: {
        clientCode: c.code,
        firstName: c.firstName,
        lastName: c.lastName,
        initials: c.initials,
        phone: c.phone,
        email: c.email,
        address: c.address,
        idDocument: c.idDocument,
        subscribedAt: c.subscribedAt,
        mobileMoneyBalance: c.mobileMoneyBalance,
        status: ClientStatus.ACTIF,
        ...nested(),
      },
    });
    idByCode.set(c.code, created.id);
  }

  console.log("📞 File d'attente…");
  for (const q of QUEUE) {
    const clientId = idByCode.get(q.code);
    if (!clientId) continue;
    await prisma.queueEntry.create({
      data: {
        clientId,
        position: q.position,
        channel: q.channel,
        reason: q.reason,
        waitTime: q.waitTime,
        status: QueueStatus.WAITING,
      },
    });
  }

  console.log("🔁 Contacts récurrents du jour…");
  const minute = 60 * 1000;
  for (const r of REPEAT_TODAY) {
    const clientId = idByCode.get(r.code);
    if (!clientId) continue;
    for (const m of r.minutesAgo) {
      await prisma.interaction.create({
        data: {
          clientId,
          channel: InteractionChannel.APPEL_ENTRANT,
          title: "Appel entrant",
          subtitle: r.reason,
          occurredAt: new Date(Date.now() - m * minute),
        },
      });
    }
  }

  console.log("📋 Réclamations…");
  let ref = 22;
  for (const r of RECLAMATIONS) {
    const clientId = idByCode.get(r.code);
    if (!clientId) continue;
    const reference = `RCLM-6789-${String(ref++).padStart(5, "0")}`;
    await prisma.reclamation.create({
      data: {
        reference,
        clientId,
        subject: r.subject,
        description: r.description ?? null,
        status: r.status,
        channel: r.channel,
        slaPercent: SLA_BY_STATUS[r.status],
        slaRemaining: r.status === ReclamationStatus.CLOTURE ? null : "06:45:12 restantes",
        assigneeName: "Dorine Gambela",
        assigneeRole: "Technicien Cables",
        createdAt: ago(r.createdDaysAgo),
        events: {
          create: {
            toStatus: r.status,
            label: "Réclamation créée",
            createdAt: ago(r.createdDaysAgo),
          },
        },
      },
    });
  }

  console.log("💬 Messages de chat…");
  for (const m of CHAT) {
    const clientId = idByCode.get(m.code);
    if (!clientId) continue;
    await prisma.chatMessage.create({
      data: {
        clientId,
        author: m.author,
        body: m.body,
        createdAt: new Date(Date.now() - m.minutesAgo * 60 * 1000),
      },
    });
  }

  console.log("⚙️  Paramètres…");
  await prisma.appSetting.create({ data: { id: "app" } });

  console.log("🔐 Utilisateurs…");
  for (const u of USERS) {
    await prisma.user.create({
      data: {
        email: u.email,
        name: u.name,
        role: u.role,
        passwordHash: hashPassword(u.password),
      },
    });
  }

  console.log("✅ Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
