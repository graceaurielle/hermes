"use client";

import { cn } from "@/lib/utils";
import {
  ConnectIcon,
  DataUsageIcon,
  ResumeIcon,
  ToolboxIcon,
  WarningIcon,
} from "@/components/icons";
import { useProfileTabStore, type ProfileTab } from "@/stores/profile-tab-store";
import InfoClientCard from "./info-client-card";
import ConsumptionCard from "./consumption-card";
import ActiveServicesCard from "./active-services-card";
import InteractionsCard from "./interactions-card";
import MobileMoneyCard from "./mobile-money-card";
import ResolvedComplaintsCard from "./resolved-complaints-card";
import ClientReclamationsPanel from "./client-reclamations-panel";
import type {
  ActiveService,
  ClientProfile,
  ConsumptionSlice,
  IconComponent,
  Interaction,
  ResolvedComplaint,
} from "../types";

function OrangeMoneyMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <rect width="20" height="20" rx="3" fill="currentColor" />
      <path d="M10 5.5 14 14H6l4-8.5Z" fill="#fff" />
    </svg>
  );
}

const TABS: { id: ProfileTab; label: string; icon: IconComponent }[] = [
  { id: "synthese", label: "Synthèse", icon: ResumeIcon },
  { id: "services", label: "Services", icon: ToolboxIcon },
  { id: "orange-money", label: "Orange Money", icon: OrangeMoneyMark },
  { id: "consommation", label: "Consommation", icon: DataUsageIcon },
  { id: "interactions", label: "Intéractions", icon: ConnectIcon },
  { id: "reclamations", label: "Réclamations", icon: WarningIcon },
];

export default function ProfileWorkspace({
  clientId,
  client,
  services,
  interactions,
  consumption,
  resolved,
}: {
  clientId: string;
  client: ClientProfile;
  services: ActiveService[];
  interactions: Interaction[];
  consumption: ConsumptionSlice[];
  resolved: ResolvedComplaint[];
}) {
  const tab = useProfileTabStore((s) => s.tab);
  const setTab = useProfileTabStore((s) => s.setTab);

  return (
    <div className="space-y-6">
      <div className="rounded-[15px] bg-white px-3 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-6 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 border-b-[3px] px-2 py-4 text-sm transition-colors",
                  isActive
                    ? "border-brand text-brand"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                <Icon className={cn("h-[18px] w-[18px]", isActive ? "text-brand" : "text-muted")} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "synthese" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6">
            <InfoClientCard client={client} />
            <ConsumptionCard slices={consumption} />
          </div>
          <div className="space-y-6">
            <ActiveServicesCard services={services} />
            <InteractionsCard interactions={interactions} />
          </div>
          <div className="space-y-6">
            <MobileMoneyCard />
            <ResolvedComplaintsCard complaints={resolved} />
          </div>
        </div>
      ) : null}

      {tab === "services" ? <ActiveServicesCard services={services} /> : null}
      {tab === "orange-money" ? <MobileMoneyCard /> : null}
      {tab === "consommation" ? <ConsumptionCard slices={consumption} /> : null}
      {tab === "interactions" ? <InteractionsCard interactions={interactions} /> : null}
      {tab === "reclamations" ? <ClientReclamationsPanel clientId={clientId} /> : null}
    </div>
  );
}
