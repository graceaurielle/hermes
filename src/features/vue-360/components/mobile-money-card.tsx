import { ArrowRightIcon } from "@/components/icons";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs text-muted-soft">{label}</span>
      <span className="text-right text-xs text-ink">{value}</span>
    </div>
  );
}

export default function MobileMoneyCard() {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">Transactions Mobile Money</h2>
        <button
          type="button"
          className="text-xs text-brand underline underline-offset-2 hover:opacity-80"
        >
          Voir détails
        </button>
      </div>

      <div className="mt-4 rounded-[10px] bg-[#baffea]/30 p-4">
        <p className="text-xl font-bold text-ink">85 600 FCFA</p>
        <p className="mt-1 text-[10px] text-muted-soft">Solde disponible</p>
      </div>

      <dl className="mt-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-soft">Statut</span>
          <span className="rounded-[5px] bg-[#a7dccc] px-2 py-0.5 text-xs text-[#036f4f]">
            Actif
          </span>
        </div>
        <Row label="Dernière transaction" value="Recharge - 10 000 FCFA" />
        <Row label="Date" value="08.05.2026 à 10:45" />
      </dl>

      <button
        type="button"
        className="mt-5 flex w-full items-center justify-between text-xs text-ink hover:text-brand"
      >
        Voir toutes les transactions
        <ArrowRightIcon className="h-4 w-4" />
      </button>
    </section>
  );
}
