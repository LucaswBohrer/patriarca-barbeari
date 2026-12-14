"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
};

function Counter({ value, decimals = 0, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  const visibleValue = reduceMotion && inView ? value : display;
  const formatted = visibleValue.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div ref={ref} className="border-l border-[#c79a4b]/35 pl-5">
      <p className="font-display whitespace-nowrap text-5xl font-bold leading-none text-[#f3e9d7] sm:text-6xl">
        {formatted}
        <span className="text-[0.52em] uppercase tracking-[0.08em] text-[#c79a4b]">{suffix}</span>
      </p>
      <p className="mt-3 max-w-[13rem] text-sm leading-relaxed text-[#b9a98f]">{label}</p>
    </div>
  );
}

export default function Counters() {
  return (
    <div className="grid gap-9 sm:grid-cols-3">
      <Counter value={8} suffix="+" label="anos cuidando de você em Estância Velha" />
      <Counter value={5} decimals={1} suffix="★" label="nota no Google, com 35 avaliações" />
      <Counter value={4.4} decimals={1} suffix=" mil" label="seguidores acompanhando a casa no Instagram" />
    </div>
  );
}
