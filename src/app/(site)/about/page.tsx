import { Globe, Target, Users, Award } from "lucide-react";

export const metadata = { title: "About Us" };

const VALUES = [
  {
    icon: Globe,
    title: "Global by design",
    desc: "Three target continents, dozens of currencies, multilingual ops. We meet you where you are.",
  },
  {
    icon: Target,
    title: "Quality first",
    desc: "Every supplier in our network is audited. Every order is inspected. Zero shortcuts.",
  },
  {
    icon: Users,
    title: "Foreign-owned, local presence",
    desc: "Our HQ is in Guangzhou — the heart of Chinese manufacturing — with eyes on every factory floor.",
  },
  {
    icon: Award,
    title: "Built on trust",
    desc: "Transparent pricing. Verified factories. Documented inspections. Receipts for everything.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="py-24">
        <div className="container max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            About China By Trade
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Sourcing without <span className="gradient-text">borders.</span>
          </h1>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            CBT is a foreign-owned B2B sourcing company headquartered in Guangzhou,
            China. We were built to solve a specific problem: international buyers
            burned by unreliable suppliers, unclear pricing, and shipments that never
            arrive — or arrive defective.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            We give buyers in Africa, Europe, and South America a dedicated team on
            the ground in China. We find the factory, audit it, negotiate the deal,
            inspect every container, and put it on a ship to your port.
          </p>
        </div>
      </section>

      <section className="py-16 border-t border-white/10">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <Icon size={24} className="text-primary mb-4" />
                <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
            Where we operate
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { region: "Africa", note: "Nigeria, Kenya, Ghana, South Africa, Egypt" },
              { region: "Europe", note: "UK, Germany, France, Spain, Italy, Poland" },
              { region: "South America", note: "Brazil, Argentina, Colombia, Chile, Peru" },
            ].map((r) => (
              <div
                key={r.region}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-display text-xl font-semibold gradient-text">
                  {r.region}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">{r.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
