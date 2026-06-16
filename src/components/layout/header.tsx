import { BellIcon, ChatBubbleIcon } from "@/components/icons";
import ClientSearch from "@/components/shared/client-search";
import LiveClock from "@/components/shared/live-clock";
import { ROLE_LABELS, type Role } from "@/lib/roles";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Header({
  userName,
  role,
}: {
  userName: string;
  role: Role;
}) {
  return (
    <header className="flex h-[84px] shrink-0 items-center gap-6 bg-white px-9 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <LiveClock />

      <div className="flex-1">
        <ClientSearch placeholder="Rechercher un client (nom, téléphone, email…)" />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="grid h-[35px] w-[35px] place-items-center rounded-full bg-[#f5f5f5] text-ink transition-colors hover:bg-[#ececec]"
        >
          <BellIcon className="h-[21px] w-[21px]" />
        </button>
        <button
          type="button"
          aria-label="Messages"
          className="grid h-[35px] w-[35px] place-items-center rounded-full bg-black text-white transition-colors hover:bg-black/80"
        >
          <ChatBubbleIcon className="h-[21px] w-[21px]" />
        </button>

        <div className="ml-1 flex items-center gap-2.5">
          <span className="grid h-[45px] w-[45px] place-items-center rounded-full bg-brand text-sm font-bold text-white">
            {initialsOf(userName)}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-ink">{userName}</p>
            <p className="text-sm text-ink">{ROLE_LABELS[role]}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
