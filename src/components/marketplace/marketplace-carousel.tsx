import { fetchTrendingProducts } from "@/lib/alibaba";
import { ProductCard } from "./product-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/**
 * Server component — fetches at request time and renders an
 * infinite left-scrolling marquee. The track is duplicated so the
 * CSS animation loops seamlessly when it hits -50%.
 */
export async function MarketplaceCarousel({
  compact = false,
}: {
  compact?: boolean;
}) {
  const products = await fetchTrendingProducts();
  const loop = [...products, ...products]; // duplicate for seamless slide

  return (
    <section className={compact ? "py-10" : "py-24"}>
      <div className="container mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Live Marketplace
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Trending B2B Products
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl">
            Real-time bestsellers across our verified manufacturer network. Updated
            continuously from Alibaba Open Platform.
          </p>
        </div>
        {!compact && (
          <Button variant="outline" asChild>
            <Link href="/marketplace">
              Browse marketplace <ArrowRight size={16} />
            </Link>
          </Button>
        )}
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div className="flex gap-5 animate-slide-left hover:[animation-play-state:paused] w-max">
          {loop.map((p, i) => (
            <ProductCard key={`${p.id}-${i}`} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
