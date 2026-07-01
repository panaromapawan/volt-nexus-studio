import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Mahaveer Power Solutions" },
      { name: "description", content: "Talk to our engineering team about your renewable, transmission or substation project." },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build your next project." description="Share your scope and our team will follow up within one business day." />

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <ContactItem icon={MapPin} label="Head Office" value="Rajasthan, India" />
            <ContactItem icon={Phone} label="Phone" value="+91 000 000 0000" href="tel:+91" />
            <ContactItem icon={Mail} label="Email" value="info@mahaveerpower.in" href="mailto:info@mahaveerpower.in" />
            <ContactItem icon={MessageSquare} label="WhatsApp" value="+91 000 000 0000" />
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-2xl border border-border bg-card p-8 grid gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Company" name="company" />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
              </div>
              <Field label="Project type / scope" name="scope" />
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea name="message" rows={5} required className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-navy-deep" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:brightness-95">
                Send message
              </button>
              {sent && <p className="text-sm text-navy-deep">Thanks — we'll get back to you shortly.</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-deep text-gold"><Icon className="h-5 w-5" /></div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</div>
        <div className="mt-1 font-semibold text-navy-deep">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={name}>{label}{required && <span className="text-destructive"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-navy-deep" />
    </div>
  );
}
