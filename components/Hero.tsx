"use client";

/**
 * Autoria: Lucas Bohrer (2026) — esboço conceito de prospecção.
 * Uso comercial somente mediante contrato com o autor.
 */

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, CalendarCheck, MapPin, Star } from "lucide-react";
import { useRef } from "react";
import LiveStatus from "./LiveStatus";
import PawnMark from "./PawnMark";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 18, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 18, mass: 0.7 });
  const pawnX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const pawnY = useTransform(smoothY, [-1, 1], [-10, 14]);
  const pawnRotate = useTransform(smoothX, [-1, 1], [-2.5, 2.5]);
  const wordX = useTransform(smoothX, [-1, 1], [14, -14]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const floorY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 130]);
  const fade = useTransform(scrollYProgress, [0, 0.82], [1, 0.25]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      onPointerMove={onPointerMove}
      className="texture-grain relative isolate min-h-[100svh] overflow-hidden bg-[#100d0a] pt-[72px]"
      style={
        {
          "--spot-x": "72%",
          "--spot-y": "38%",
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_var(--spot-x)_var(--spot-y),rgba(199,154,75,.24),transparent_34rem),linear-gradient(118deg,#100d0a_0%,#1d140e_52%,#100d0a_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] border-l border-[#c79a4b]/12 bg-[linear-gradient(90deg,transparent,rgba(199,154,75,.045))] lg:block" aria-hidden="true" />
      <motion.div
        className="checker-floor absolute inset-x-[-20%] bottom-[-24%] -z-10 h-[58%] opacity-70"
        style={{ y: floorY }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-[#100d0a] to-transparent" aria-hidden="true" />

      <motion.div
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute left-[-0.04em] top-[13%] z-0 hidden select-none whitespace-nowrap text-[clamp(7rem,17vw,17rem)] font-bold leading-none tracking-[0.02em] opacity-55 md:block"
        style={{ x: reduceMotion ? 0 : wordX }}
      >
        PATRIARCA
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100svh-72px)] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:pb-20 lg:pt-8"
        style={{ y: contentY, opacity: fade }}
      >
        <div className="relative max-w-3xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 border border-[#c79a4b]/35 bg-black/25 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e7c987]">
              <MapPin className="size-3.5" aria-hidden="true" />
              Estância Velha · RS
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-[#d8c9ae]">
              <Star className="size-4 fill-[#c79a4b] text-[#c79a4b]" aria-hidden="true" />
              5,0 no Google · 35 avaliações
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(3.2rem,9vw,7.55rem)] font-bold leading-[0.88] tracking-[-0.035em] text-[#f3e9d7]">
            {["Garanta", "sua melhor", "versão."].map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${index === 2 ? "text-[#e7c987]" : ""}`}
                  initial={reduceMotion ? false : { y: "112%", rotate: 2 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + index * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-[#cfbfa4] sm:text-xl"
          >
            Há mais de 8 anos cuidando de você. Degradê, barba, freestyle e aquele
            café com resenha que transforma corte em ritual.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.6, ease }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#agendar"
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#c79a4b] px-7 font-bold text-[#100d0a] shadow-[0_18px_45px_rgba(199,154,75,.22)] transition hover:-translate-y-0.5 hover:bg-[#e7c987]"
            >
              <CalendarCheck className="size-5 transition-transform group-hover:-rotate-6" aria-hidden="true" />
              Montar meu horário
            </a>
            <a
              href="#estilos"
              className="inline-flex min-h-14 items-center justify-center border border-[#f3e9d7]/25 px-7 font-semibold text-[#f3e9d7] transition hover:border-[#c79a4b] hover:bg-white/5"
            >
              Escolher um estilo
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-8 border-l-2 border-[#c79a4b] pl-4"
          >
            <LiveStatus />
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.28, ease }}
          className="relative mx-auto hidden aspect-[4/5] w-full max-w-[520px] sm:block lg:max-w-none"
          aria-hidden="true"
        >
          <div className="absolute inset-x-[12%] top-[2%] h-[82%] rounded-t-[999px] border border-[#c79a4b]/35 bg-[linear-gradient(180deg,rgba(199,154,75,.13),rgba(38,26,18,.28)_55%,rgba(16,13,10,.1))]" />
          <div className="absolute inset-x-[19%] top-[8%] h-[76%] rounded-t-[999px] border border-[#f3e9d7]/12" />
          <div className="checker-strip checker-drift absolute inset-x-[4%] bottom-[9%] h-10 opacity-80 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" />
          <motion.div
            className="absolute inset-x-0 bottom-[13%] flex justify-center text-[#c79a4b] drop-shadow-[0_35px_45px_rgba(0,0,0,.65)]"
            style={{
              x: reduceMotion ? 0 : pawnX,
              y: reduceMotion ? 0 : pawnY,
              rotate: reduceMotion ? 0 : pawnRotate,
            }}
          >
            <PawnMark className="h-[min(58svh,540px)] w-auto" />
          </motion.div>
          <div className="absolute left-0 top-[18%] rotate-[-90deg] text-[10px] font-bold tracking-[0.42em] text-[#b9a98f]">
            DESDE A PRIMEIRA CADEIRA
          </div>
          <div className="absolute bottom-[2%] right-0 text-right">
            <p className="font-display text-4xl font-bold text-[#f3e9d7]">8+ anos</p>
            <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[#b9a98f]">de casa e de régua</p>
          </div>
        </motion.div>
      </motion.div>

      <a
        href="#casa"
        className="absolute bottom-6 left-5 z-20 hidden items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#b9a98f] transition hover:text-[#e7c987] md:inline-flex lg:left-12"
      >
        <span className="grid size-10 place-items-center rounded-full border border-[#c79a4b]/40">
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        </span>
        Entre na casa
      </a>
    </section>
  );
}
