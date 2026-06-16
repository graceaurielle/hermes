"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  ConnectIcon,
  DataUsageIcon,
  ResumeIcon,
  ToolboxIcon,
  WarningIcon,
} from "@/components/icons";
import type { IconComponent } from "../types";

type TabId = "synthese" | "services" | "orange-money" | "consommation" | "interactions" | "reclamations";

const TABS: { id: TabId; label: string; icon: IconComponent }[] = [
  { id: "synthese", label: "Synthèse", icon: ResumeIcon },
  { id: "services", label: "Services", icon: ToolboxIcon },
  { id: "orange-money", label: "Orange Money", icon: OrangeMoneyMark },
  { id: "consommation", label: "Consommation", icon: DataUsageIcon },
  { id: "interactions", label: "Intéractions", icon: ConnectIcon },
  { id: "reclamations", label: "Réclamations", icon: WarningIcon },
];

function OrangeMoneyMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <rect width="20" height="20" rx="3" fill="currentColor" />
      <path d="M10 5.5 14 14H6l4-8.5Z" fill="#fff" />
    </svg>
  );
}

export default function ProfileTabs() {
  const [active, setActive] = useState<TabId>("synthese");

  return (
    <div className="rounded-[15px] bg-white px-3 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-6 overflow-x-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 border-b-[3px] px-2 py-4 text-sm transition-colors",
                isActive
                  ? "border-brand text-brand"
                  : "border-transparent text-muted hover:text-ink",
              )}
            >
              <Icon
                className={cn("h-[18px] w-[18px]", isActive ? "text-brand" : "text-muted")}
              />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
