"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type GlassButtonProps = {
  variant?: "primary" | "ghost" | "cta";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-body-md",
  lg: "px-8 py-4 text-body-lg",
};

/** Botão iOS Liquid Glass com efeito magnético (atrai 4px na direção do cursor). */
export function GlassButton({
  variant = "primary",
  size = "md",
  magnetic = false,
  href,
  external,
  onClick,
  className,
  children,
}: GlassButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    gsap.to(ref.current, { x, y, duration: 0.4, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    if (!magnetic || !ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  const classes = cn(
    "inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold",
    variant === "ghost" ? "btn-glass-ghost" : "btn-glass-primary",
    sizes[size],
    className
  );

  const content = (
    <span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={classes}
    >
      {children}
      {variant === "cta" && (
        <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </span>
  );

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className="group/btn inline-block">
        {content}
      </a>
    ) : (
      <Link href={href} className="group/btn inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="group/btn inline-block">
      {content}
    </button>
  );
}
