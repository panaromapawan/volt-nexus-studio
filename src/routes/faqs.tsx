import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  { q: "What kind of projects does Mahaveer Power Solutions execute?", a: "Utility-scale solar, wind BoP, 220kV/400kV transmission lines, substations and HT electrical works — end-to-end EPC across the renewable and grid value chain." },
  { q: "Do you work outside Rajasthan?", a: "Yes. While headquartered in Rajasthan, we execute projects pan-India for developers, EPC majors and utilities." },
  { q: "Are you a residential solar installer?", a: "No. Mahaveer Power Solutions is a renewable infrastructure and EPC contractor. Our clients are developers, utilities and government agencies." },
  { q: "What certifications do you hold?", a: "ISO 9001:2015 (Quality), ISO 14001:2015 (Environment) and ISO 45001:2018 (H&S), among others." },
  { q: "How do I request a quote?", a: "Reach out via our contact page or email info@mahaveerpower.in with your scope and location. Our team responds within one business day." },
  { q: "Do you offer long-term O&M?", a: "Yes. We provide long-term operation, maintenance and performance-guarantee services on projects we execute and third-party assets." },
];

export const Route = createFileRoute("/faqs")({
  component: FaqsPage,
  head: () => ({
    meta: [
      { title: "FAQs — Mahaveer Power Solutions" },
      { name: "description", content: "Frequently asked questions about Mahaveer Power Solutions' EPC and renewable infrastructure services." },
    ],
  }),
});

function FaqsPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions we hear from clients." />
      <section className="py-20">
        <div className="container-page max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
