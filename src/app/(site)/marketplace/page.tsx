import { Search, SlidersHorizontal } from "lucide-react";
import { fetchTrendingProducts } from "@/lib/alibaba";
import { ProductCard } from "@/components/marketplace/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Marketplace",
  description:
    "Browse trending B2B products across CBT's vetted manufacturer network. Real-time inventory from Guangzhou.",
};

export const revalidate = 300; // 5 min ISR

const CATEGORY_PILLS = [
  "All",
  "Leather Shoes",
  "Tote Bags",
  "Fashion Clothing",
  "Linens",
  "Kitchen Appliances",
  "Garden Equipment",
  "Agricultural Machinery",
  "Solar Panels",
  "Inverters",
  "Consumer Electronics",
  "Mobile Accessories",
  "Game Consoles",
];

export default async function MarketplacePage() {
  const products = await fetchTrendingProducts();

  return (
    <div className="pb-24">
      <section className="py-16">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Marketplace
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Source from <span className="gradient-text">verified factories</span>.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Live inventory from CBT's vetted manufacturer network, plus trending listings
            synced from Alibaba Open Platform.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input placeholder="Search 50,000+ products…" className="pl-9 h-12" />
            </div>
            <Button size="lg" variant="outline">
              <SlidersHorizontal size={16} /> Filters
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORY_PILLS.map((c, i) => (
              <button
                key={c}
                className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                  i === 0
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button size="lg" variant="outline">
              Load more
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
