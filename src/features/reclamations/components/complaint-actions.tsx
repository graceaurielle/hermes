import type { ComplaintAction } from "../types";

export default function ComplaintActions({ actions }: { actions: ComplaintAction[] }) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <h2 className="text-sm font-bold text-ink">Actions rapides</h2>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              className="flex flex-col items-center justify-center gap-2 rounded-[15px] bg-white py-4 shadow-[0_0_8px_0_rgba(160,160,160,0.56)] transition-colors hover:bg-brand-soft"
            >
              <Icon className="h-[26px] w-[26px] text-brand" />
              <span className="text-center text-xs leading-[13px] text-brand">{action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
