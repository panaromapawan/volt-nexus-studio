import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/services/$slug")({
  component: ServiceDetail,
  loader: async ({ params }) => {
    const { data } = await supabase.from("services").select("*").eq("slug", params.slug).eq("published", true).maybeSingle();
    if (!data) throw notFound();
    const { data: related } = await supabase.from("services").select("slug,title").eq("published", true).neq("slug", params.slug).order("display_order").limit(4);
    return { svc: data, related: related || [] };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.svc.title} — Mahaveer Power Solutions` },
      { name: "description", content: loaderData.svc.summary || loaderData.svc.title },
    ] : [],
  }),
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold">Service not found</h1>
      <Link to="/services" className="mt-4 inline-block text-navy-deep underline">Back to services</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="container-page py-24 text-center">{error.message}</div>,
});

function ServiceDetail() {
  const { svc, related } = Route.useLoaderData();
  const scope = (svc.scope_points && svc.scope_points.length ? svc.scope_points : ["Design & engineering", "Procurement & logistics", "Site execution & QA/QC", "Commissioning & handover"]) as string[];
  const process = ["Feasibility & site survey", "Detailed engineering", "Procurement", "Construction & installation", "Testing & commissioning", "O&M handover"];

  return (
    <>
      <PageHero eyebrow="Service" title={svc.title} description={svc.summary || ""} />

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5 text-muted-foreground leading-relaxed">
            <h2 className="text-2xl font-bold text-navy-deep">Overview</h2>
            <p>{svc.body_md || `Mahaveer Power Solutions delivers ${svc.title.toLowerCase()} scopes with dedicated engineering, procurement and construction teams operating to international standards.`}</p>

            <h2 className="pt-4 text-2xl font-bold text-navy-deep">Scope of Work</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {scope.map((s) => (
                <li key={s} className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-gold mt-0.5" /> <span>{s}</span></li>
              ))}
            </ul>

            <h2 className="pt-4 text-2xl font-bold text-navy-deep">Execution Process</h2>
            <ol className="space-y-3">
              {process.map((p, i) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-deep text-gold text-xs font-bold">{i + 1}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-border bg-card p-8">
              <h3 className="text-lg font-semibold">Discuss your project</h3>
              <p className="mt-2 text-sm text-muted-foreground">Share your specification and we'll prepare a scoped proposal.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-gold-foreground">
                Request a Proposal <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-8 border-t border-border pt-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Related</div>
                <ul className="mt-3 space-y-2">
                  {related.map((s: { slug: string; title: string }) => (
                    <li key={s.slug}>
                      <Link to="/services/$slug" params={{ slug: s.slug }} className="text-sm text-navy-deep hover:text-gold">→ {s.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
