import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description?: string; children?: ReactNode }) {
  return (
    <section className="bg-background pt-8 pb-14">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-deep text-white px-8 py-16 md:px-14 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_60%)]" aria-hidden />
          <div className="relative max-w-3xl">
            {eyebrow && <span className="eyebrow text-gold">{eyebrow}</span>}
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold leading-[1.05]">{title}</h1>
            {description && <p className="mt-5 text-white/75 text-lg max-w-2xl">{description}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
