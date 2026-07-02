import Image from "next/image";
import { KineticText } from "@/components/animations/kinetic-text";
import { site } from "@/lib/site";

/** Manifesto com kinetic typography — palavras acendem com o scroll. */
export function Manifesto() {
  return (
    <section className="relative overflow-hidden py-section-sm md:py-section-lg">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/assets/home/manifesto_bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon-steel via-transparent to-carbon-steel" />
      </div>
      <div className="relative mx-auto max-w-5xl px-6">
        <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
          {"// MANIFESTO"}
        </p>
        <KineticText
          text={site.tagline}
          highlights={["experiência", "grandes", "indústrias", "crescimento"]}
          className="mt-8 text-headline-md font-semibold leading-snug text-on-surface md:text-headline-lg md:leading-tight"
        />
      </div>
    </section>
  );
}
