import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { MapPin, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type Job = { id: string; slug: string; title: string; department: string | null; location: string | null; employment_type: string | null; description_md: string | null };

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
  const [jobs, setJobs] = useState<Job[]>([]);
  useEffect(() => {
    supabase.from("careers").select("*").eq("published", true).order("created_at", { ascending: false })
      .then(({ data }) => setJobs((data as any) || []));
  }, []);

  return (
    <>
      <PageHero eyebrow="Careers" title="Build the infrastructure of India's energy transition." description="We're hiring engineers, project managers and field professionals across our renewable and transmission verticals." />

      <section className="py-20">
        <div className="container-page">
          <span className="eyebrow">Open Positions</span>
          <h2 className="mt-4 text-3xl font-bold">Current openings</h2>
          <div className="mt-10 grid gap-4">
            {jobs.map((j) => (
              <article key={j.id} className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{j.department}</div>
                  <h3 className="mt-1 text-xl font-semibold">{j.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {j.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {j.location}</span>}
                    {j.employment_type && <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {j.employment_type}</span>}
                  </div>
                  {j.description_md && <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{j.description_md}</p>}
                </div>
                <ApplyDialog job={j} />
              </article>
            ))}
            {jobs.length === 0 && <p className="text-sm text-muted-foreground">No open positions right now.</p>}
          </div>

          <div className="mt-16 rounded-2xl bg-surface-alt border border-border p-8 text-center">
            <h3 className="text-xl font-semibold">Don't see the right role?</h3>
            <p className="mt-2 text-muted-foreground">Send your CV to hr@mahaveerpower.com — we'll be in touch when a match opens.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function ApplyDialog({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.from("job_applications").insert({
      career_id: job.id,
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || "") || null,
      resume_url: String(fd.get("resume_url") || "") || null,
      cover_letter: String(fd.get("cover_letter") || "") || null,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Application submitted");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-navy-deep hover:bg-navy text-white whitespace-nowrap">Apply Now</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Apply — {job.title}</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div><Label>Name</Label><Input name="name" required /></div>
          <div><Label>Email</Label><Input name="email" type="email" required /></div>
          <div><Label>Phone</Label><Input name="phone" type="tel" /></div>
          <div><Label>Resume URL</Label><Input name="resume_url" placeholder="Link to your CV (Drive / Dropbox)" /></div>
          <div><Label>Cover letter</Label><Textarea name="cover_letter" rows={4} /></div>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
