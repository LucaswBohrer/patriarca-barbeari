"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import LiveStatus from "./LiveStatus";
import PawnMark from "./PawnMark";

const links = [
  { href: "#casa", label: "A casa" },
  { href: "#servicos", label: "Serviços" },
  { href: "#estilos", label: "Estilos" },
  { href: "#loja", label: "Use Patriarca" },
  { href: "#horarios", label: "Horários" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", href);
    }, 60);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-[#c79a4b]/20 bg-[#100d0a]/92 shadow-[0_18px_50px_rgba(0,0,0,.35)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/55 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="group flex min-h-11 items-center gap-3" aria-label="Patriarca Barbearia — voltar ao início">
          <span className="grid size-11 place-items-center border border-[#c79a4b]/55 bg-[#17120e] text-[#e7c987] transition-transform duration-300 group-hover:-rotate-3">
            <PawnMark className="h-7 w-6" />
          </span>
          <span className="leading-none">
            <span className="font-display block text-[17px] font-bold tracking-[0.18em] text-[#f3e9d7]">
              PATRIARCA
            </span>
            <span className="mt-1 block text-[10px] font-semibold tracking-[0.34em] text-[#c79a4b]">
              BARBEARIA
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-3 text-sm font-medium text-[#d8c9ae] transition hover:text-white"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-[#c79a4b] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden xl:block">
            <LiveStatus compact />
          </div>
          <a
            href="#agendar"
            className="hidden min-h-11 items-center gap-2 bg-[#c79a4b] px-5 text-sm font-bold text-[#100d0a] transition hover:bg-[#e7c987] sm:inline-flex"
          >
            <CalendarCheck className="size-4" aria-hidden="true" />
            Agendar
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center border border-[#c79a4b]/40 text-[#f3e9d7] lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <motion.div
        className="h-[3px] origin-left bg-[#c79a4b]"
        style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu mobile"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-75px)] overflow-y-auto border-t border-[#c79a4b]/15 bg-[#100d0a] lg:hidden"
          >
            <div className="flex min-h-[calc(100svh-75px)] flex-col space-y-1 px-5 py-5 sm:px-8">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => goToSection(event, link.href)}
                  initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.045, duration: 0.28 }}
                  className="font-display flex min-h-12 items-center justify-between border-b border-white/8 py-3 text-xl tracking-wide text-[#f3e9d7]"
                >
                  {link.label}
                  <span className="text-sm text-[#c79a4b]">0{index + 1}</span>
                </motion.a>
              ))}
              <div className="pt-4">
                <LiveStatus />
              </div>
              <a
                href="#agendar"
                onClick={(event) => goToSection(event, "#agendar")}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 bg-[#c79a4b] px-5 font-bold text-[#100d0a]"
              >
                <CalendarCheck className="size-5" aria-hidden="true" />
                Montar meu horário
              </a>
              <div className="mt-auto flex items-end justify-between gap-4 pb-16 pt-10">
                <div className="text-xs leading-relaxed text-[#8f806c]">
                  <p className="font-bold uppercase tracking-[0.24em] text-[#c79a4b]">Estância Velha · RS</p>
                  <p className="mt-2">@patriarcabarbeariaoficial</p>
                  <p>@usepatriarca</p>
                </div>
                <PawnMark className="h-24 w-20 text-[#c79a4b]/15" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
