import { GlassButton } from "@/components/ui/glass-button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="aurora-layer" aria-hidden />
      <div className="technical-grid absolute inset-0" aria-hidden />
      <div className="relative z-10 px-6 text-center">
        <p className="font-mono text-technical-label uppercase text-tech-blue-soft">
          {"// ERRO 404"}
        </p>
        <h1 className="gradient-text-silver mt-4 text-display-hero-mobile md:text-display-hero">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-6 max-w-md text-body-lg text-on-surface-variant">
          O endereço que você buscou não existe. Volte para a página inicial ou fale com um
          especialista.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <GlassButton href="/">Voltar ao início</GlassButton>
          <GlassButton variant="ghost" href="/contato">
            Falar com especialista
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
