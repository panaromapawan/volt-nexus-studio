import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

const CLIENTS = [
  "Tata Power Solar", "Adani Green", "Sterlite Power", "Datta Power Infra",
  "ACME Solar", "Karnimata Construction", "AB Enterprises", "Man Structurals", "Irrax International",
];

export const Route = createFileRoute("/clients")({
  component: ClientsPage,
  head: () => ({
    meta: [
      { title: "Clients — Mahaveer Power Solutions" },
      { name: "description", content: "Trusted by leading renewable developers, EPC majors, utilities and infrastructure companies across India." },
    ],
  }),
});

function ClientsPage() {
  return (
    <>
      <PageHero eyebrow="Our Clients" title="Trusted by India's leading developers, EPCs and utilities." description="We're proud to partner with organizations powering India's energy transition." />
      <section className="py-20">
        <div className="container-page grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {CLIENTS.map((c) => (
            <div key={c} className="rounded-xl border border-border bg-card px-6 py-8 text-center">
              <div className="text-lg font-semibold text-navy-deep">{c}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
