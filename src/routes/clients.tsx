import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type ClientRow = { id: string; name: string; sector: string | null; logo_url: string | null };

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
  const [clients, setClients] = useState<ClientRow[]>([]);
  useEffect(() => {
    supabase.from("clients").select("*").eq("published", true).order("display_order")
      .then(({ data }) => setClients((data as any) || []));
  }, []);
  return (
    <>
      <PageHero eyebrow="Our Clients" title="Trusted by India's leading developers, EPCs and utilities." description="We're proud to partner with organizations powering India's energy transition." />
      <section className="py-20">
        <div className="container-page grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {clients.map((c) => (
            <div key={c.id} className="rounded-xl border border-border bg-card px-6 py-8 text-center">
              {c.logo_url && <img src={c.logo_url} alt={c.name} className="mx-auto h-12 object-contain mb-3" />}
              <div className="text-lg font-semibold text-navy-deep">{c.name}</div>
              {c.sector && <div className="text-xs text-muted-foreground mt-1">{c.sector}</div>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
