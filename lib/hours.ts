/**
 * Autoria: Lucas Bohrer (2026) — esboço conceito de prospecção.
 * Uso comercial somente mediante contrato com o autor.
 */
export const TIME_ZONE = "America/Sao_Paulo";

export type DayHours = {
  open: number;
  close: number;
} | null;

// Sunday = 0 ... Saturday = 6. Values are minutes after midnight.
export const weeklyHours: DayHours[] = [
  null,
  { open: 8 * 60 + 30, close: 20 * 60 },
  { open: 8 * 60 + 30, close: 20 * 60 },
  { open: 8 * 60 + 30, close: 20 * 60 },
  { open: 8 * 60 + 30, close: 20 * 60 },
  { open: 8 * 60 + 30, close: 20 * 60 },
  { open: 8 * 60 + 30, close: 18 * 60 },
];

export type SaoPauloNow = {
  year: number;
  month: number;
  day: number;
  weekday: number;
  minutes: number;
};

export function getSaoPauloNow(date = new Date()): SaoPauloNow {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(date);

  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "0";
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    year: Number(value("year")),
    month: Number(value("month")),
    day: Number(value("day")),
    weekday: weekdayMap[value("weekday")] ?? 0,
    minutes: Number(value("hour")) * 60 + Number(value("minute")),
  };
}

export function formatMinutes(total: number): string {
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  return minute === 0 ? `${hour}h` : `${hour}h${String(minute).padStart(2, "0")}`;
}

export type LiveStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
  todayLabel: string;
};

export function getLiveStatus(now = getSaoPauloNow()): LiveStatus {
  const today = weeklyHours[now.weekday];
  const todayLabel = today
    ? `Hoje, ${formatMinutes(today.open)} às ${formatMinutes(today.close)}`
    : "Hoje a casa descansa";

  if (today && now.minutes >= today.open && now.minutes < today.close) {
    return {
      isOpen: true,
      label: "Aberto agora",
      detail: `Fecha às ${formatMinutes(today.close)}`,
      todayLabel,
    };
  }

  if (today && now.minutes < today.open) {
    return {
      isOpen: false,
      label: "Ainda não abriu",
      detail: `Abre hoje às ${formatMinutes(today.open)}`,
      todayLabel,
    };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const weekday = (now.weekday + offset) % 7;
    const next = weeklyHours[weekday];
    if (!next) continue;
    const dayName =
      offset === 1
        ? "amanhã"
        : new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(
            new Date(Date.UTC(2026, 0, 4 + weekday, 12)),
          );
    return {
      isOpen: false,
      label: "Fechado agora",
      detail: `Abre ${dayName} às ${formatMinutes(next.open)}`,
      todayLabel,
    };
  }

  return {
    isOpen: false,
    label: "Fechado agora",
    detail: "Consulte os horários da casa",
    todayLabel,
  };
}

export type BookingDay = {
  key: string;
  weekday: number;
  day: number;
  month: number;
  year: number;
  weekdayShort: string;
  weekdayLong: string;
  monthShort: string;
  isToday: boolean;
  hours: DayHours;
};

export function getBookingDays(count = 14, now = getSaoPauloNow()): BookingDay[] {
  return Array.from({ length: count }, (_, offset) => {
    const date = new Date(Date.UTC(now.year, now.month - 1, now.day + offset, 12));
    const weekday = date.getUTCDay();
    const day = date.getUTCDate();
    const month = date.getUTCMonth() + 1;
    const year = date.getUTCFullYear();

    return {
      key: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      weekday,
      day,
      month,
      year,
      weekdayShort: new Intl.DateTimeFormat("pt-BR", {
        weekday: "short",
        timeZone: "UTC",
      })
        .format(date)
        .replace(".", ""),
      weekdayLong: new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        timeZone: "UTC",
      }).format(date),
      monthShort: new Intl.DateTimeFormat("pt-BR", {
        month: "short",
        timeZone: "UTC",
      })
        .format(date)
        .replace(".", ""),
      isToday: offset === 0,
      hours: weeklyHours[weekday],
    };
  });
}

export function getTimeSlots(day: BookingDay, now = getSaoPauloNow()): number[] {
  if (!day.hours) return [];
  const slots: number[] = [];
  // Last preference starts 30 minutes before closing. Availability is always
  // confirmed by the barbershop on WhatsApp; these are not promised openings.
  for (let time = day.hours.open; time <= day.hours.close - 30; time += 30) {
    if (day.isToday && time <= now.minutes + 30) continue;
    slots.push(time);
  }
  return slots;
}
