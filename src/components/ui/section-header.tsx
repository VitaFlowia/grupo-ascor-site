import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

type SectionHeaderProps = {
  tag: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

/** Cabeçalho padrão de seção: tag técnica mono + título + subtítulo + linha azul. */
export function SectionHeader({ tag, title, subtitle, align = "left", className }: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-3xl md:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
        {"// "}
        {tag}
      </p>
      <h2 className="mt-4 text-headline-md text-on-surface md:text-headline-lg">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-body-lg text-on-surface-variant">{subtitle}</p>
      )}
      <div className={cn("blue-line mt-6 w-24", align === "center" && "mx-auto")} />
    </Reveal>
  );
}
