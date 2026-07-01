import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logoAsset from "@/assets/logo.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="container-page py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Mahaveer Power Solutions" className="h-12 w-12 rounded-full ring-1 ring-white/10" />
            <div>
              <div className="font-display font-bold">MAHAVEER</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">Power Solutions</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/65 leading-relaxed">
            Renewable energy infrastructure and EPC execution across utility-scale solar, wind and high-voltage transmission.
          </p>
        </div>

        <FooterCol title="Company" links={[
          ["About", "/about"],
          ["Leadership", "/about#leadership"],
          ["Certifications", "/about#certifications"],
          ["Careers", "/careers"],
          ["Blog", "/blog"],
        ]} />

        <FooterCol title="Capabilities" links={[
          ["EPC Contracting", "/services/epc-contracting"],
          ["Utility-Scale Solar", "/services/utility-scale-solar"],
          ["Wind Energy", "/services/wind-energy"],
          ["Transmission Lines", "/services/transmission-lines"],
          ["Substations", "/services/substations"],
          ["ROW & Land Acquisition", "/services/row-liaisoning"],
        ]} />

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.15em] text-white/80">Contact</div>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gold" /> 6, NEHRUNAGAR, POKARAN, DIST. – JAISALMER (RAJ.) 345021</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> +91 829 090 9030</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> mahaveerpower18@gmail.com</li>
          </ul>
          <Link to="/contact" className="mt-6 inline-flex items-center rounded-md bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground hover:brightness-95">
            Request a Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <div>© {new Date().getFullYear()} Mahaveer Power Solutions. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link to="/faqs" className="hover:text-white">FAQs</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-sm font-semibold uppercase tracking-[0.15em] text-white/80">{title}</div>
      <ul className="mt-5 space-y-3 text-sm text-white/70">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="hover:text-white">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
