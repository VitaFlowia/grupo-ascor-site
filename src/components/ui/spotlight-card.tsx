"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Ativa tilt 3D (máx 8 graus) além do spotlight. */
  tilt?: boolean;
};

/** Card glass com spotlight radial azul seguindo o cursor + tilt 3D opcional. */
export function SpotlightCard({ children, className, tilt = false }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100, visible: true });

    if (tilt) {
      gsap.to(card, {
        rotateY: (px - 0.5) * 8,
        rotateX: (py - 0.5) * -8,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 1000,
      });
    }
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, visible: false }));
    if (tilt && cardRef.current) {
      gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("product-card-glass relative overflow-hidden rounded-lg", className)}
      style={{ transformStyle: tilt ? "preserve-3d" : undefined }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spot.visible ? 1 : 0,
          background: `radial-gradient(400px circle at ${spot.x}% ${spot.y}%, rgba(3, 86, 255, 0.1), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
