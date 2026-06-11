import { MarketplaceCarousel } from "@/components/marketplace/marketplace-carousel";
import { fetchTrendingProducts } from "@/lib/alibaba";
import { ProductCard } from "@/components/marketplace/product-card";

export const metadata = { title: "Marketplace" };

export default async function DashboardMarketplace() {
  const products = await fetchTrendingProducts();
  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-3xl font-bold">Marketplace</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Live B2B inventory from CBT's verified manufacturer network.
        </p>
      </div>

      <div className="-mx-4 sm:-mx-8">
        <MarketplaceCarousel compact />
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold mb-5">Recommended for you</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.slice(0, 12).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
