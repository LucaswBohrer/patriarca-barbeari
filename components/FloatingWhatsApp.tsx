"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { business } from "@/data/site";

export default function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [bookingInView, setBookingInView] = useState(false);
  const visible = pastHero && !bookingInView;
  const reduceMotion = useReducedMotion();
  const href = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Fala, Patriarca! Quero agendar um horário.",
  )}`;

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const booking = document.getElementById("agendar");
    const observer = booking
      ? new IntersectionObserver(
          ([entry]) => setBookingInView(entry.isIntersecting),
          { rootMargin: "-12% 0px -18% 0px" },
        )
      : null;
    if (booking && observer) observer.observe(booking);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label="Agendar pelo WhatsApp da Patriarca Barbearia"
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="pulse-ring group fixed bottom-5 right-5 z-50 flex min-h-14 items-center gap-0 rounded-full bg-[#c79a4b] px-4 font-bold text-[#100d0a] shadow-[0_20px_50px_rgba(0,0,0,.45)] transition hover:bg-[#e7c987] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-32 group-focus-visible:opacity-100">
            Agendar agora
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
