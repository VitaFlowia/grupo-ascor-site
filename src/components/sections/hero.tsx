"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GlassButton } from "@/components/ui/glass-button";

/**
 * Hero em camadas: aurora + grid técnico + imagem industrial (parallax) +
 * conteúdo com sequência GSAP de entrada. O primeiro "WOW" do site.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Escolhe o vídeo certo para o tamanho da tela (só no cliente, evitando
  // baixar os dois): vertical no mobile, panorâmico no desktop.
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(
      isMobile ? "/assets/videos/hero_mobile_loop.mp4" : "/assets/videos/hero_loop.mp4"
    );
  }, []);

  useGSAP(
    () => {
      const targets = [
        ".hero-badge",
        ".hero-title-line",
        ".hero-subtitle",
        ".hero-ctas",
        ".hero-scroll-hint",
      ];
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        // Sem animação, mas o conteúdo PRECISA aparecer
        gsap.set(targets, { opacity: 1, clearProps: "filter,transform" });
        return;
      }

      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(
        ".hero-badge",
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      )
        .fromTo(
          ".hero-title-line",
          { opacity: 0, y: 60, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.12, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          ".hero-subtitle",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-ctas",
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
          "-=0.3"
        )
        .fromTo(
          ".hero-scroll-hint",
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.1"
        );

      // Parallax da imagem de fundo
      gsap.to(".hero-bg-image", {
        yPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-carbon-steel"
    >
      {/* Layer 0 — aurora + grid técnico */}
      <div className="aurora-layer" aria-hidden />
      <div className="technical-grid absolute inset-0" aria-hidden />

      {/* Layer 1 — mídia industrial com parallax: imagem segura o LCP e o vídeo
          certo (mobile vertical ou desktop panorâmico) assume por cima */}
      <div className="hero-bg-image absolute inset-0" aria-hidden>
        <Image
          src="/assets/home/hero_bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-luminosity"
        />
        {videoSrc && (
          <video
            key={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/home/hero_bg.jpg"
            className="absolute inset-0 size-full object-cover opacity-25 mix-blend-luminosity"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Layer 2 — conteúdo */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-36 text-center md:pt-40">
        <div className="hero-badge badge-glass inline-flex items-center gap-2 px-4 py-1.5 font-mono text-technical-label opacity-0">
          {"// NORDESTE · DESDE 2004"}
        </div>

        <h1 className="mt-8 text-display-hero-mobile text-on-surface md:text-display-hero">
          <span className="hero-title-line block opacity-0">Conectando empresas</span>
          <span className="hero-title-line block opacity-0">do Nordeste a</span>
          <span className="hero-title-line gradient-text-blue-silver block pb-2 opacity-0">
            embalagens, processos e crescimento.
          </span>
        </h1>

        <p className="hero-subtitle mx-auto mt-8 max-w-2xl text-body-lg text-on-surface-variant opacity-0">
          O elo industrial entre capacidade de produção massiva e expertise consultiva
          estratégica.
        </p>

        <div className="hero-ctas mt-10 flex flex-col items-center justify-center gap-4 opacity-0 sm:flex-row">
          <GlassButton variant="cta" size="lg" magnetic href="/contato">
            Falar com especialista
          </GlassButton>
          <GlassButton variant="ghost" size="lg" href="/solucoes">
            Conhecer soluções
          </GlassButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0" aria-hidden>
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-silver-border p-1.5">
          <div className="size-1.5 animate-float rounded-full bg-tech-blue" />
        </div>
      </div>

      {/* Linha azul decorativa */}
      <div
        className="absolute left-6 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-tech-blue to-transparent lg:block"
        aria-hidden
      />
    </section>
  );
}
