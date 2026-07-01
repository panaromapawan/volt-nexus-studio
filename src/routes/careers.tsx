import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { MapPin, Briefcase } from "lucide-react";

const JOBS = [
  { title: "Project Manager — Transmission", department: "Engineering", location: "Rajasthan", experience: "8+ years" },
  { title: "Site Engineer — Solar EPC", department: "Construction", location: "Rajasthan / Gujarat", experience: "3+ years" },
  { title: "Substation Design Engineer", department: "Design", location: "Head Office", experience: "5+ years" },
  { title: "ROW & Liaisoning Officer", department: "Land & Statutory", location: "Rajasthan", experience: "4+ years" },
];

export const Route = createFileRoute("/careers")({
  component: CareersPage,
  head: () => ({
    meta: [
      { title: "Careers — Mahaveer Power Solutions" },
      { name: "description", content: "Join a growing renewable EPC company. Open roles in engineering, construction, design and land." },
    ],
  }),
});

function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build the infrastructure of India's energy transition." description="We're hiring engineers, project managers and field professionals across our renewable and transmission verticals." />

      <section className="py-20">
        <div className="container-page">
          <span className="eyebrow">Open Positions</span>
          <h2 className="mt-4 text-3xl font-bold">Current openings</h2>
          <div className="mt-10 grid gap-4">
            {JOBS.map((j) => (
              <article key={j.title} className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{j.department}</div>
                  <h3 className="mt-1 text-xl font-semibold">{j.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {j.location}</span>
                    <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {j.experience}</span>
                  </div>
                </div>
                <a href="mailto:careers@mahaveerpower.in?subject=Application" className="inline-flex items-center rounded-md bg-navy-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy whitespace-nowrap">Apply Now</a>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-surface-alt border border-border p-8 text-center">
            <h3 className="text-xl font-semibold">Don't see the right role?</h3>
            <p className="mt-2 text-muted-foreground">Send your CV to careers@mahaveerpower.in — we'll be in touch when a match opens.</p>
          </div>
        </div>
      </section>
    </>
  );
}
