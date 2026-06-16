import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";

export default function MiniStat({
  label,
  value,
  icon: Icon,
  iconBgClass,
  iconClass,
}: {
  label: string;
  value: string | number;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconBgClass: string;
  iconClass: string;
}) {
  return (
    <article className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <p className="text-sm font-bold text-ink">{label}</p>
      <div className="mt-4 flex items-center gap-3">
        <span
          className={cn(
            "grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full",
            iconBgClass,
          )}
        >
          <Icon className={cn("h-7 w-7", iconClass)} />
        </span>
        <span className="text-[34px] font-bold leading-none text-ink">{value}</span>
      </div>
    </article>
  );
}
