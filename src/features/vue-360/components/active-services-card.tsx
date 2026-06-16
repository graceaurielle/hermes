import { ToolboxIcon } from "@/components/icons";
import type { ActiveService } from "../types";

function ServiceRow({ service }: { service: ActiveService }) {
  return (
    <article className="flex items-center gap-3 rounded-[10px] bg-white p-3 shadow-[0_0_5px_0_rgba(160,160,160,0.35)]">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffecec]">
        <ToolboxIcon className="h-5 w-5 text-muted" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-ink">{service.name}</p>
        <p className="text-[10px] text-muted-soft">{service.since}</p>
      </div>
      <span className="shrink-0 text-right text-[8px] text-muted-soft">{service.detail}</span>
    </article>
  );
}

export default function ActiveServicesCard({
  services,
}: {
  services: ActiveService[];
}) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">
          Services actifs ({services.length})
        </h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir tout
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {services.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
