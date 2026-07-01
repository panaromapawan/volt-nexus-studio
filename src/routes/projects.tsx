import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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

type Project = {
  id: string; slug: string; title: string; category: string; client: string | null;
  capacity: string | null; location: string | null; year: number | null; summary: string | null;
  cover_image: string | null;
};

function ProjectsPage() {
  const [f, setF] = useState<string>("All");
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    supabase.from("projects").select("*").eq("published", true).order("year", { ascending: false })
      .then(({ data }) => setProjects((data as any) || []));
  }, []);

  const visible = f === "All" ? projects : projects.filter((p) => p.category === f);

  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected projects across renewables & transmission." description="A snapshot of Mahaveer Power's executed and ongoing infrastructure projects." />

      <section className="py-16">
        <div className="container-page">
          <div className="flex flex-wrap gap-2 mb-10">
            {FILTERS.map((x) => (
              <button key={x} onClick={() => setF(x)}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition ${f === x ? "bg-navy-deep text-white border-navy-deep" : "bg-card text-navy-deep border-border hover:border-navy-deep/50"}`}>
                {x}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
                <div className="aspect-[4/3] bg-gradient-to-br from-navy-deep to-navy relative">
                  {p.cover_image && <img src={p.cover_image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-90" />}
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-gold text-gold-foreground font-bold px-2 py-1 rounded">{p.category}</span>
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{p.category}</div>
                  <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                  {p.summary && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.summary}</p>}
                  <div className="mt-3 grid grid-cols-2 gap-y-1 text-xs text-muted-foreground">
                    <div>Client</div><div className="text-navy-deep font-medium text-right">{p.client || "—"}</div>
                    <div>Capacity</div><div className="text-navy-deep font-medium text-right">{p.capacity || "—"}</div>
                    <div>Location</div><div className="text-navy-deep font-medium text-right">{p.location || "—"}</div>
                    <div>Year</div><div className="text-navy-deep font-medium text-right">{p.year || "—"}</div>
                  </div>
                </div>
              </article>
            ))}
            {visible.length === 0 && <p className="text-sm text-muted-foreground">No projects to display.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
