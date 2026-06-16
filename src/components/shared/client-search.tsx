"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getJSON } from "@/lib/api";
import { SearchIcon } from "@/components/icons";
import type { ClientSummaryDTO } from "@/types/api";

export default function ClientSearch({
  placeholder = "Rechercher un client (nom, téléphone, email…)",
  onSelect,
}: {
  placeholder?: string;
  /** Si fourni, appelé au lieu de naviguer vers la Vue 360°. */
  onSelect?: (client: ClientSummaryDTO) => void;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const { data, isFetching } = useQuery({
    queryKey: ["clients", q],
    queryFn: () => getJSON<ClientSummaryDTO[]>(`/api/clients?q=${encodeURIComponent(q)}`),
    enabled: open && q.length > 0,
  });

  const handleSelect = (client: ClientSummaryDTO) => {
    setOpen(false);
    setQ("");
    if (onSelect) onSelect(client);
    else router.push(`/vue-360/${client.id}`);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 rounded-[10px] bg-white px-4 py-2.5 shadow-[inset_0_0_3px_0_rgba(0,0,0,0.15)]">
        <SearchIcon className="h-4 w-4 shrink-0 text-muted-soft" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted-soft"
        />
      </div>

      {open && q.length > 0 ? (
        <ul className="absolute z-30 mt-2 max-h-72 w-full overflow-auto rounded-[10px] bg-white p-1 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
          {isFetching ? (
            <li className="px-3 py-2 text-sm text-muted-soft">Recherche…</li>
          ) : null}
          {!isFetching && data && data.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted-soft">Aucun client trouvé</li>
          ) : null}
          {data?.map((client) => (
            <li key={client.id}>
              <button
                type="button"
                onClick={() => handleSelect(client)}
                className="flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors hover:bg-brand-soft"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">
                  {client.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-ink">{client.name}</span>
                  <span className="block truncate text-xs text-muted-soft">
                    {client.phone} · {client.clientCode}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
