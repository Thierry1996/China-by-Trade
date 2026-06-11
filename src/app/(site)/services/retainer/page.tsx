import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "Retainer Plans" };

const PLANS = [
  {
    name: "Bronze",
    price: 499,
    blurb: "For first-time importers running a single product line.",
    features: ["1 active project", "Email support", "Monthly QC report", "Basic supplier vetting"],
  },
  {
    name: "Silver",
    price: 1499,
    blurb: "Growing brands sourcing across categories.",
    features: ["3 active projects", "Priority email + chat", "Bi-weekly QC", "Negotiation support", "Factory audits"],
    popular: false,
  },
  {
    name: "Gold",
    price: 3499,
    blurb: "Established importers running continuous operations.",
    features: ["10 active projects", "Dedicated agent", "Weekly QC", "Logistics coordination", "Trade finance intro"],
    popular: true,
  },
  {
    name: "Platinum",
    price: 7999,
    blurb: "Multi-category buyers operating at scale.",
    features: ["Unlimited projects", "Senior account team", "On-demand QC", "Full supply-chain rep", "Quarterly business review"],
  },
  {
    name: "Enterprise",
    price: null,
    blurb: "Custom contracts for multinationals and groups.",
    features: ["Custom SLAs", "Multi-region ops", "Dedicated office capacity", "Custom integrations", "Executive sponsor"],
  },
];

export default function RetainerPage() {
  return (
    <div className="pb-24">
      <section className="py-24">
        <div className="container max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Retainer Subscriptions
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            Pricing built for <span className="gradient-text">long-term sourcing</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Monthly retainer plans — cancel anytime. Billed via Stripe in USD, EUR, or local
            equivalent.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl border p-6 ${
                  p.popular
                    ? "border-primary/50 bg-primary/5 neon-border"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-primary text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <div className="mt-4 mb-2">
                  {p.price ? (
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-3xl font-bold gradient-text">
                        ${p.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted-foreground">/mo</span>
                    </div>
                  ) : (
                    <div className="font-display text-3xl font-bold gradient-text">
                      Custom
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-6 min-h-[3rem]">{p.blurb}</p>
                <ul className="space-y-2 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs">
                      <Check size={14} className="text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={p.popular ? "default" : "outline"}
                  size="sm"
                  asChild
                >
                  <Link href="/consultation">{p.price ? "Choose plan" : "Contact us"}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
