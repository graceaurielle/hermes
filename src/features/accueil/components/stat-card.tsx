import { cn } from "@/lib/utils";
import type { StatCardData } from "../types";

export default function StatCard({ stat }: { stat: StatCardData }) {
  const Icon = stat.icon;

  return (
    <article className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <p className="text-sm font-bold text-ink">{stat.label}</p>

      <div className="mt-4 flex items-center gap-3">
        <span
          className={cn(
            "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full",
            stat.iconBgClass,
          )}
        >
          <Icon className={cn("h-7 w-7", stat.iconClass)} />
        </span>
        <p className="flex items-baseline gap-1.5">
          <span className="text-[40px] font-bold leading-none text-ink">
            {stat.value}
          </span>
          {stat.unit ? (
            <span className="text-sm text-ink">{stat.unit}</span>
          ) : null}
        </p>
      </div>

      <p className="mt-3 text-[15px]">
        <span className={cn("font-normal", stat.deltaClass)}>{stat.delta}</span>{" "}
        <span className={stat.deltaClass}>{stat.deltaNote}</span>
      </p>
    </article>
  );
}
