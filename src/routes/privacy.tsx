import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacy")({
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="py-20">
        <div className="container-page prose prose-slate max-w-3xl text-muted-foreground leading-relaxed space-y-4">
          <p>Mahaveer Power Solutions ("we", "our") respects your privacy. This policy explains what information we collect on this website and how it is used.</p>
          <h2 className="text-navy-deep font-bold text-xl">Information we collect</h2>
          <p>We collect only the information you voluntarily share through our contact and career forms — name, email, phone, company, and message.</p>
          <h2 className="text-navy-deep font-bold text-xl">How we use it</h2>
          <p>To respond to your enquiry, evaluate applications and improve our services. We do not sell your data.</p>
          <h2 className="text-navy-deep font-bold text-xl">Contact</h2>
          <p>Reach us at info@mahaveerpower.in for any privacy request.</p>
        </div>
      </section>
    </>
  ),
});
