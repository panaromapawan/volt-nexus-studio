import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sun, Wind, Zap, TowerControl, Landmark, Wrench, ShieldCheck, Cog, Users, Award } from "lucide-react";
import heroAsset from "@/assets/hero.png.asset.json";

export const Route = createFileRoute("/backupindex")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Mahaveer Power Solutions — Utility-Scale Renewable Energy EPC" },
      { name: "description", content: "Engineering, procurement and construction for utility-scale solar, wind, transmission lines and substations across India." },
    ],
  }),
});

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Expertise />
      <WhyChooseUs />
      <Industries />
      <StatsBand />
      <ProjectsPreview />
      <Testimonials />
      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-background pt-8 pb-16">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-deep text-white shadow-[0_30px_80px_-40px_rgba(15,25,60,0.55)]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `url(${heroAsset.url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" aria-hidden />
          <div className="relative grid gap-10 px-6 py-16 md:px-14 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-gold">EPC · Transmission · Renewables</span>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] md:text-6xl">
                India's Trusted Renewable Infrastructure Partner <span className="text-gold">clean-energy grid.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base text-white/75 md:text-lg leading-relaxed">
                Utility-scale solar parks, wind infrastructure, 220kV &amp; 400kV transmission lines, substations and grid connectivity — engineered, procured and executed end-to-end by Mahaveer Power Solutions.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-gold-foreground hover:brightness-95">
                  Request a Proposal <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">
                  View Projects
                </Link>
              </div>
              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70 sm:grid-cols-4">
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> ISO 9001 &amp; 14001</li>
                <li className="flex items-center gap-2"><TowerControl className="h-4 w-4 text-gold" /> 400kV Capable</li>
                <li className="flex items-center gap-2"><Cog className="h-4 w-4 text-gold" /> EPC Turnkey</li>
                <li className="flex items-center gap-2"><Award className="h-4 w-4 text-gold" /> 15+ Years</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CLIENTS = ["Tata Power Solar", "Adani Green", "Sterlite Power", "ACME Solar", "Datta Power Infra", "Man Structurals", "Karnimata Construction"];

function TrustBar() {
  return (
    <section className="border-y border-border bg-surface-alt">
      <div className="container-page py-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Trusted by leading developers &amp; utilities</div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-navy/70">
            {CLIENTS.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="eyebrow">About Mahaveer</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Engineering renewable infrastructure at utility scale.</h2>
        </div>
        <div className="lg:col-span-7 text-muted-foreground leading-relaxed space-y-5 text-[15px]">
          <p>
            Mahaveer Power Solutions is a renewable energy infrastructure and EPC company delivering large-format solar parks, wind projects and high-voltage transmission systems for developers, utilities and government agencies across India.
          </p>
          <p>
            From ROW liaisoning and land acquisition through substation commissioning and long-term O&amp;M, our multi-disciplinary teams take responsibility for every phase of execution — safely, on schedule and to the highest engineering standards.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4 sm:grid-cols-4">
            {[["500+", "MW Executed"], ["220/400", "kV Capable"], ["15+", "Years Experience"], ["50+", "Projects"]].map(([k, v]) => (
              <div key={v}>
                <div className="font-display text-2xl font-bold text-navy-deep">{k}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const EXPERTISE = [
  { icon: Sun, title: "Utility-Scale Solar", desc: "Ground-mount solar parks, tracker systems, module mounting structures and BoS execution." },
  { icon: Wind, title: "Wind Infrastructure", desc: "Foundations, WTG erection support, internal roads and evacuation infrastructure." },
  { icon: TowerControl, title: "Transmission Lines", desc: "220kV & 400kV overhead line construction, stringing, tower erection and testing." },
  { icon: Zap, title: "Substations", desc: "AIS & GIS substations, switchyards, protection systems and grid interconnection." },
  { icon: Landmark, title: "ROW & Land Acquisition", desc: "Route surveys, ROW liaisoning, statutory clearances and land aggregation." },
  { icon: Wrench, title: "O&M Services", desc: "Long-term operation, maintenance and performance guarantee contracts." },
];

function Expertise() {
  return (
    <section id="expertise" className="bg-surface-alt py-24">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Capabilities</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">End-to-end EPC across the renewable value chain.</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-deep hover:text-gold">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-2xl border border-border bg-card p-7 shadow-[0_1px_2px_rgba(15,25,60,0.04)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(15,25,60,0.35)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-gold">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy-deep/60 group-hover:text-gold">
                Learn more <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    { t: "Engineering Excellence", d: "In-house design, project management and QA/QC teams delivering to IS/IEC standards." },
    { t: "Safety First", d: "Zero-harm culture with documented HSE systems on every site." },
    { t: "Schedule Certainty", d: "Proven execution across multi-crore turnkey projects on demanding timelines." },
    { t: "Local Presence", d: "Rajasthan-headquartered with deep regional and pan-India delivery capability." },
  ];
  return (
    <section className="py-24">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">Why Mahaveer</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Trusted for utility-scale execution.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Developers, EPC majors and utilities choose Mahaveer for our disciplined project management, engineering depth and ability to deliver complex infrastructure on schedule.
          </p>
        </div>
        <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
          {items.map(({ t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 text-gold"><ShieldCheck className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const list = ["Utilities & Discoms", "Renewable IPPs", "EPC Majors", "Infrastructure Developers", "Government Agencies", "Industrial Captive"];
  return (
    <section className="bg-surface-blue py-24">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Industries We Serve</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Partnering with those powering the transition.</h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => (
            <div key={x} className="rounded-xl border border-border bg-card px-6 py-5 flex items-center gap-3">
              <Users className="h-5 w-5 text-gold" />
              <span className="font-medium">{x}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  const stats = [["500+", "MW Delivered"], ["1,200+", "km T-Lines"], ["40+", "Substations"], ["15+", "States Covered"]];
  return (
    <section className="bg-navy-deep text-white py-16">
      <div className="container-page grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={v} className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold text-gold">{k}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/70">{v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SAMPLE_PROJECTS = [
  { name: "500 kW Solar Plant", client: "Jaisalmer", type: "Utility-Scale Solar", status: "Commissioned" },
  { name: "220kV Transmission Line", client: "Rajasthan", type: "Transmission", status: "Commissioned" },
  { name: "132/33 kV Substation", client: "Barmer", type: "Substation", status: "In Progress" },
];

function ProjectsPreview() {
  return (
    <section className="py-24">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="eyebrow">Selected Projects</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Proof in the field.</h2>
          </div>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-deep hover:text-gold">
            View portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SAMPLE_PROJECTS.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[4/3] bg-gradient-to-br from-navy-deep to-navy" />
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-gold font-semibold">{p.type}</div>
                <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                <div className="mt-1 text-sm text-muted-foreground">{p.client} · {p.status}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { q: "Mahaveer delivered our transmission scope with exceptional discipline and safety on a challenging timeline.", a: "Project Director, Renewable IPP" },
    { q: "Their engineering team's grasp of substation execution set them apart from other EPC partners we've worked with.", a: "VP Projects, Utility" },
  ];
  return (
    <section className="bg-surface-alt py-24">
      <div className="container-page grid gap-8 lg:grid-cols-2">
        {quotes.map((t, i) => (
          <blockquote key={i} className="rounded-2xl bg-card border border-border p-8">
            <div className="text-gold text-4xl leading-none font-display">"</div>
            <p className="mt-3 text-lg text-navy-deep leading-relaxed">{t.q}</p>
            <footer className="mt-6 text-sm text-muted-foreground">— {t.a}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="rounded-3xl bg-navy-deep px-8 py-16 md:px-16 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Ready to build with a proven EPC partner?</h2>
            <p className="mt-3 text-white/70 max-w-xl">Talk to our engineering team about your solar, wind or transmission project.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground hover:brightness-95 whitespace-nowrap">
            Request a Proposal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
