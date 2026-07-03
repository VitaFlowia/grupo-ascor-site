import type { Metadata } from "next";
import { LeadsPanel } from "@/components/admin/leads-panel";

export const metadata: Metadata = {
  title: "Painel de Leads",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 pb-24 pt-36">
      <div className="technical-grid absolute inset-0" aria-hidden />
      <div className="relative">
        <LeadsPanel />
      </div>
    </section>
  );
}
