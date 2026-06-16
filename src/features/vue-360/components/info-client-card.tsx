import type { ClientProfile } from "../types";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-xs text-muted-soft">{label}</dt>
      <dd className="text-right text-xs text-ink">{value}</dd>
    </div>
  );
}

export default function InfoClientCard({ client }: { client: ClientProfile }) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-ink">Informations Client</h2>
        <button
          type="button"
          className="rounded-[5px] px-3 py-1 text-xs text-brand shadow-[0_0_2px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-brand-soft"
        >
          Modifier
        </button>
      </div>

      <dl className="mt-5 space-y-4">
        <Row label="Type" value={client.type} />
        <Row label="Situation" value={client.situation} />
        <Row label="Adresse" value={client.address} />
        <Row label="Email" value={client.email} />
        <Row label="Pièce d'identité" value={client.idDocument} />
      </dl>

      <button
        type="button"
        className="mt-4 text-xs text-brand hover:opacity-80"
      >
        Voir plus
      </button>
    </section>
  );
}
