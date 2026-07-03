"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation } from "@/lib/site";
import { GlassButton } from "@/components/ui/glass-button";
import { cn } from "@/lib/utils";

/** Navbar: transparente sobre o hero, ativa iOS glass após 80px de scroll. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header
      className={cn("nav-glass fixed inset-x-0 top-0 z-50", scrolled && "nav-glass-active")}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-20 max-w-container items-center justify-between px-6"
      >
        <Link href="/" aria-label="Grupo ASCOR — início" className="relative z-10">
          <Image
            src="/brand/logo.png"
            alt="Grupo ASCOR"
            width={150}
            height={44}
            priority
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              // O rótulo é um LINK (clique navega para a página hub);
              // o mega menu abre apenas no hover
              <div key={item.label} className="relative">
                <Link
                  href={item.href}
                  onMouseEnter={() => setOpenMenu(item.label)}
                  aria-expanded={openMenu === item.label}
                  className="nav-link flex min-h-11 items-center gap-1 text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-300",
                      openMenu === item.label && "rotate-180"
                    )}
                  />
                </Link>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="nav-link text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {item.label}
              </Link>
            )
          )}
          <GlassButton href="/contato" size="sm" magnetic>
            Falar com especialista
          </GlassButton>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="glass-ios flex size-11 items-center justify-center !rounded-xl lg:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mega menu desktop */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="mega-menu-glass absolute inset-x-0 top-20 hidden rounded-b-2xl lg:block"
          >
            <div className="mx-auto grid max-w-container grid-cols-3 gap-2 px-6 py-8 xl:grid-cols-4">
              {navigation
                .find((n) => n.label === openMenu)
                ?.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="group rounded-lg p-4 transition-colors hover:bg-glass-surface"
                  >
                    <span className="block text-body-md font-semibold text-on-surface transition-colors group-hover:text-tech-blue-soft">
                      {child.label}
                    </span>
                    {child.description && (
                      <span className="mt-1 block text-sm text-on-surface-variant">
                        {child.description}
                      </span>
                    )}
                  </Link>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drawer mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="mega-menu-glass overflow-y-auto lg:hidden"
            style={{ maxHeight: "calc(100dvh - 80px)" }}
          >
            <div className="space-y-1 px-6 py-6">
              {navigation.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="block min-h-11 py-3 text-headline-sm text-on-surface"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="mb-2 space-y-1 border-l border-silver-subtle pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block min-h-11 py-2 text-body-md text-on-surface-variant"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <GlassButton href="/contato" className="w-full">
                  Falar com especialista
                </GlassButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
