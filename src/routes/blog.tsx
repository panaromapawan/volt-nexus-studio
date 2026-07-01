import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Post = { id: string; slug: string; title: string; excerpt: string | null; cover_image: string | null; author: string | null; published_at: string | null };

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
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    supabase.from("blog_posts").select("*").eq("published", true).order("published_at", { ascending: false })
      .then(({ data }) => setPosts((data as any) || []));
  }, []);
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives from the field." description="Notes on renewable EPC, transmission execution and grid infrastructure from our engineering team." />
      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
              <div className="aspect-[16/10] bg-gradient-to-br from-navy-deep to-navy">
                {p.cover_image && <img src={p.cover_image} alt={p.title} className="h-full w-full object-cover" />}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {p.author && <span className="uppercase tracking-widest text-gold font-semibold">{p.author}</span>}
                  {p.published_at && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.published_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
                {p.excerpt && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
              </div>
            </article>
          ))}
          {posts.length === 0 && <p className="text-sm text-muted-foreground">No posts yet.</p>}
        </div>
      </section>
    </>
  );
}
