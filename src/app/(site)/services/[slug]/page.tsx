import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_DETAILS } from "@/lib/services";
import { CTA } from "@/components/home/cta";

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = SERVICE_DETAILS[slug];
  if (!s) return { title: "Not found" };
  return { title: s.title, description: s.tagline };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) notFound();

  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            {service.category}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            {service.title}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {service.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/consultation">
                Talk to an agent <ArrowRight size={16} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/services/retainer">See pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/10">
        <div className="container max-w-5xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-10">
            What's included
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.deliverables.map((d) => (
              <div
                key={d.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <Check size={18} className="text-primary mb-3" />
                <h3 className="font-display font-semibold">{d.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-5xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-10">
            How we run it
          </h2>
          <ol className="space-y-4">
            {service.process.map((step, i) => (
              <li
                key={step}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="size-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-display font-bold text-primary shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm text-foreground/85 pt-2">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </div>
  );
}
