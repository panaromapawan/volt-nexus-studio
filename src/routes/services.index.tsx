import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Sun, Wind, TowerControl, Zap, Landmark, Wrench, Cog, Truck, ArrowRight } from "lucide-react";

export const SERVICES = [
  { slug: "epc-contracting", icon: Cog, title: "EPC Contracting", desc: "End-to-end engineering, procurement and construction for renewable and transmission projects." },
  { slug: "utility-scale-solar", icon: Sun, title: "Utility-Scale Solar", desc: "Ground-mount solar parks, tracker systems, MMS and BoS execution." },
  { slug: "wind-energy", icon: Wind, title: "Wind Energy Infrastructure", desc: "Foundations, WTG erection support, internal roads and evacuation infrastructure." },
  { slug: "transmission-lines", icon: TowerControl, title: "Transmission Lines", desc: "220kV & 400kV overhead line construction, stringing and testing." },
  { slug: "substations", icon: Zap, title: "Substations", desc: "AIS/GIS substations, switchyards, protection and grid interconnection." },
  { slug: "row-liaisoning", icon: Landmark, title: "ROW Liaisoning", desc: "Route surveys, right-of-way liaisoning and statutory clearances." },
  { slug: "land-acquisition", icon: Truck, title: "Land Acquisition", desc: "Land aggregation, conversion and title diligence for renewable projects." },
  { slug: "ht-electrical", icon: Zap, title: "HT Electrical Works", desc: "High-tension electrical installation, cabling and testing." },
  { slug: "grid-connectivity", icon: TowerControl, title: "Grid Connectivity", desc: "CTU/STU coordination, evacuation planning and grid interconnection." },
  { slug: "operation-maintenance", icon: Wrench, title: "Operation & Maintenance", desc: "Long-term O&M contracts and performance guarantee services." },
];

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
  return (
    <>
      <PageHero eyebrow="Capabilities" title="Full-scope EPC across the renewable value chain." description="From feasibility and ROW to commissioning and O&M — we deliver every layer of renewable and transmission infrastructure." />
      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ slug, icon: Icon, title, desc }) => (
            <Link key={slug} to="/services/$slug" params={{ slug }} className="group rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-gold">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy-deep/60 group-hover:text-gold">
                Learn more <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
