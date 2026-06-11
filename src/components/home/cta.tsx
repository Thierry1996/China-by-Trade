import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="relative rounded-3xl overflow-hidden border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-violet-500/10 p-12 md:p-20">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative max-w-3xl">
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Ready to source <span className="gradient-text">smarter</span>?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Book a free 30-minute consultation. We'll review your sourcing needs,
              identify cost-saving opportunities, and map out a shipping plan to your
              country — no commitment required.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="xl" asChild>
                <Link href="/consultation">
                  Book Free Consultation <ArrowRight size={18} />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="/contact">Talk to an Agent</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
