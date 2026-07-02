"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type KineticTextProps = {
  text: string;
  /** Palavras (minúsculas, sem pontuação) que acendem em azul. */
  highlights?: string[];
  className?: string;
};

/**
 * Manifesto cinético: palavras revelam de cinza-apagado para branco com scrub de
 * scroll; palavras-chave terminam em tech-blue. Split manual (sem SplitText).
 */
export function KineticText({ text, highlights = [], className }: KineticTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  const words = useMemo(() => {
    const set = new Set(highlights.map((h) => h.toLowerCase()));
    return text.split(/\s+/).map((word) => ({
      word,
      highlight: set.has(word.toLowerCase().replace(/[.,;:!?]/g, "")),
    }));
  }, [text, highlights]);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const spans = el.querySelectorAll<HTMLSpanElement>("[data-word]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 40%",
          scrub: 1,
        },
      });
      tl.fromTo(
        spans,
        { opacity: 0.12, color: "#4a4a4a" },
        {
          opacity: 1,
          color: "#e2e2e2",
          stagger: 0.06,
          ease: "none",
        }
      );
      spans.forEach((span) => {
        if (span.dataset.highlight === "true") {
          tl.to(span, { color: "#0356ff", duration: 0.4 }, ">-0.2");
        }
      });
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={cn(className)}>
      {words.map(({ word, highlight }, i) => (
        <span key={i} data-word data-highlight={highlight} className="inline">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
