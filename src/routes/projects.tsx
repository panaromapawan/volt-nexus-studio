import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";

const PROJECTS = [
  { name: "500 kW Solar Plant", client: "Private Developer", location: "Jaisalmer, Rajasthan", type: "Solar", capacity: "500 kW", status: "Commissioned", year: "2023" },
  { name: "220kV D/C Transmission Line", client: "Utility", location: "Rajasthan", type: "Transmission", capacity: "220 kV", status: "Commissioned", year: "2023" },
  { name: "132/33 kV Substation", client: "Discom", location: "Barmer, Rajasthan", type: "Substation", capacity: "50 MVA", status: "In Progress", year: "2024" },
  { name: "50 MW Wind Farm BoP", client: "IPP", location: "Gujarat", type: "Wind", capacity: "50 MW", status: "Commissioned", year: "2022" },
  { name: "400kV Line Stringing", client: "EPC Major", location: "MP", type: "Transmission", capacity: "400 kV", status: "In Progress", year: "2024" },
  { name: "HT Electrical Package", client: "Industrial", location: "Rajasthan", type: "HT Electrical", capacity: "11 kV", status: "Commissioned", year: "2022" },
];

const FILTERS = ["All", "Solar", "Wind", "Transmission", "Substation", "HT Electrical"];

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Projects — Utility-Scale Solar, Wind & Transmission | Mahaveer" },
      { name: "description", content: "Selected utility-scale solar parks, wind BoP, transmission line and substation projects delivered by Mahaveer Power Solutions." },
    ],
  }),
});

function ProjectsPage() {
  const [f, setF] = useState<string>("All");
  const visible = f === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === f);

  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected projects across renewables & transmission." description="A snapshot of Mahaveer Power's executed and ongoing infrastructure projects." />

      <section className="py-16">
        <div className="container-page">
          <div className="flex flex-wrap gap-2 mb-10">
            {FILTERS.map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition ${f === x ? "bg-navy-deep text-white border-navy-deep" : "bg-card text-navy-deep border-border hover:border-navy-deep/50"}`}
              >
                {x}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
                <div className="aspect-[4/3] bg-gradient-to-br from-navy-deep to-navy relative">
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-gold text-gold-foreground font-bold px-2 py-1 rounded">{p.status}</span>
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{p.type}</div>
                  <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                  <div className="mt-3 grid grid-cols-2 gap-y-1 text-xs text-muted-foreground">
                    <div>Client</div><div className="text-navy-deep font-medium text-right">{p.client}</div>
                    <div>Capacity</div><div className="text-navy-deep font-medium text-right">{p.capacity}</div>
                    <div>Location</div><div className="text-navy-deep font-medium text-right">{p.location}</div>
                    <div>Year</div><div className="text-navy-deep font-medium text-right">{p.year}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
