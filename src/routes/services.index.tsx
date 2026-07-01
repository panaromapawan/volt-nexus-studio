import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Sun, Wind, TowerControl, Zap, Wrench, Cog, ArrowRight, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const ICONS: Record<string, LucideIcon> = { Sun, Wind, TowerControl, Zap, Wrench, Cog };

type Service = { id: string; slug: string; title: string; summary: string | null; icon: string | null };

export const Route = createFileRoute("/services/")({
  component: ServicesIndex,
  head: () => ({
    meta: [
      { title: "Services — EPC, Solar, Wind, Transmission | Mahaveer Power" },
      { name: "description", content: "Full-scope EPC across utility-scale solar, wind, HT electrical, transmission lines, substations and O&M." },
    ],
  }),
});

function ServicesIndex() {
  const [services, setServices] = useState<Service[]>([]);
  useEffect(() => {
    supabase.from("services").select("*").eq("published", true).order("display_order")
      .then(({ data }) => setServices((data as any) || []));
  }, []);
  return (
    <>
      <PageHero eyebrow="Capabilities" title="Full-scope EPC across the renewable value chain." description="From feasibility and ROW to commissioning and O&M — we deliver every layer of renewable and transmission infrastructure." />
      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = ICONS[s.icon || "Cog"] || Cog;
            return (
              <Link key={s.id} to="/services/$slug" params={{ slug: s.slug }} className="group rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-gold"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.summary}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy-deep/60 group-hover:text-gold">
                  Learn more <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
