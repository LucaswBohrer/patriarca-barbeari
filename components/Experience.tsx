"use client";

/**
 * Autoria: Lucas Bohrer (2026) — esboço conceito de prospecção.
 * Uso comercial somente mediante contrato com o autor.
 */

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock3,
  MessageCircle,
  Plus,
  Scissors,
  TicketCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { business, hairStyles, services } from "@/data/site";
import {
  formatMinutes,
  getBookingDays,
  getSaoPauloNow,
  getTimeSlots,
  type BookingDay,
} from "@/lib/hours";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const emptyDays: BookingDay[] = [];
let cachedDays: BookingDay[] | null = null;

function subscribeToDays() {
  return () => {};
}

function getClientDays() {
  if (!cachedDays) {
    cachedDays = getBookingDays(14, getSaoPauloNow());
  }
  return cachedDays;
}

function getServerDays() {
  return emptyDays;
}

function SectionHeading({
  move,
  title,
  copy,
  dark = false,
}: {
  move: string;
  title: string;
  copy: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p
        className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] ${
          dark ? "text-[#8a6425]" : "text-[#c79a4b]"
        }`}
      >
        <span className={`h-px w-10 ${dark ? "bg-[#8a6425]" : "bg-[#c79a4b]"}`} />
        {move}
      </p>
      <h2
        className={`font-display text-[clamp(2.55rem,6vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.025em] ${
          dark ? "text-[#17120e]" : "text-[#f3e9d7]"
        }`}
      >
        {title}
      </h2>
      <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-[#5f5040]" : "text-[#b9a98f]"}`}>
        {copy}
      </p>
    </Reveal>
  );
}

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const [selectedServices, setSelectedServices] = useState<string[]>(["combo"]);
  const [activeStyleId, setActiveStyleId] = useState(hairStyles[1].id);
  const [stylePaused, setStylePaused] = useState(false);
  const days = useSyncExternalStore(subscribeToDays, getClientDays, getServerDays);
  const [selectedDayKey, setSelectedDayKey] = useState<string>("");
  const [preferredTime, setSelectedTime] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [subscriptionInterest, setSubscriptionInterest] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  useEffect(() => {
    if (stylePaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveStyleId((current) => {
        const index = hairStyles.findIndex((style) => style.id === current);
        return hairStyles[(index + 1) % hairStyles.length].id;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, stylePaused]);

  const activeStyle = hairStyles.find((style) => style.id === activeStyleId) ?? hairStyles[0];
  const activeStyleIndex = Math.max(0, hairStyles.findIndex((style) => style.id === activeStyle.id));
  const firstOpenDay = days.find((day) => day.hours && getTimeSlots(day).length > 0);
  const effectiveSelectedDayKey = selectedDayKey || firstOpenDay?.key || "";
  const selectedDay = days.find((day) => day.key === effectiveSelectedDayKey);
  const timeSlots = useMemo(
    () => (selectedDay ? getTimeSlots(selectedDay, getSaoPauloNow()) : []),
    [selectedDay],
  );
  const selectedTime =
    preferredTime !== null && timeSlots.includes(preferredTime) ? preferredTime : null;

  const toggleService = (serviceId: string) => {
    setSelectedServices((current) => {
      if (current.includes(serviceId)) {
        return current.filter((id) => id !== serviceId);
      }
      if (serviceId === "combo") {
        return [...current.filter((id) => id !== "corte" && id !== "barba"), "combo"];
      }
      if (serviceId === "corte" || serviceId === "barba") {
        return [...current.filter((id) => id !== "combo"), serviceId];
      }
      return [...current, serviceId];
    });
  };

  const selectedServiceNames = services
    .filter((service) => selectedServices.includes(service.id))
    .map((service) => service.shortName);

  const isComplete = Boolean(selectedServiceNames.length && selectedDay?.hours && selectedTime !== null);

  const whatsappUrl = useMemo(() => {
    if (!selectedDay || selectedTime === null || !selectedServiceNames.length) return "#agendar";
    const dateLabel = `${selectedDay.weekdayLong}, ${String(selectedDay.day).padStart(2, "0")}/${String(
      selectedDay.month,
    ).padStart(2, "0")}`;
    const lines = [
      "Fala, Patriarca! Quero agendar um horário.",
      "",
      `Serviço: ${selectedServiceNames.join(" + ")}`,
      `Preferência: ${dateLabel} às ${formatMinutes(selectedTime)}`,
    ];
    if (name.trim()) lines.push(`Nome: ${name.trim()}`);
    if (subscriptionInterest) lines.push("Também quero saber como funciona o Programa de Assinaturas.");
    lines.push("", "Podem confirmar se esse horário está disponível?");
    return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, selectedDay, selectedServiceNames, selectedTime, subscriptionInterest]);

  const missing = [
    !selectedServiceNames.length ? "escolher um serviço" : null,
    !selectedDay?.hours ? "escolher um dia de funcionamento" : null,
    selectedTime === null ? "escolher um horário" : null,
  ].filter(Boolean) as string[];

  return (
    <>
      <section id="servicos" className="texture-grain relative overflow-hidden bg-[#f3e9d7] py-24 text-[#17120e] sm:py-32">
        <div className="checker-strip absolute inset-x-0 top-0 h-5 opacity-90" aria-hidden="true" />
        <div
          className="font-display pointer-events-none absolute -right-8 top-16 select-none text-[clamp(6rem,16vw,15rem)] font-bold leading-none text-[#17120e]/[0.045]"
          aria-hidden="true"
        >
          RÉGUA
        </div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              dark
              move="Primeiro movimento"
              title="Escolha o ritual."
              copy="Toque nos serviços que você quer. A seleção já entra no agendamento — sem formulário frio, sem repetir tudo no WhatsApp."
            />
            <Reveal delay={0.12} className="border border-[#17120e]/15 bg-white/25 p-5 lg:max-w-xs">
              <p className="flex items-center gap-2 font-bold">
                <TicketCheck className="size-5 text-[#8a6425]" aria-hidden="true" />
                {selectedServiceNames.length
                  ? `${selectedServiceNames.length} ${selectedServiceNames.length === 1 ? "serviço escolhido" : "serviços escolhidos"}`
                  : "Nenhum serviço escolhido"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5f5040]">
                {selectedServiceNames.length
                  ? selectedServiceNames.join(" + ")
                  : "Comece por um corte, uma barba ou o combo completo."}
              </p>
              <a href="#agendar" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-[#64251b] underline decoration-[#c79a4b] decoration-2 underline-offset-4">
                Ir para o horário <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <div className="mt-14 border-t border-[#17120e]/20">
            {services.map((service, index) => {
              const selected = selectedServices.includes(service.id);
              return (
                <Reveal key={service.id} delay={index * 0.05} y={18}>
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-pressed={selected}
                    className={`group grid w-full gap-4 border-b border-[#17120e]/20 px-3 py-6 text-left transition-colors duration-300 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:px-5 ${
                      selected ? "bg-[#17120e] text-[#f3e9d7]" : "hover:bg-white/35"
                    }`}
                  >
                    <span className={`font-display text-lg font-bold ${selected ? "text-[#e7c987]" : "text-[#8a6425]"}`}>
                      {service.code}
                    </span>
                    <span>
                      <span className="font-display block text-3xl font-bold leading-tight sm:text-4xl">
                        {service.name}
                      </span>
                      <span className={`mt-2 block max-w-2xl leading-relaxed ${selected ? "text-[#cfbfa4]" : "text-[#5f5040]"}`}>
                        {service.description} <span className={selected ? "text-[#e7c987]" : "text-[#64251b]"}>{service.detail}</span>
                      </span>
                    </span>
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-full border transition duration-300 ${
                        selected
                          ? "rotate-0 border-[#c79a4b] bg-[#c79a4b] text-[#100d0a]"
                          : "border-[#17120e]/30 group-hover:rotate-90 group-hover:border-[#8a6425]"
                      }`}
                      aria-hidden="true"
                    >
                      {selected ? <Check className="size-5" /> : <Plus className="size-5" />}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8 flex flex-col gap-4 border border-[#64251b]/25 bg-[#64251b] p-6 text-[#f3e9d7] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-bold">Programa de Assinaturas</p>
              <p className="mt-1 max-w-2xl text-[#e4cdbd]">
                Para quem mantém a régua em dia. Marque o interesse no agendamento e a casa explica como funciona.
              </p>
            </div>
            <button
              type="button"
              aria-pressed={subscriptionInterest}
              onClick={() => setSubscriptionInterest((value) => !value)}
              className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 px-5 font-bold transition ${
                subscriptionInterest
                  ? "bg-[#f3e9d7] text-[#64251b]"
                  : "border border-[#f3e9d7]/45 hover:bg-white/10"
              }`}
            >
              {subscriptionInterest ? <Check className="size-5" /> : <Plus className="size-5" />}
              {subscriptionInterest ? "Interesse marcado" : "Quero saber mais"}
            </button>
          </Reveal>
        </div>
      </section>

      <section
        id="estilos"
        className="texture-grain relative overflow-hidden bg-[#100d0a] py-24 sm:py-32"
        onPointerEnter={() => setStylePaused(true)}
        onPointerLeave={() => setStylePaused(false)}
        onFocus={() => setStylePaused(true)}
        onBlur={() => setStylePaused(false)}
      >
        <div className="absolute -left-40 top-1/3 size-[34rem] rounded-full bg-[#64251b]/25 blur-3xl" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            move="Segundo movimento"
            title="O tabuleiro dos estilos."
            copy="Passe pelos cortes da casa. Cada estilo muda o contraste, a manutenção e a forma de entrar numa sala."
          />

          <div className="mt-14 grid min-w-0 overflow-hidden border border-[#c79a4b]/25 bg-[#17120e] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div className="order-2 border-t border-[#c79a4b]/20 lg:order-1 lg:border-r lg:border-t-0">
              {hairStyles.map((style, index) => {
                const active = style.id === activeStyle.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => {
                      setActiveStyleId(style.id);
                      setStylePaused(true);
                    }}
                    onPointerEnter={() => setActiveStyleId(style.id)}
                    aria-pressed={active}
                    className={`group flex min-h-[68px] w-full items-center gap-4 border-b border-white/8 px-5 py-4 text-left transition-colors last:border-b-0 sm:px-7 ${
                      active ? "bg-[#261a12] text-[#f3e9d7]" : "text-[#9d8d73] hover:bg-white/[0.035] hover:text-[#f3e9d7]"
                    }`}
                  >
                    <span className={`text-xs font-bold tracking-[0.2em] ${active ? "text-[#e7c987]" : "text-[#6f604c]"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display flex-1 text-2xl font-bold sm:text-3xl">{style.name}</span>
                    <span className={`hidden text-sm sm:block ${active ? "text-[#cfbfa4]" : "text-[#6f604c]"}`}>
                      {style.family}
                    </span>
                    <ArrowRight
                      className={`size-5 transition duration-300 ${active ? "translate-x-0 text-[#c79a4b] opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative order-1 overflow-hidden bg-[radial-gradient(circle_at_82%_12%,rgba(199,154,75,.20),transparent_26rem),linear-gradient(160deg,#261a12,#100d0a_68%)] p-6 sm:p-10 lg:order-2">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgba(243,233,215,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(243,233,215,.045)_1px,transparent_1px)] [background-size:56px_56px]"
                aria-hidden="true"
              />
              <div className="checker-strip absolute inset-x-0 bottom-0 h-8 opacity-70" aria-hidden="true" />
              <div className="absolute right-6 top-6 z-10 text-right text-[10px] font-bold uppercase tracking-[0.3em] text-[#8f806c]">
                Patriarca
                <span className="mt-1 block text-[#c79a4b]">Estilos da casa</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStyle.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
                  className="relative flex min-h-[520px] flex-col"
                >
                  <span
                    className="font-display pointer-events-none absolute -right-3 -top-10 select-none text-[clamp(9rem,20vw,15rem)] font-bold leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(199,154,75,0.30)" }}
                    aria-hidden="true"
                  >
                    {String(activeStyleIndex + 1).padStart(2, "0")}
                  </span>

                  <div className="relative z-10 pt-10 sm:pt-14">
                    <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#c79a4b]">
                      <span className="h-px w-10 bg-[#c79a4b]" aria-hidden="true" />
                      {activeStyle.signal}
                    </p>
                    <h3 className="font-display mt-4 text-[clamp(3.4rem,8vw,6.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-[#f3e9d7]">
                      {activeStyle.name}
                    </h3>
                    <p className="mt-3 text-sm font-bold uppercase tracking-[0.22em] text-[#8f806c]">
                      {activeStyle.family}
                    </p>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#cfbfa4]">
                      {activeStyle.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-10">
                    <div className="flex items-end justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#b9a98f]">
                        Contraste do degradê
                      </p>
                      <p className="font-display text-4xl font-bold leading-none text-[#e7c987]">
                        {activeStyle.fade}
                        <span className="text-xl text-[#c79a4b]">%</span>
                      </p>
                    </div>
                    <div
                      className="mt-3 h-1.5 w-full overflow-hidden bg-[#f3e9d7]/10"
                      role="img"
                      aria-label={`Contraste do degradê: ${activeStyle.fade} por cento`}
                    >
                      <motion.div
                        key={activeStyle.id}
                        className="h-full bg-gradient-to-r from-[#8a6425] via-[#c79a4b] to-[#e7c987]"
                        initial={reduceMotion ? false : { width: 0 }}
                        animate={{ width: `${activeStyle.fade}%` }}
                        transition={{ duration: reduceMotion ? 0 : 0.85, ease }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-[#6f604c]">
                      <span>Discreto</span>
                      <span>Marcado</span>
                    </div>
                  </div>

                  <dl className="relative z-10 mt-9 grid gap-5 border-t border-[#c79a4b]/25 pt-6 sm:grid-cols-3">
                    {[
                      ["Transição", activeStyle.transition],
                      ["Manutenção", activeStyle.maintenance],
                      ["Indicado para", activeStyle.bestFor],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8f806c]">
                          {label}
                        </dt>
                        <dd className="mt-1.5 leading-snug text-[#f3e9d7]">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-5 pb-6 pt-9">
                    <div className="flex items-center gap-1.5" role="group" aria-label="Escolher estilo">
                      {hairStyles.map((style, index) => (
                        <button
                          key={style.id}
                          type="button"
                          aria-label={`Ver ${style.name}`}
                          aria-pressed={index === activeStyleIndex}
                          onClick={() => {
                            setActiveStyleId(style.id);
                            setStylePaused(true);
                          }}
                          className="group grid min-h-11 place-items-center px-0.5"
                        >
                          <span
                            className={`block h-1 transition-all duration-500 ${
                              index === activeStyleIndex
                                ? "w-9 bg-[#c79a4b]"
                                : "w-4 bg-[#f3e9d7]/20 group-hover:bg-[#f3e9d7]/45"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <a
                      href="#agendar"
                      onClick={() => {
                        if (!selectedServices.includes("corte") && !selectedServices.includes("combo")) {
                          toggleService("corte");
                        }
                      }}
                      className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#c79a4b] px-5 font-bold text-[#100d0a] transition hover:bg-[#e7c987]"
                    >
                      <Scissors className="size-4" aria-hidden="true" />
                      Quero esse estilo
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section id="agendar" className="texture-grain relative overflow-hidden bg-[#261a12] py-24 sm:py-32">
        <div
          className="font-display pointer-events-none absolute -left-6 top-10 select-none text-[clamp(6rem,17vw,16rem)] font-bold leading-none text-[#f3e9d7]/[0.035]"
          aria-hidden="true"
        >
          XEQUE
        </div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            move="Movimento final"
            title="Monte seu horário."
            copy="Escolha o dia e a preferência de horário. O site prepara a mensagem; a confirmação final acontece com a casa no WhatsApp."
          />

          <div className="mt-14 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-start">
            <Reveal className="min-w-0 overflow-hidden border border-[#c79a4b]/25 bg-[#100d0a]/72 p-5 shadow-[0_30px_90px_rgba(0,0,0,.35)] backdrop-blur sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#f3e9d7]">
                  <CalendarDays className="size-5 text-[#c79a4b]" aria-hidden="true" />
                  1. Dia
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-[#8f806c]">Próximos 14 dias</span>
              </div>

              {days.length ? (
                <div className="no-scrollbar -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2" role="listbox" aria-label="Escolha o dia">
                  {days.map((day) => {
                    const closed = !day.hours;
                    const noSlots = !closed && getTimeSlots(day, getSaoPauloNow()).length === 0;
                    const disabled = closed || noSlots;
                    const selected = day.key === effectiveSelectedDayKey;
                    return (
                      <button
                        key={day.key}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setSelectedDayKey(day.key);
                          setSelectedTime(null);
                        }}
                        aria-selected={selected}
                        role="option"
                        className={`min-h-[92px] w-[76px] shrink-0 border px-2 py-3 text-center transition duration-300 ${
                          selected
                            ? "-translate-y-1 border-[#c79a4b] bg-[#c79a4b] text-[#100d0a] shadow-[0_14px_30px_rgba(199,154,75,.22)]"
                            : disabled
                              ? "cursor-not-allowed border-white/8 bg-white/[0.025] text-[#665943]"
                              : "border-white/12 bg-white/[0.035] text-[#f3e9d7] hover:-translate-y-0.5 hover:border-[#c79a4b]/70"
                        }`}
                      >
                        <span className="block text-[11px] font-bold uppercase tracking-[0.16em]">
                          {day.isToday ? "Hoje" : day.weekdayShort}
                        </span>
                        <span className="font-display mt-1 block text-3xl font-bold leading-none">{day.day}</span>
                        <span className="mt-1 block text-xs uppercase">{day.monthShort}</span>
                        <span className="mt-2 block text-[10px] font-semibold uppercase tracking-wide">
                          {closed ? "Fechado" : noSlots ? "Sem horário" : "Aberto"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5 h-[92px] animate-pulse border border-white/10 bg-white/[0.04]" aria-label="Carregando dias" />
              )}

              <div className="mt-9 flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-3 text-lg font-bold text-[#f3e9d7]">
                  <Clock3 className="size-5 text-[#c79a4b]" aria-hidden="true" />
                  2. Horário de preferência
                </h3>
                {selectedDay && (
                  <span className="hidden text-sm capitalize text-[#b9a98f] sm:block">
                    {selectedDay.weekdayLong}, {selectedDay.day}/{selectedDay.month}
                  </span>
                )}
              </div>

              {selectedDay?.hours ? (
                timeSlots.length ? (
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6" role="listbox" aria-label="Escolha o horário">
                    {timeSlots.map((time, index) => {
                      const selected = selectedTime === time;
                      return (
                        <motion.button
                          key={time}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => setSelectedTime(time)}
                          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: reduceMotion ? 0 : Math.min(index * 0.018, 0.28), duration: 0.28 }}
                          className={`relative min-h-12 border px-2 py-2 font-semibold transition duration-300 ${
                            selected
                              ? "border-[#e7c987] bg-[#e7c987] text-[#100d0a]"
                              : "border-white/12 bg-white/[0.035] text-[#f3e9d7] hover:border-[#c79a4b] hover:bg-[#c79a4b]/12"
                          }`}
                        >
                          {formatMinutes(time)}
                          {index === 0 && (
                            <span className={`absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 text-[9px] font-bold uppercase tracking-wide ${selected ? "bg-[#64251b] text-white" : "bg-[#261a12] text-[#e7c987]"}`}>
                              Mais cedo
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-5 border border-[#c79a4b]/25 bg-[#c79a4b]/8 p-4 text-[#e7c987]">
                    Não há mais horários de preferência para hoje. Escolha o próximo dia aberto acima.
                  </p>
                )
              ) : (
                <p className="mt-5 border border-white/10 bg-white/[0.035] p-4 text-[#b9a98f]">
                  A casa descansa neste dia. Escolha outro dia para ver os horários.
                </p>
              )}

              <div className="mt-9">
                <label htmlFor="booking-name" className="flex items-center gap-3 text-lg font-bold text-[#f3e9d7]">
                  <UserRound className="size-5 text-[#c79a4b]" aria-hidden="true" />
                  3. Seu nome <span className="text-sm font-normal text-[#8f806c]">(opcional)</span>
                </label>
                <input
                  id="booking-name"
                  value={name}
                  onChange={(event) => setName(event.target.value.slice(0, 60))}
                  placeholder="Como a casa pode te chamar?"
                  autoComplete="name"
                  className="mt-4 min-h-14 w-full border border-white/15 bg-white/[0.045] px-4 text-[#f3e9d7] outline-none transition placeholder:text-[#776851] focus:border-[#c79a4b] focus:bg-white/[0.07]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-28">
              <div className="relative bg-[#f3e9d7] p-6 text-[#17120e] shadow-[0_35px_90px_rgba(0,0,0,.42)] sm:p-8">
                <div className="absolute inset-x-0 top-0 h-2 checker-strip" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4 pt-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#8a6425]">Seu movimento</p>
                    <h3 className="font-display mt-2 text-4xl font-bold leading-none">Resumo</h3>
                  </div>
                  <span className={`grid size-12 place-items-center rounded-full border ${isComplete ? "border-[#64251b] bg-[#64251b] text-white" : "border-[#17120e]/20 text-[#8a6425]"}`}>
                    {isComplete ? <BadgeCheck className="size-6" /> : <TicketCheck className="size-6" />}
                  </span>
                </div>

                <dl className="mt-7 space-y-5">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6425]">Serviço</dt>
                    <dd className="mt-1 text-lg font-semibold">
                      {selectedServiceNames.length ? selectedServiceNames.join(" + ") : "Ainda não escolhido"}
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6425]">Dia</dt>
                      <dd className="mt-1 font-semibold capitalize">
                        {selectedDay ? `${selectedDay.weekdayShort}, ${selectedDay.day}/${selectedDay.month}` : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6425]">Horário</dt>
                      <dd className="mt-1 font-semibold">{selectedTime !== null ? formatMinutes(selectedTime) : "—"}</dd>
                    </div>
                  </div>
                  {subscriptionInterest && (
                    <div className="border border-[#64251b]/25 bg-[#64251b]/8 p-3 text-sm font-semibold text-[#64251b]">
                      Interesse no Programa de Assinaturas incluído na mensagem.
                    </div>
                  )}
                </dl>

                <div className="my-7 border-t border-dashed border-[#17120e]/30" />

                <AnimatePresence mode="wait">
                  {isComplete ? (
                    <motion.p
                      key="ready"
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm leading-relaxed text-[#5f5040]"
                    >
                      Mensagem pronta. Ao tocar no botão, o WhatsApp abre com tudo preenchido — é só enviar para a casa confirmar.
                    </motion.p>
                  ) : (
                    <motion.p
                      key="missing"
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`text-sm leading-relaxed ${triedSubmit ? "font-semibold text-[#64251b]" : "text-[#5f5040]"}`}
                      aria-live="polite"
                    >
                      Para liberar o WhatsApp, falta {missing.join(", ")}.
                    </motion.p>
                  )}
                </AnimatePresence>

                {isComplete ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex min-h-14 items-center justify-center gap-3 bg-[#64251b] px-5 text-center font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#7a2d20]"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Enviar pelo WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTriedSubmit(true)}
                    aria-disabled="true"
                    className="mt-5 flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-3 bg-[#17120e]/18 px-5 font-bold text-[#17120e]/55"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Complete o agendamento
                  </button>
                )}

                <p className="mt-4 text-center text-xs leading-relaxed text-[#776851]">
                  Horário de preferência, não reserva garantida. A Patriarca confirma a disponibilidade na conversa.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
