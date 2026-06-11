import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata = { title: "Legal" };

export default function LegalIndex() {
  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Legal Centre
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            How we operate, contractually.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Plain-English summaries plus the full text of every policy.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            {Object.entries(LEGAL_DOCS).map(([slug, doc]) => (
              <Link
                key={slug}
                href={`/legal/${slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-primary/40 transition-colors"
              >
                <FileText size={20} className="text-primary mb-4" />
                <h2 className="font-display font-semibold">{doc.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{doc.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
                  Read <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
