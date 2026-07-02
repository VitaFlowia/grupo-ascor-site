"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  variant?: "fade" | "slide-up" | "slide-left" | "scale" | "blur";
  delay?: number;
  className?: string;
  /** Aplica stagger nos filhos diretos em vez de animar o wrapper inteiro. */
  stagger?: number;
};

const fromVars: Record<NonNullable<RevealProps["variant"]>, gsap.TweenVars> = {
  fade: { opacity: 0 },
  "slide-up": { opacity: 0, y: 40 },
  "slide-left": { opacity: 0, x: 48 },
  scale: { opacity: 0, scale: 0.94 },
  blur: { opacity: 0, y: 30, filter: "blur(8px)" },
};

/** Reveal on scroll via GSAP ScrollTrigger — anima apenas transform/opacity/filter. */
export function Reveal({
  children,
  variant = "slide-up",
  delay = 0,
  className,
  stagger,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger ? Array.from(el.children) : el;
      gsap.fromTo(targets, fromVars[variant], {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.8,
        delay,
        stagger: stagger ?? 0,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
