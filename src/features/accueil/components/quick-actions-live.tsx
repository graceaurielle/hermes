"use client";

import { useRouter } from "next/navigation";
import { toast } from "@/stores/toast-store";
import { QUICK_ACTIONS } from "../data";

export default function QuickActionsLive() {
  const router = useRouter();

  const handle = (id: string, label: string) => {
    if (id === "complaint") {
      router.push("/reclamations");
      return;
    }
    if (id === "special-number") {
      router.push("/fil-attente");
      return;
    }
    toast.info(`${label} — action enregistrée`);
  };

  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <h2 className="text-sm font-bold text-ink">Actions rapides</h2>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => handle(action.id, action.label)}
              className="flex flex-col items-center justify-center gap-2 rounded-[12px] bg-white py-4 shadow-[0_0_8px_0_rgba(160,160,160,0.4)] transition-colors hover:bg-brand-soft"
            >
              <Icon className="h-7 w-7 text-brand" />
              <span className="text-[13px] text-brand">{action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
