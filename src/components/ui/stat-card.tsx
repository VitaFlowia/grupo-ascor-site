"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type StatCardProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

/** Número com count-up ao entrar na viewport + label técnica mono. */
export function StatCard({ value, prefix = "", suffix = "", label }: StatCardProps) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = numberRef.current;
      if (!el) return;
      const counter = { v: 0 };
      gsap.to(counter, {
        v: value,
        duration: 2,
        ease: "power2.out",
        snap: { v: 1 },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(counter.v)}${suffix}`;
        },
        scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="text-center">
      <span
        ref={numberRef}
        className="gradient-text-silver block text-headline-lg font-extrabold tabular-nums md:text-[64px] md:leading-none"
      >
        {prefix}0{suffix}
      </span>
      <span className="mt-3 block font-mono text-technical-label uppercase text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}
