import { ServicesGrid } from "@/components/home/services-grid";
import { CTA } from "@/components/home/cta";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <section className="py-24">
        <div className="container max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Services
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Everything you need to <span className="gradient-text">import from China</span>.
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
            From the first sample to the final container, CBT runs the entire
            sourcing operation. Pick a service, or hire us on retainer for
            continuous coverage.
          </p>
        </div>
      </section>
      <ServicesGrid />
      <CTA />
    </>
  );
}
