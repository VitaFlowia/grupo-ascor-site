import Image from "next/image";
import Link from "next/link";
import { navigation, nordesteStates, site } from "@/lib/site";

/** Rodapé premium: carbon-steel com grid técnico sutil. */
export function Footer() {
  return (
    <footer className="technical-grid relative border-t border-silver-subtle bg-surface-dim">
      <div className="mx-auto max-w-container px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/brand/logo.png"
              alt="Grupo ASCOR"
              width={170}
              height={50}
              className="h-12 w-auto"
            />
            <p className="mt-6 max-w-xs text-body-md text-on-surface-variant">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Soluções">
            <h3 className="font-mono text-technical-label uppercase text-tech-blue-soft">
              {"// Soluções"}
            </h3>
            <ul className="mt-4 space-y-2">
              {navigation[0].children?.slice(0, 6).map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Institucional">
            <h3 className="font-mono text-technical-label uppercase text-tech-blue-soft">
              {"// Institucional"}
            </h3>
            <ul className="mt-4 space-y-2">
              {[
                { label: "Consultoria", href: "/consultoria" },
                { label: "Segmentos atendidos", href: "/segmentos" },
                { label: "Sobre o Grupo ASCOR", href: "/sobre" },
                { label: "Casos de sucesso", href: "/casos" },
                { label: "Representação Nordeste", href: "/representacao-nordeste" },
                { label: "Contato", href: "/contato" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-technical-label uppercase text-tech-blue-soft">
              {"// Atuação"}
            </h3>
            <p className="mt-4 text-body-md text-on-surface-variant">
              Todo o Nordeste do Brasil:
            </p>
            <p className="mt-2 font-mono text-sm text-on-surface-variant">
              {nordesteStates.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-silver-subtle pt-8 md:flex-row">
          <p className="font-mono text-technical-label text-on-surface-variant">
            © {new Date().getFullYear()} {site.fullName}. Desde 2004 no Nordeste.
          </p>
          <p className="font-mono text-technical-label text-on-surface-variant">
            {"// INDUSTRIAL BRIDGE — EMBALAGENS · PROCESSOS · CRESCIMENTO"}
          </p>
        </div>
      </div>
    </footer>
  );
}
