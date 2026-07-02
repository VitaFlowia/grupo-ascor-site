import Image from "next/image";

type ProductHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
};

/** Hero técnico das páginas internas — imagem vibrante sobre camadas dark. */
export function ProductHero({ badge, title, subtitle, image }: ProductHeroProps) {
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-carbon-steel pb-16 pt-40">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-steel via-carbon-steel/40 to-carbon-steel/70" />
        <div className="technical-grid absolute inset-0 opacity-50" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-container px-6">
        <span className="badge-glass inline-block px-4 py-1.5 font-mono text-technical-label">
          {badge}
        </span>
        <h1 className="mt-6 max-w-4xl text-display-hero-mobile text-on-surface md:text-[64px] md:font-extrabold md:leading-[1.05] md:tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-on-surface-variant">{subtitle}</p>
        <div className="blue-line mt-8 w-32" />
      </div>
    </section>
  );
}
