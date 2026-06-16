"use client";

import { cn } from "@/lib/utils";
import { useToastStore } from "@/stores/toast-store";

export default function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex w-[330px] flex-col gap-2">
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => dismiss(t.id)}
          className={cn(
            "pointer-events-auto rounded-[12px] px-4 py-3 text-left text-sm text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all",
            t.variant === "success" && "bg-success",
            t.variant === "error" && "bg-danger",
            t.variant === "info" && "bg-ink",
          )}
        >
          {t.message}
        </button>
      ))}
    </div>
  );
}
