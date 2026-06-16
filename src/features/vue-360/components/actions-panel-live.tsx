"use client";

import { toast } from "@/stores/toast-store";
import { useProfileTabStore } from "@/stores/profile-tab-store";
import { QUICK_ACTIONS } from "../data";

export default function ActionsPanelLive() {
  const setTab = useProfileTabStore((s) => s.setTab);

  return (
    <section className="rounded-[25px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <h2 className="text-sm font-bold text-ink">Actions</h2>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          const handle = () => {
            if (action.id === "complaint") {
              setTab("reclamations");
              toast.info("Onglet Réclamations ouvert");
              return;
            }
            toast.info(`${action.label} — action simulée`);
          };
          return (
            <button
              key={action.id}
              type="button"
              onClick={handle}
              className="flex flex-col items-center justify-center gap-2 rounded-[15px] bg-white py-4 shadow-[0_0_8px_0_rgba(160,160,160,0.56)] transition-colors hover:bg-brand-soft"
            >
              <Icon className="h-[30px] w-[30px] text-brand" />
              <span className="text-center text-sm text-brand">{action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
