import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import {
  MapPin,
  ShieldCheck,
  Award,
  Clock,
  Users,
  ChevronDown,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      {
        title:
          "Mahaveer Power Solutions | Utility‑Scale EPC & Compliance Leader",
      },
      {
        name: "description",
        content:
          "Complete grid interconnection and EPC, from design and procurement to ROW clearances and statutory compliance across India.",
      },
    ],
  }),
});

/* ------------------------------------------------------------------ */
/*  SCROLL REVEAL HOOK                                                */
/* ------------------------------------------------------------------ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.15, rootMargin: "50px" }
    );

    if (ref.current) {
      const elements = ref.current.querySelectorAll(".reveal");
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ------------------------------------------------------------------ */
/*  HOME PAGE                                                         */
/* ------------------------------------------------------------------ */
function HomePage() {
  const pageRef = useScrollReveal();

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F4F6F8] font-sans text-[#07172C] selection:bg-[#FDBA2D] selection:text-[#07172C]"
    >
      {/* Inline critical animation styles – ideally move to global CSS */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee {
          animation: marquee 30s linear infinite;
        }
        .marquee:hover {
          animation-play-state: paused;
        }
        .reveal.revealed {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
      <main>
        <Hero />
        <ClientsMarquee />
        <AboutSection />
        <ExpertiseSection />
        <ImpactSection />
        <WhyChooseUsSection />
        <CertificationsSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO (adjusted for sticky global header)                          */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100svh-6rem)] flex items-center bg-[#07172C] overflow-hidden pt-24">
      <img
        src="/hero.png"
        alt="Mahaveer Power Solutions grid infrastructure project"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Layered cinematic fade */}
      <div className="absolute inset-0 z-10">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: "url('/backgrounds/footer-blueprint-overlay.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "400px",
            mixBlendMode: "overlay",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#07172C_70%)] opacity-50" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#F4F6F8] via-[#07172C]/20 to-transparent" />
      </div>

      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-4 lg:px-8 flex items-center justify-center">
        <div className="max-w-5xl w-full bg-[#07172C]/45 backdrop-blur-[22px] rounded-3xl border border-white/[0.08] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.6)] p-8 md:p-16 text-center">
          <p className="text-[#FDBA2D] text-[11px] md:text-xs tracking-[0.2em] font-bold uppercase mb-5">
            India’s Trusted Utility Infrastructure EPC Partner
          </p>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white leading-[0.95] tracking-tight mb-8 uppercase">
            Engineering India's<br className="md:hidden" /> Power Infrastructure
          </h1>

          <ul className="flex flex-wrap justify-center gap-3 md:gap-6 text-white/70 text-sm md:text-base font-medium mb-10">
            <li>Utility‑Scale Solar EPC</li>
            <li className="hidden md:block text-white/20">•</li>
            <li>Transmission Infrastructure</li>
            <li className="hidden md:block text-white/20">•</li>
            <li>AIS &amp; GIS Substations</li>
            <li className="hidden md:block text-white/20">•</li>
            <li>ROW Liaisoning</li>
            <li className="hidden md:block text-white/20">•</li>
            <li>Grid Connectivity</li>
          </ul>

          {/* Statistics */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-base md:text-lg font-bold text-[#FDBA2D] tracking-wide mb-10">
            <span>500+ MW Delivered</span>
            <span className="text-white/20 w-px h-5 bg-white/20 mx-2" aria-hidden="true" />
            <span>1,200+ KM T‑Lines</span>
            <span className="text-white/20 w-px h-5 bg-white/20 mx-2" aria-hidden="true" />
            <span>40+ Substations</span>
            <span className="text-white/20 w-px h-5 bg-white/20 mx-2" aria-hidden="true" />
            <span>15+ States</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="bg-[#FDBA2D] text-[#07172C] px-8 py-3.5 rounded font-black uppercase tracking-wider text-[11px] md:text-xs hover:bg-white hover:text-[#07172C] transition-colors shadow-lg"
              aria-label="Request a proposal for turnkey EPC projects"
            >
              Request a Turnkey Proposal
            </Link>
            <Link
              to="/projects"
              className="bg-transparent border border-white/20 text-white px-8 py-3.5 rounded font-bold uppercase tracking-wider text-[11px] md:text-xs hover:bg-white/10 transition-colors"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CLIENTS MARQUEE                                                   */
/* ------------------------------------------------------------------ */
function ClientsMarquee() {
  const logos = Array.from({ length: 14 }, (_, i) => `/clients/${i + 1}.svg`);

  return (
    <section className="bg-white border-b border-slate-200 py-8 overflow-hidden reveal opacity-0 translate-y-4 transition-all duration-700">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8">
        <h4 className="text-[10px] font-black text-[#07172C]/50 uppercase tracking-[0.2em] mb-6 text-center">
          Trusted by Leading National Utilities &amp; Developers
        </h4>
        <div className="relative w-full overflow-hidden">
          <div className="marquee flex gap-16 items-center w-max">
            {[...logos, ...logos].map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Client logo ${idx % logos.length + 1}`}
                loading="lazy"
                className="h-9 md:h-10 xl:h-11 opacity-45 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT SECTION                                                     */
/* ------------------------------------------------------------------ */
function AboutSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F4F6F8] relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div
        className="absolute right-0 top-10 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: "url('/decorations/solar-lineart.png')", backgroundSize: "contain", backgroundRepeat: "no-repeat", width: "400px", height: "400px" }}
      />
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
            About Mahaveer
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-[#07172C] uppercase leading-tight mt-3 mb-6">
            Engineering India’s Energy Future
          </h2>
          <p className="text-sm md:text-base text-[#07172C]/70 leading-relaxed max-w-lg">
            Mahaveer Power Solutions is a premier EPC contractor delivering utility‑scale
            solar parks, high‑voltage transmission lines, substations, and grid‑interconnection
            projects across 15+ Indian states. With in‑house design, project management, and a
            zero‑harm HSE culture, we execute complex infrastructure on time and to the highest
            international standards.
          </p>
          <div className="mt-8 flex gap-6 text-xs font-bold text-[#07172C]/60 uppercase tracking-widest">
            <div><span className="text-[#FDBA2D] text-lg block">500+</span> MW Delivered</div>
            <div><span className="text-[#FDBA2D] text-lg block">15+</span> Years</div>
            <div><span className="text-[#FDBA2D] text-lg block">50+</span> Projects</div>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
          <img
            src="/projects/project-01.png"
            alt="Mahaveer power project in progress"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  EXPERTISE                                                         */
/* ------------------------------------------------------------------ */
function ExpertiseSection() {
  const services = [
    {
      title: "Utility‑Scale Solar EPC",
      desc: "Ground‑mount tracker parks, module mounting structures, civil/electrical works.",
      reveal: "In‑house design, P6 scheduling, O&M support.",
      img: "/service-solar.png",
    },
    {
      title: "Wind Infrastructure",
      desc: "Foundations, WTG erection support, evacuation infrastructure.",
      reveal: "Deep foundation engineering, seamless grid integration.",
      img: "/service-wind.png",
    },
    {
      title: "Transmission",
      desc: "220kV & 400kV overhead line construction, tower erection, stringing & testing.",
      reveal: "High‑voltage expertise, ROW liaisoning, zero‑harm QA/QC.",
      img: "/service-transmission.png",
    },
    {
      title: "Substations",
      desc: "AIS & GIS substations, switchyards, protection & grid interconnection.",
      reveal: "Turnkey execution up to 400kV, IEC/IS standards.",
      img: "/service-substation.png",
    },
    {
      title: "ROW Liaisoning",
      desc: "Route surveys, ROW clearances, statutory approvals, land aggregation.",
      reveal: "Proven track record, local presence, complete documentation.",
      img: "/service-row.png",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div
        className="absolute left-0 bottom-10 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: "url('/decorations/wind-lineart.png')", backgroundSize: "contain", backgroundRepeat: "no-repeat", width: "350px", height: "350px" }}
      />
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
            Our Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-[#07172C] tracking-tight uppercase leading-tight mt-3 mb-4">
            Engineering Excellence Across the Renewable Value Chain
          </h2>
          <p className="text-sm md:text-base font-medium text-[#07172C]/70">
            Turnkey delivery, validated performance guarantees, and full statutory compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((service, i) => (
            <div
              key={i}
              className="group relative bg-[#0D223F] rounded-xl border border-[#16365F] shadow-lg overflow-hidden hover:-translate-y-1.5 transition-transform duration-500 flex flex-col"
            >
              <div className="h-56 bg-[#07172C] overflow-hidden">
                <img
                  src={service.img}
                  alt={`${service.title} service`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-black text-white mb-2 uppercase tracking-wide">
                  {service.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-medium mb-4">
                  {service.desc}
                </p>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-[11px] font-bold text-[#FDBA2D] tracking-wide opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    {service.reveal}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  IMPACT / SELECTED PROJECTS                                        */
/* ------------------------------------------------------------------ */
function ImpactSection() {
  const projects = [
    {
      img: "/projects/project-01.png",
      title: "250kW Captive Solar Plant",
      client: "M/s. Jaisalmer Textiles",
      location: "Jaisalmer, Rajasthan",
      voltage: "415 V",
      capacity: "250 kW",
      completion: "2024",
      highlight: "Audited 3.9 Year ROI",
    },
    {
      img: "/projects/project-02.png",
      title: "142km 220kV Transmission Line",
      client: "Sterlite Power Transmission Ltd.",
      location: "Bikaner – Phalodi",
      voltage: "220 kV",
      capacity: "—",
      completion: "2023",
      highlight: "9‑Month Execution",
    },
    {
      img: "/projects/project-03.png",
      title: "2×25 MVA Substation",
      client: "State Utility",
      location: "Barmer, Rajasthan",
      voltage: "132/33 kV",
      capacity: "2×25 MVA",
      completion: "2025",
      highlight: "Zero‑Harm QA/QC",
    },
    {
      img: "/projects/project-04.png",
      title: "500 kW Solar Park",
      client: "Private Developer",
      location: "Jaisalmer",
      voltage: "415 V",
      capacity: "500 kW",
      completion: "2024",
      highlight: "Commissioned Ahead of Schedule",
    },
    {
      img: "/projects/project-05.png",
      title: "220kV Line Extension",
      client: "Adani Green",
      location: "Rajasthan",
      voltage: "220 kV",
      capacity: "—",
      completion: "2023",
      highlight: "On‑Time Delivery",
    },
    {
      img: "/projects/project-06.png",
      title: "33/11 kV Sub‑station",
      client: "Industrial Park",
      location: "Barmer",
      voltage: "33/11 kV",
      capacity: "2 Transformers",
      completion: "2024",
      highlight: "Full ROW Support",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#F4F6F8] relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div
        className="absolute right-0 bottom-10 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: "url('/decorations/substation-lineart.png')", backgroundSize: "contain", backgroundRepeat: "no-repeat", width: "350px", height: "350px" }}
      />
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
              Selected Projects
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-[#07172C] tracking-tight uppercase leading-tight mt-3 mb-3">
              Technical Field Validation
            </h2>
            <p className="text-sm md:text-base font-medium text-[#07172C]/70">
              Case studies with audited performance metrics and proven delivery timelines.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-[#07172C] font-bold text-sm hover:text-[#FDBA2D] transition-colors flex items-center gap-1"
          >
            View All Projects <span className="text-lg">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="aspect-video bg-[#07172C] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-sm font-black text-[#07172C] uppercase tracking-wide mb-3">
                  {p.title}
                </h3>
                <div className="space-y-2 text-xs font-medium text-[#07172C]/70 mb-4">
                  <p>
                    <span className="font-bold text-[#07172C]">Client:</span> {p.client}
                  </p>
                  <p className="flex items-center gap-1">
                    <MapPin size={10} className="text-[#FDBA2D]" /> {p.location}
                  </p>
                  <div className="flex gap-4">
                    <p><span className="font-bold text-[#07172C]">Voltage:</span> {p.voltage}</p>
                    <p><span className="font-bold text-[#07172C]">Capacity:</span> {p.capacity}</p>
                  </div>
                  <p><span className="font-bold text-[#07172C]">Completion:</span> {p.completion}</p>
                </div>
                <div className="mt-auto">
                  <span className="inline-block bg-[#07172C]/5 text-[#07172C] px-3 py-1.5 rounded text-[9px] font-black uppercase tracking-widest w-full text-center group-hover:bg-[#FDBA2D] transition-colors">
                    {p.highlight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  WHY CHOOSE US                                                     */
/* ------------------------------------------------------------------ */
function WhyChooseUsSection() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: "Safety First",
      desc: "Zero‑harm culture with documented HSE systems on every site.",
    },
    {
      icon: Clock,
      title: "On‑Time Delivery",
      desc: "Proven track record of completing projects ahead of schedule.",
    },
    {
      icon: Award,
      title: "Engineering Excellence",
      desc: "In‑house design, QA/QC, and project management to IS/IEC standards.",
    },
    {
      icon: Users,
      title: "Local Expertise",
      desc: "Deep regional presence, ROW liaisoning, and community engagement.",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
            Why Mahaveer
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-[#07172C] uppercase leading-tight mt-3 mb-4">
            Trusted for Utility‑Scale Execution
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-[#F4F6F8] rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-[#07172C] text-[#FDBA2D] rounded-lg mb-4">
                <Icon size={20} />
              </div>
              <h3 className="text-sm font-black text-[#07172C] uppercase tracking-wide mb-2">
                {title}
              </h3>
              <p className="text-xs text-[#07172C]/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CERTIFICATIONS                                                    */
/* ------------------------------------------------------------------ */
function CertificationsSection() {
  const certs = ["ISO 9001:2015", "ISO 14001:2015", "OHSAS 18001", "IEC Standards", "CEIG Approved"];

  return (
    <section className="py-16 bg-[#F4F6F8] relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-4xl font-black text-[#07172C] uppercase tracking-tight mb-10">
          Certifications &amp; Compliance
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {certs.map((c) => (
            <div
              key={c}
              className="bg-white border border-slate-200 rounded-lg px-6 py-3 text-xs font-bold text-[#07172C] uppercase tracking-widest shadow-sm"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  TESTIMONIALS                                                      */
/* ------------------------------------------------------------------ */
function TestimonialsSection() {
  // Replace with real data before production
  const people = [
    { img: "/testimonials/person1.png", name: "Person 1", company: "Company 1" },
    { img: "/testimonials/person2.png", name: "Person 2", company: "Company 2" },
    { img: "/testimonials/person3.png", name: "Person 3", company: "Company 3" },
    { img: "/testimonials/person4.png", name: "Person 4", company: "Company 4" },
    { img: "/testimonials/person5.png", name: "Person 5", company: "Company 5" },
  ];

  const quotes = [
    "Mahaveer delivered our transmission scope with exceptional discipline and safety.",
    "Their engineering depth and site management set them apart from other EPC partners.",
    "From ROW clearances to commissioning, every milestone was met ahead of schedule.",
    "A true turnkey partner — they handled all compliance and grid connectivity seamlessly.",
    "The team's commitment to HSE and quality is unmatched in the industry.",
  ];

  return (
    <section className="py-20 lg:py-24 bg-white relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
            Testimonials
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-[#07172C] tracking-tight uppercase leading-tight mt-3 mb-4">
            What Our Partners Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {people.map((person, i) => (
            <div
              key={i}
              className="bg-[#F4F6F8] rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="absolute top-3 right-3 text-[#07172C]/10 text-4xl font-serif">“</div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={person.img}
                  alt={person.name}
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold text-[#07172C]">{person.name}</div>
                  <div className="text-[11px] font-medium text-[#07172C]/50">
                    Manager, {person.company}
                  </div>
                </div>
              </div>
              <div className="flex mb-2 text-[#FDBA2D]">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-[#07172C]/70 leading-relaxed">“{quotes[i]}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                               */
/* ------------------------------------------------------------------ */
function FaqSection() {
  const faqs = [
    {
      q: "What scale of projects does Mahaveer handle?",
      a: "We execute utility‑scale solar parks (500 kW to 50 MW+), 220kV/400kV transmission lines spanning hundreds of kilometres, and AIS/GIS substations up to 400kV.",
    },
    {
      q: "Do you provide turnkey EPC services?",
      a: "Yes, we offer complete turnkey solutions — from land acquisition, design, procurement, and construction to commissioning and long‑term O&M.",
    },
    {
      q: "How do you ensure project timelines?",
      a: "Our in‑house PMO uses P6 scheduling, daily progress monitoring, and proactive risk management to deliver on or ahead of schedule.",
    },
    {
      q: "Are you certified for safety and quality?",
      a: "Absolutely. We are ISO 9001, ISO 14001, and OHSAS 18001 certified, with a zero‑harm culture embedded across all sites.",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#F4F6F8] relative reveal opacity-0 translate-y-4 transition-all duration-700">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <span className="text-[#FDBA2D] text-xs font-bold uppercase tracking-[0.2em]">
            FAQ
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-[#07172C] uppercase leading-tight mt-3 mb-4">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <summary className="flex items-center justify-between p-5 font-bold text-sm text-[#07172C] cursor-pointer hover:text-[#FDBA2D] transition-colors list-none">
                {faq.q}
                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 text-sm text-[#07172C]/70 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                               */
/* ------------------------------------------------------------------ */
function CtaSection() {
  return (
    <section className="bg-[#07172C] py-24 relative border-t border-[#16365F] overflow-hidden reveal opacity-0 translate-y-4 transition-all duration-700">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "url('/backgrounds/footer-blueprint-overlay.png')", backgroundSize: "cover" }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#FDBA2D]" />
      <div className="max-w-[1600px] mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight uppercase leading-tight mb-6 max-w-3xl">
          Ready to Build India’s Next Power Infrastructure Project?
        </h2>
        <Link
          to="/contact"
          className="bg-[#FDBA2D] text-[#07172C] hover:bg-white px-10 py-4 rounded font-black text-[11px] uppercase tracking-widest transition-all shadow-xl"
        >
          Discuss Your Project
        </Link>
      </div>
    </section>
  );
}