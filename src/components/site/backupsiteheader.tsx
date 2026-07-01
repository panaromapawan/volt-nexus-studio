import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logoAsset from "@/assets/logo.png.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/clients", label: "Clients" },
  { to: "/careers", label: "Careers" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-deep text-navy-foreground">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <img src={logoAsset.url} alt="Mahaveer Power Solutions" className="h-11 w-11 rounded-full object-cover ring-1 ring-white/10" />
          <div className="leading-tight min-w-0">
            <div className="font-display font-bold text-[15px] tracking-wide truncate">MAHAVEER POWER SOLUTIONS</div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">Renewable Energy Infrastructure</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
              activeProps={{ className: "rounded-md px-3 py-2 text-sm font-semibold text-gold bg-white/5" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+91" className="flex items-center gap-2 text-xs text-white/70 hover:text-white">
            <Phone className="h-3.5 w-3.5" /> +91 000 000 0000
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground hover:brightness-95"
          >
            Request Quote
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-navy-deep">
          <nav className="container-page grid gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-white/85 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-gold px-4 py-3 text-sm font-semibold text-gold-foreground"
            >
              Request Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
