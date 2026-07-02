import { StatCard } from "@/components/ui/stat-card";

/** Barra de autoridade com contadores animados logo após o Hero. */
export function AuthorityStrip() {
  return (
    <section aria-label="Números do Grupo ASCOR" className="border-y border-silver-subtle bg-surface-dim py-12">
      <div className="mx-auto grid max-w-container grid-cols-1 gap-10 px-6 sm:grid-cols-3">
        <StatCard value={2004} label="Ano de fundação" />
        <StatCard value={70} suffix="+" label="Anos combinados de experiência" />
        <StatCard value={9} label="Estados do Nordeste atendidos" />
      </div>
    </section>
  );
}
