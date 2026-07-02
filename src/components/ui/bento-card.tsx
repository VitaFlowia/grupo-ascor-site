import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

type BentoCardProps = {
  title: string;
  description?: string;
  badge?: string;
  href: string;
  image?: string;
  imageAlt?: string;
  /** Card destaque grande (2 colunas × 2 linhas). */
  large?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Card do bento grid. A imagem vibrante do produto ocupa o card inteiro sobre
 * fundo carbon-steel; overlay glass escuro na base carrega o texto.
 */
export function BentoCard({
  title,
  description,
  badge,
  href,
  image,
  imageAlt,
  large = false,
  className,
  children,
}: BentoCardProps) {
  return (
    <SpotlightCard tilt className={cn("group h-full", className)}>
      <Link href={href} className="flex h-full min-h-[300px] flex-col justify-end">
        {image && (
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            sizes={large ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
            className="img-zoom object-cover"
          />
        )}
        {children}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-steel/95 via-carbon-steel/30 to-transparent" />
        <div className="relative z-20 p-6 md:p-8">
          {badge && (
            <span className="badge-glass inline-block px-3 py-1 font-mono text-technical-label">
              {badge}
            </span>
          )}
          <h3
            className={cn(
              "mt-3 font-semibold text-on-surface",
              large ? "text-headline-md" : "text-headline-sm"
            )}
          >
            {title}
          </h3>
          {description && (
            <p className="mt-2 max-w-md text-body-md text-on-surface-variant">{description}</p>
          )}
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tech-blue-soft">
            Conhecer linha completa
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </SpotlightCard>
  );
}
