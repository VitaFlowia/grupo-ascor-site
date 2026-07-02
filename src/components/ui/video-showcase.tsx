"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type VideoShowcaseProps = {
  /** Caminho do vídeo em public/ (ex: /assets/videos/rotulos_processo.mp4). */
  src: string;
  /** Imagem exibida enquanto o vídeo carrega ou se ele não existir. */
  poster: string;
  alt: string;
  className?: string;
};

/**
 * Vídeo de produto com fallback de imagem: se o arquivo ainda não existir
 * (vídeos em produção pelo cliente), a imagem poster segura a seção sozinha.
 * Autoplay silencioso apenas quando visível na viewport.
 */
export function VideoShowcase({ src, poster, alt, className }: VideoShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [failed]);

  return (
    <div className={`product-card-glass relative overflow-hidden rounded-lg ${className ?? ""}`}>
      {failed ? (
        <Image src={poster} alt={alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
      ) : (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={alt}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-steel/50 to-transparent" />
    </div>
  );
}
