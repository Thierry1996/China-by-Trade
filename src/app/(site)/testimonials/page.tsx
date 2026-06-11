import { VideoCarousel } from "@/components/testimonials/video-carousel";
import { TextTestimonialsGrid } from "@/components/testimonials/text-grid";
import { CTA } from "@/components/home/cta";

export const metadata = {
  title: "Testimonials",
  description: "What buyers across Africa, Europe and South America say about CBT.",
};

export default function TestimonialsPage() {
  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Client Stories
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Trusted by importers in <span className="gradient-text">three continents</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Real briefs, real containers, real receipts. Here's what our clients say.
          </p>
        </div>
      </section>

      <VideoCarousel />
      <TextTestimonialsGrid />
      <CTA />
    </div>
  );
}
