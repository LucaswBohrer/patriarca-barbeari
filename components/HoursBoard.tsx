"use client";

import { useEffect, useState } from "react";
import { formatMinutes, getSaoPauloNow, weeklyHours } from "@/lib/hours";
import LiveStatus from "./LiveStatus";

const rows = [
  { label: "Segunda a sexta", weekdays: [1, 2, 3, 4, 5], hours: weeklyHours[1] },
  { label: "Sábado", weekdays: [6], hours: weeklyHours[6] },
  { label: "Domingo", weekdays: [0], hours: weeklyHours[0] },
];

export default function HoursBoard() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setToday(getSaoPauloNow().weekday);
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="border border-[#c79a4b]/25 bg-[#100d0a]/65 p-6 backdrop-blur sm:p-8">
      <LiveStatus />
      <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
        {rows.map((row) => {
          const isToday = today !== null && row.weekdays.includes(today);
          return (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-5 py-5 transition-colors ${
                isToday ? "text-[#f3e9d7]" : "text-[#9d8d73]"
              }`}
            >
              <span className="flex items-center gap-3 font-semibold">
                {row.label}
                {isToday && (
                  <span className="bg-[#c79a4b] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#100d0a]">
                    Hoje
                  </span>
                )}
              </span>
              <span className="font-display text-xl font-bold sm:text-2xl">
                {row.hours
                  ? `${formatMinutes(row.hours.open)} — ${formatMinutes(row.hours.close)}`
                  : "Fechado"}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-[#8f806c]">
        Status calculado em tempo real no fuso de São Paulo. Em feriados ou datas especiais, confirme pelo WhatsApp.
      </p>
    </div>
  );
}
