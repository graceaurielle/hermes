"use client";

import { useEffect, useState } from "react";

const DATE_FMT = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const TIME_FMT = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
});

function format(date: Date): string {
  const day = DATE_FMT.format(date);
  const capitalized = day.charAt(0).toUpperCase() + day.slice(1);
  return `${capitalized}, ${TIME_FMT.format(date)}`;
}

export default function LiveClock() {
  // null au premier rendu → évite tout décalage d'hydratation.
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setLabel(format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid h-[42px] w-[178px] place-items-center rounded-[5px] text-[13px] text-muted shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      {label ?? "—"}
    </div>
  );
}
