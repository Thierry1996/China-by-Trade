import Link from "next/link";
import { Search, ShieldCheck, Handshake, Ship, Repeat } from "lucide-react";

const SERVICES = [
  {
    icon: Search,
    title: "Product Sourcing",
    desc: "Supplier discovery, verification, negotiation, and factory audits across every category we serve.",
    href: "/services/sourcing",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Pre-production, mid-production, final, and container-loading inspections by certified QC engineers.",
    href: "/services/quality",
  },
  {
    icon: Handshake,
    title: "Supply Chain Representation",
    desc: "We act as your sourcing office in China — factory communication, vendor management, procurement.",
    href: "/services/supply-chain",
  },
  {
    icon: Ship,
    title: "Logistics Management",
    desc: "Ocean, air, rail, and courier shipping with full customs clearance to Africa, Europe, and South America.",
    href: "/services/logistics",
  },
  {
    icon: Repeat,
    title: "Retainer Subscriptions",
    desc: "Bronze to Enterprise monthly plans for continuous sourcing, QC, and supply-chain support.",
    href: "/services/retainer",
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            How We Help
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Full-stack <span className="gradient-text">sourcing operations</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ icon: Icon, title, desc, href }) => (
            <Link
              key={title}
              href={href}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-primary/40 transition-all overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 size-32 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="size-14 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                <Icon size={24} className="text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <div className="mt-6 text-sm font-medium text-primary opacity-70 group-hover:opacity-100 transition-opacity">
                Learn more →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
