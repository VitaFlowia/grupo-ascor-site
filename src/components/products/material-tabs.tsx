"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductMaterial } from "@/lib/products";
import { cn } from "@/lib/utils";

/** Tabs interativas de materiais — a imagem vibrante troca conforme a seleção. */
export function MaterialTabs({ items }: { items: ProductMaterial[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <div role="tablist" aria-label="Materiais" className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                "min-h-11 rounded-full px-4 py-2 font-mono text-sm transition-all duration-300",
                active === i
                  ? "glass-ios-blue text-tech-blue-soft shadow-glow-blue-sm"
                  : "glass-ios-dark text-on-surface-variant hover:text-on-surface"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <h3 className="text-headline-md text-on-surface">{current.name}</h3>
            <p className="mt-3 max-w-lg text-body-lg text-on-surface-variant">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="product-card-glass relative aspect-square overflow-hidden rounded-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image + current.name}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-steel/40 to-transparent" />
      </div>
    </div>
  );
}
