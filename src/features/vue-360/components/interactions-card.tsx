import { cn } from "@/lib/utils";
import { ChatFillIcon, PhoneSolidIcon, TownHallIcon } from "@/components/icons";
import type { Interaction, InteractionChannel } from "../types";

const CHANNEL_STYLES: Record<
  InteractionChannel,
  { bg: string; color: string; icon: typeof PhoneSolidIcon }
> = {
  "appel-entrant": { bg: "bg-[#dcebff]", color: "text-[#0a51af]", icon: PhoneSolidIcon },
  "appel-sortant": { bg: "bg-[#dcebff]", color: "text-[#0a51af]", icon: PhoneSolidIcon },
  agence: { bg: "bg-[#ffeac6]", color: "text-brand", icon: TownHallIcon },
  chat: { bg: "bg-[#dcebff]", color: "text-[#0a51af]", icon: ChatFillIcon },
};

function InteractionRow({ interaction }: { interaction: Interaction }) {
  const style = CHANNEL_STYLES[interaction.channel];
  const Icon = style.icon;

  return (
    <article className="flex items-center gap-3">
      <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full", style.bg)}>
        <Icon className={cn("h-5 w-5", style.color)} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold text-ink">{interaction.title}</p>
        <p className="text-[10px] text-muted-soft">{interaction.subtitle}</p>
      </div>
      <div className="shrink-0 text-right text-[11px] leading-tight text-muted-soft">
        <p>{interaction.date}</p>
        <p>{interaction.time}</p>
      </div>
    </article>
  );
}

export default function InteractionsCard({
  interactions,
}: {
  interactions: Interaction[];
}) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">Interactions récentes</h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir tout
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {interactions.map((interaction) => (
          <InteractionRow key={interaction.id} interaction={interaction} />
        ))}
      </div>
    </section>
  );
}
