"use client";

import { useEffect, useState } from "react";
import { getLiveStatus, type LiveStatus as LiveStatusType } from "@/lib/hours";

type LiveStatusProps = {
  compact?: boolean;
  className?: string;
};

export default function LiveStatus({ compact = false, className = "" }: LiveStatusProps) {
  const [status, setStatus] = useState<LiveStatusType | null>(null);

  useEffect(() => {
    const update = () => setStatus(getLiveStatus());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <span className={`inline-flex items-center gap-2 text-sm text-[#b9a98f] ${className}`}>
        <span className="size-2 rounded-full bg-[#c79a4b]" aria-hidden="true" />
        Conferindo o horário da casa…
      </span>
    );
  }

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}
      aria-live="polite"
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
        )}
        <span
          className={`relative inline-flex size-2.5 rounded-full ${
            status.isOpen ? "bg-emerald-300" : "bg-[#c79a4b]"
          }`}
        />
      </span>
      <strong className="font-semibold text-[#f3e9d7]">{status.label}</strong>
      <span className="text-[#b9a98f]">· {status.detail}</span>
      {!compact && <span className="basis-full text-xs text-[#8f806c] sm:basis-auto">({status.todayLabel})</span>}
    </span>
  );
}
