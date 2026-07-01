import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Award, Target, Users, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Mahaveer Power Solutions — Renewable EPC" },
      { name: "description", content: "Renewable energy infrastructure and EPC company delivering utility-scale solar, wind and high-voltage transmission across India." },
    ],
  }),
});

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Powering India's renewable transition with engineering rigor." description="Mahaveer Power Solutions is a renewable energy infrastructure and EPC company executing utility-scale solar, wind and high-voltage transmission projects for developers, utilities and government agencies." />

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">A team of engineers building at grid scale.</h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-muted-foreground leading-relaxed">
            <p>Founded to serve the fast-growing renewable and transmission infrastructure sector in India, Mahaveer Power Solutions combines deep field experience with disciplined project management to deliver complex EPC scopes on schedule and to standard.</p>
            <p>Our multi-disciplinary teams take responsibility for every phase of execution — from ROW liaisoning and land acquisition through substation commissioning and long-term operation &amp; maintenance.</p>
          </div>
        </div>
      </section>

      <section className="bg-surface-alt py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, t: "Mission", d: "Deliver renewable and transmission infrastructure that meets the highest engineering, safety and schedule standards." },
            { icon: Award, t: "Vision", d: "Be India's most trusted EPC partner for utility-scale renewable and grid infrastructure." },
            { icon: ShieldCheck, t: "Values", d: "Safety, integrity, engineering excellence and long-term partnership with every client." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-deep text-gold"><Icon className="h-5 w-5" /></div>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="leadership" className="py-20">
        <div className="container-page">
          <span className="eyebrow">Leadership</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Experienced engineering leadership.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-6">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-navy-deep to-navy" />
                <div className="mt-4 font-semibold">Leadership Member</div>
                <div className="text-sm text-muted-foreground">Managing Director</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="bg-surface-alt py-20">
        <div className="container-page">
          <span className="eyebrow">Certifications</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Certified to international standards.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018", "MSME Registered"].map((c) => (
              <div key={c} className="rounded-xl border border-border bg-card p-6 flex items-center gap-3">
                <Award className="h-5 w-5 text-gold" />
                <span className="font-medium">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
