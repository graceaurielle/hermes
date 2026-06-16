import { ClockIcon } from "@/components/icons";
import type { ConsumptionSlice } from "../types";

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function Donut({ slices, total }: { slices: ConsumptionSlice[]; total: number }) {
  // Longueur de chaque arc et décalage cumulé (sans mutation pendant le rendu).
  const arcs = slices.reduce<{ slice: ConsumptionSlice; length: number; offset: number }[]>(
    (acc, slice) => {
      const length = (slice.amount / total) * CIRCUMFERENCE;
      const offset = acc.reduce((sum, arc) => sum + arc.length, 0);
      return [...acc, { slice, length, offset }];
    },
    [],
  );

  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
      {arcs.map(({ slice, length, offset }) => (
        <circle
          key={slice.id}
          cx={50}
          cy={50}
          r={RADIUS}
          fill="none"
          stroke={slice.hex}
          strokeWidth={18}
          strokeDasharray={`${length} ${CIRCUMFERENCE - length}`}
          strokeDashoffset={-offset}
        />
      ))}
    </svg>
  );
}

export default function ConsumptionCard({
  slices,
}: {
  slices: ConsumptionSlice[];
}) {
  const total = slices.reduce((sum, slice) => sum + slice.amount, 0);
  const formattedTotal = `${total.toLocaleString("fr-FR").replace(/ |,/g, " ")} FCFA`;

  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">Consommation du mois</h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir détails
        </button>
      </div>
      <p className="mt-1 text-xs text-muted-soft">Mobile - En F CFA</p>
      <p className="mt-3 text-xl font-bold text-ink">{formattedTotal}</p>

      <div className="mt-4 flex items-center gap-6">
        <Donut slices={slices} total={total} />
        <ul className="space-y-3">
          {slices.map((slice) => (
            <li key={slice.id} className="flex items-center gap-2 text-xs text-muted-soft">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: slice.hex }}
              />
              {slice.label} {slice.amount.toLocaleString("fr-FR").replace(/ |,/g, " ")} FCFA
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-[5px] bg-[#dcebff] px-3 py-2 text-xs text-[#0a51af]">
        <ClockIcon className="h-4 w-4" />
        Période : 01.04.2026 au 01.05.2026
      </div>
    </section>
  );
}
