import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/terms")({
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <section className="py-20">
        <div className="container-page max-w-3xl text-muted-foreground leading-relaxed space-y-4">
          <p>By accessing this website you agree to these terms. Content on this site is provided for informational purposes about Mahaveer Power Solutions and does not constitute a contractual offer.</p>
          <p>All trademarks and content are the property of Mahaveer Power Solutions unless stated otherwise. Reproduction requires written consent.</p>
        </div>
      </section>
    </>
  ),
});
