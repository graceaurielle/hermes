"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";
import { canAccess, ROLE_LABELS, type Role } from "@/lib/roles";
import { toast } from "@/stores/toast-store";
import {
  BoardIcon,
  ChatIcon,
  ComplaintIcon,
  ConnectIcon,
  HistoryIcon,
  HomeIcon,
  QueueIcon,
  ServicesIcon,
  SettingsIcon,
  UserFocusIcon,
} from "@/components/icons";

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const MAIN_NAV: NavItem[] = [
  { label: "Acceuil", href: "/", icon: HomeIcon },
  { label: "Fil d'attente", href: "/fil-attente", icon: QueueIcon },
  { label: "Intéractions", href: "/interactions", icon: ConnectIcon },
  { label: "Vue 360° Client", href: "/vue-360", icon: UserFocusIcon },
  { label: "Réclamations", href: "/reclamations", icon: ComplaintIcon },
  { label: "Services", href: "/services", icon: ServicesIcon },
  { label: "Tableau de bord", href: "/tableau-de-bord", icon: BoardIcon },
  { label: "Chat", href: "/chat", icon: ChatIcon },
];

const FOOTER_NAV: NavItem[] = [
  { label: "Historique", href: "/historique", icon: HistoryIcon },
  { label: "Paramètres", href: "/parametres", icon: SettingsIcon },
];

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-[10px] px-5 py-2.5 text-sm transition-colors",
        active
          ? "bg-brand/20 font-medium text-brand"
          : "text-white/90 hover:bg-white/5",
      )}
    >
      <Icon className="h-6 w-6 shrink-0" />
      <span>{item.label}</span>
    </Link>
  );
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Sidebar({
  role,
  userName,
}: {
  role: Role;
  userName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const mainNav = MAIN_NAV.filter((item) => canAccess(role, item.href));
  const footerNav = FOOTER_NAV.filter((item) => canAccess(role, item.href));

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.info("Déconnecté");
    router.push("/login");
    router.refresh();
  };

  return (
    <aside className="flex w-[230px] shrink-0 flex-col bg-linear-to-b from-ink to-ink-soft text-white">
      <div className="flex items-center gap-2 px-5 py-7">
        <span className="grid h-8 w-8 place-items-center rounded-[6px] bg-brand text-[9px] font-bold lowercase text-white">
          orange
        </span>
        <span className="font-brand text-lg font-bold uppercase text-brand">
          Hermès
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3.5">
        {mainNav.map((item) => (
          <NavLink key={item.href} item={item} active={isActive(item.href)} />
        ))}
      </nav>

      <div className="mx-9 border-t border-white/10" />

      <nav className="flex flex-col gap-1 px-3.5 py-4">
        {footerNav.map((item) => (
          <NavLink key={item.href} item={item} active={isActive(item.href)} />
        ))}
      </nav>

      <div className="mx-3.5 mb-4 rounded-[12px] bg-white/5 p-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold">
            {initialsOf(userName)}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold">{userName}</p>
            <p className="truncate text-[11px] text-white/60">{ROLE_LABELS[role]}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="mt-3 w-full rounded-[8px] bg-white/10 py-2 text-xs text-white transition-colors hover:bg-white/15"
        >
          Se déconnecter
        </button>
      </div>
    </aside>
  );
}
