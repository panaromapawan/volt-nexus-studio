import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";

const LOGO = "/logo.png";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/clients", label: "Clients" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

function TopBar() {
  return (
    <div className="hidden lg:flex items-center justify-between h-9 px-8 bg-[#06162B] border-b border-white/5 text-white/60 text-xs font-medium">
      <div className="flex items-center gap-6">
        <a
          href="tel:+918290909030"
          className="flex items-center gap-1.5 hover:text-[#FDBA2D] transition-colors"
        >
          <Phone className="h-3.5 w-3.5" />
          +91 8290909030
        </a>
        <a
          href="mailto:info@mahaveerpower.com"
          className="flex items-center gap-1.5 hover:text-[#FDBA2D] transition-colors"
        >
          <Mail className="h-3.5 w-3.5" />
          info@mahaveerpower.com
        </a>
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          Rajasthan, India
        </span>
      </div>
      <a
        href="https://linkedin.com/company/mahaveer-power-solutions"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#FDBA2D] transition-colors"
      >
        LinkedIn
      </a>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handlePopState = () => setOpen(false);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar – contact info, only on desktop */}
      <TopBar />

      {/* Main header bar */}
      <div className="bg-[#07172C] border-b border-white/5">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center px-8">
          {/* Logo + company name (now without tagline) */}
          <Link
            to="/"
            className="flex items-center gap-3 w-[420px] shrink-0"
          >
            <img
              src={LOGO}
              alt="Mahaveer Power Solutions"
              width={64}
              height={64}
              loading="eager"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <h1 className="font-display text-[17px] font-extrabold text-white whitespace-nowrap leading-tight">
              MAHAVEER POWER SOLUTIONS
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden flex-1 items-center justify-center gap-6 xl:gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{
                  className:
                    "relative px-1 py-2 text-[15px] font-semibold text-[#FDBA2D] transition-colors duration-200",
                  "aria-current": "page",
                }}
                inactiveProps={{
                  className:
                    "relative px-1 py-2 text-[15px] font-semibold text-white/80 transition-colors duration-200 hover:text-white",
                }}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-[#FDBA2D] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </Link>
            ))}
          </nav>

          {/* Client Portal Button */}
          <div className="hidden shrink-0 lg:block">
            <Link
              to="/client-portal"
              className="rounded-lg border border-[#FDBA2D] text-[#FDBA2D] px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-all duration-300 hover:bg-[#FDBA2D] hover:text-[#07172C]"
            >
              Client Portal
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            open ? "max-h-[800px]" : "max-h-0"
          }`}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="border-t border-white/10 bg-[#07172C]">
            <nav className="grid gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeProps={{
                    className:
                      "rounded-md px-4 py-3 text-sm font-medium bg-white/5 text-[#FDBA2D]",
                    "aria-current": "page",
                  }}
                  inactiveProps={{
                    className:
                      "rounded-md px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white",
                  }}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                to="/client-portal"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-lg border border-[#FDBA2D] px-4 py-3 text-center text-sm font-bold text-[#FDBA2D]"
              >
                Client Portal
              </Link>

              {/* Mobile contact info */}
              <div className="mt-5 space-y-2 text-center text-xs text-white/60">
                <a
                  href="tel:+918290909030"
                  className="flex items-center justify-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  +91 8290909030
                </a>
                <a
                  href="mailto:info@mahaveerpower.com"
                  className="flex items-center justify-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  info@mahaveerpower.com
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}