import { notFound } from "next/navigation";
import { LEGAL_DOCS } from "@/lib/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) return { title: "Not found" };
  return { title: doc.title, description: doc.summary };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) notFound();

  return (
    <div className="pb-24">
      <section className="py-16">
        <div className="container max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Legal
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {doc.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: {doc.updated}
          </p>

          <div className="mt-12 space-y-10">
            {doc.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-xl font-semibold mb-3">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed text-foreground/80 mb-3"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-16 text-xs text-muted-foreground border-t border-white/10 pt-6">
            For questions about this document, contact{" "}
            <a href="mailto:legal@chinabytrade.com" className="text-primary">
              legal@chinabytrade.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
