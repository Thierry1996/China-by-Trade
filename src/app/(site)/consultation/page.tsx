import { Calendar, CheckCircle2, Clock, Globe } from "lucide-react";
import { ConsultationForm } from "@/components/forms/consultation-form";

export const metadata = {
  title: "Book a Consultation",
  description:
    "Free 30-minute sourcing consultation with a CBT agent in Guangzhou. Tell us what you need to import and we will scope it on the call.",
};

const HIGHLIGHTS = [
  { icon: Clock, label: "30 minutes", desc: "Free strategy call — no obligation." },
  { icon: Globe, label: "Any market", desc: "Africa, Europe, South America." },
  { icon: Calendar, label: "Within 24 hours", desc: "We respond same business day." },
  { icon: CheckCircle2, label: "No upsell", desc: "Real sourcing advice, no fluff." },
];

export default function ConsultationPage() {
  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-6xl grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
              Free Consultation
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Tell us what you want to <span className="gradient-text">source from China</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Submit the brief and a Guangzhou-based agent will reach out within 24 hours
              with supplier options, indicative pricing, and a sourcing roadmap.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <Icon size={20} className="text-primary mb-3" />
                  <div className="font-display font-semibold">{label}</div>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-display text-sm font-semibold mb-3 uppercase tracking-widest text-foreground/80">
                Prefer to schedule directly?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                We host calls via Google Meet, Zoom, or WhatsApp video. Pick what works.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Google Meet", "Zoom", "Calendly", "WhatsApp"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ConsultationForm />
        </div>
      </section>
    </div>
  );
}
