import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato — Fale com um Especialista",
  description:
    "Fale com o Grupo ASCOR: orientação técnica em embalagens, rótulos e consultoria industrial para empresas do Nordeste. Atendimento por WhatsApp.",
  alternates: { canonical: "/contato" },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: `${site.url}/contato`,
  areaServed: "Nordeste do Brasil",
  foundingDate: String(site.foundingYear),
};

export default function ContatoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <section className="relative overflow-hidden pb-section-sm pt-40">
        <div className="aurora-layer" aria-hidden />
        <div className="technical-grid absolute inset-0" aria-hidden />

        <div className="relative mx-auto max-w-container px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="badge-glass inline-block px-4 py-1.5 font-mono text-technical-label">
                {"// CONTATO"}
              </span>
              <h1 className="mt-6 text-display-hero-mobile text-on-surface md:text-[56px] md:font-extrabold md:leading-[1.05] md:tracking-[-0.03em]">
                Fale com quem{" "}
                <span className="gradient-text-blue-silver">entende do assunto</span>
              </h1>
              <p className="mt-5 text-body-lg text-on-surface-variant">
                Quatro perguntas rápidas e sua mensagem chega pronta ao especialista certo —
                direto no WhatsApp.
              </p>

              <ul className="mt-10 space-y-5">
                {[
                  { icon: MessageCircle, title: "WhatsApp", desc: "Resposta no horário comercial" },
                  { icon: Mail, title: "E-mail", desc: "contato@grupoascor.com.br" },
                  { icon: MapPin, title: "Atuação", desc: "Todo o Nordeste do Brasil" },
                  { icon: Clock, title: "Horário", desc: "Segunda a sexta, 8h às 18h" },
                ].map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex items-center gap-4">
                    <div className="glass-ios-blue flex size-11 shrink-0 items-center justify-center !rounded-xl">
                      <Icon className="size-5 text-tech-blue-soft" aria-hidden />
                    </div>
                    <div>
                      <p className="text-body-md font-semibold text-on-surface">{title}</p>
                      <p className="text-sm text-on-surface-variant">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
