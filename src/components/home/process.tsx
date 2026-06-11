const STEPS = [
  {
    n: "01",
    title: "Tell Us What You Need",
    desc: "Submit an RFQ or book a consultation. We capture specs, MOQ, target price, and timelines.",
  },
  {
    n: "02",
    title: "We Match Suppliers",
    desc: "Our agents identify 3–5 verified factories, audit them, and present a shortlist with quotes.",
  },
  {
    n: "03",
    title: "Negotiate & Sample",
    desc: "We negotiate price, MOQ, and lead time. Samples are inspected and shipped to you for approval.",
  },
  {
    n: "04",
    title: "Production & Quality",
    desc: "Pre-production, mid-production, and final QC inspections by our QA engineers on the ground.",
  },
  {
    n: "05",
    title: "Ship & Track",
    desc: "Freight forwarding, customs clearance, and real-time tracking until goods land at your door.",
  },
];

export function Process() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Our Process
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            From inquiry to <span className="gradient-text">your warehouse</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-5 relative">
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          {STEPS.map((s) => (
            <div key={s.n} className="relative">
              <div className="size-16 rounded-2xl bg-background border border-primary/30 flex items-center justify-center mx-auto mb-5 font-display text-lg font-bold text-primary neon-border">
                {s.n}
              </div>
              <h3 className="font-display text-base font-semibold text-center mb-2">
                {s.title}
              </h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
