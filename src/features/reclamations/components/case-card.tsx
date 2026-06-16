import { cn } from "@/lib/utils";
import type { CaseCard } from "../types";

export default function CaseCardItem({
  card,
  cardClass,
}: {
  card: CaseCard;
  cardClass: string;
}) {
  return (
    <article className={cn("rounded-[15px] p-3 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]", cardClass)}>
      <p className="text-[11px] font-bold text-ink">{card.reference}</p>
      <p className="mt-2 text-[11px] leading-tight text-ink">{card.subject}</p>

      <div className="mt-3 flex items-center gap-2">
        <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full bg-brand text-[8px] text-white">
          {card.agent.initials}
        </span>
        <span className="truncate text-[8px] font-bold text-ink-soft">{card.agent.name}</span>
      </div>
    </article>
  );
}
