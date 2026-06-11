import { Hero } from "@/components/home/hero";
import { Categories } from "@/components/home/categories";
import { ServicesGrid } from "@/components/home/services-grid";
import { Process } from "@/components/home/process";
import { MarketplaceCarousel } from "@/components/marketplace/marketplace-carousel";
import { CTA } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarketplaceCarousel />
      <Categories />
      <ServicesGrid />
      <Process />
      <CTA />
    </>
  );
}
