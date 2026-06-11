import { Quote, ShieldCheck } from "lucide-react";
import { StarRating } from "./star-rating";

interface Testimonial {
  name: string;
  company: string;
  country: string;
  quote: string;
  rating: number;
  verified?: boolean;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Carlos Mendoza",
    company: "Mendoza Imports",
    country: "Mexico",
    quote: "From RFQ to factory floor in 11 days. Best sourcing partner we've used.",
    rating: 5,
    verified: true,
  },
  {
    name: "Aisha Bello",
    company: "Aisha Modern Living",
    country: "Nigeria",
    quote: "They audited four factories before recommending one. That's diligence.",
    rating: 5,
    verified: true,
  },
  {
    name: "Lukas Becker",
    company: "Becker Sport GmbH",
    country: "Germany",
    quote: "Fitness wear arrived in Hamburg with zero defects. Repeat order placed.",
    rating: 5,
    verified: true,
  },
  {
    name: "Priya Singh",
    company: "Vela Solar Brazil",
    country: "Brazil",
    quote: "Solar inverters with full Anatel compliance. Painless customs.",
    rating: 4.5,
    verified: true,
  },
  {
    name: "Daniel Owusu",
    company: "Accra AgriCo",
    country: "Ghana",
    quote: "Walk-behind tractors that actually start. Parts catalog included. 10/10.",
    rating: 5,
    verified: true,
  },
  {
    name: "Élodie Garnier",
    company: "Boutique Paris",
    country: "France",
    quote: "Leather handbags my customers actually buy. CBT understood the brief.",
    rating: 5,
    verified: true,
  },
  {
    name: "James O'Reilly",
    company: "Dublin Kitchen Co.",
    country: "Ireland",
    quote: "Air fryers, CE-certified, on a pallet in Dublin in 6 weeks.",
    rating: 4.5,
    verified: false,
  },
  {
    name: "Sofia Rossi",
    company: "Rossi Linens",
    country: "Italy",
    quote: "Egyptian-cotton linens for our hotel chain. Inspection photos every week.",
    rating: 5,
    verified: true,
  },
  {
    name: "Andrés Pérez",
    company: "Perú Electrónica",
    country: "Peru",
    quote: "Mobile accessories at margins our distributor model finally works on.",
    rating: 5,
    verified: true,
  },
];

export function TextTestimonialsGrid() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Reviews
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Verified client feedback
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <article
              key={`${t.name}-${t.company}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 relative group hover:border-primary/30 transition-colors"
            >
              <Quote
                size={28}
                className="absolute top-5 right-5 text-primary/30"
              />
              <StarRating value={t.rating} />
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                "{t.quote}"
              </p>
              <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-display font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.company} · {t.country}
                  </div>
                </div>
                {t.verified && (
                  <span
                    title="Verified client"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  >
                    <ShieldCheck size={11} /> Verified
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
