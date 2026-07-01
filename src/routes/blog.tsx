import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Calendar } from "lucide-react";

const POSTS = [
  { title: "The Rise of Utility-Scale Solar in Rajasthan", date: "Jun 2026", category: "Solar", excerpt: "How Rajasthan became India's solar capital and what's next for the state's renewable ambitions." },
  { title: "Executing 400kV Transmission on Schedule", date: "May 2026", category: "Transmission", excerpt: "Best practices in ROW liaisoning, tower erection and stringing on long-haul HV lines." },
  { title: "EPC Contracting Trends for 2026", date: "Apr 2026", category: "Industry", excerpt: "What renewable developers should look for in an EPC partner this year." },
];

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({
    meta: [
      { title: "Blog — Insights on Renewable EPC & Grid Infrastructure" },
      { name: "description", content: "Perspectives on renewable energy EPC, transmission and grid infrastructure from the Mahaveer Power engineering team." },
    ],
  }),
});

function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives from the field." description="Notes on renewable EPC, transmission execution and grid infrastructure from our engineering team." />
      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
              <div className="aspect-[16/10] bg-gradient-to-br from-navy-deep to-navy" />
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="uppercase tracking-widest text-gold font-semibold">{p.category}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {p.date}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
