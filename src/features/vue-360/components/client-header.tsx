import { MailIcon, PhoneOutlineIcon, PlaceIcon } from "@/components/icons";
import type { ClientProfile } from "../types";

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-sm text-ink">{value}</p>
    </div>
  );
}

export default function ClientHeader({ client }: { client: ClientProfile }) {
  return (
    <section className="rounded-[25px] bg-white p-6 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <span className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full bg-brand text-[35px] text-white">
          {client.initials}
        </span>

        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold text-ink-soft">{client.name}</h1>
          <div className="mt-2 space-y-1.5 text-sm text-black">
            <p className="flex items-center gap-2">
              <PhoneOutlineIcon className="h-[18px] w-[18px] text-brand-light" />
              {client.phone}
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-[18px] w-[18px] text-brand-light" />
              {client.email}
            </p>
            <p className="flex items-center gap-2">
              <PlaceIcon className="h-[18px] w-[18px] text-brand-light" />
              {client.address}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-[#b2b4b7]/60 pt-4 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <MetaField label="ID Client" value={client.clientId} />
          <MetaField label="Profil" value={client.profile} />
          <MetaField label="Date de souscription" value={client.subscriptionDate} />
        </div>
      </div>
    </section>
  );
}
