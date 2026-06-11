import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { POSTS } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Blog",
  description:
    "Sourcing strategies, market intelligence, freight tips, and inspection deep-dives from the CBT team in Guangzhou.",
};

export default function BlogPage() {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <div className="pb-24">
      <section className="py-20">
        <div className="container max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            Insights
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            The <span className="gradient-text">CBT Journal</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Sourcing strategy, factory deep-dives, freight intel, and market trend
            analysis from the ground in Guangzhou.
          </p>

          <form className="mt-10 flex max-w-md gap-2">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input placeholder="Search articles…" className="pl-9" />
            </div>
            <Button type="submit">Search</Button>
          </form>
        </div>
      </section>

      <section>
        <div className="container max-w-6xl">
          <Link
            href={`/blog/${featured.slug}`}
            className="block group rounded-3xl border border-white/10 overflow-hidden hover:border-primary/40 transition-colors"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-video md:aspect-auto">
                <Image
                  src={featured.cover}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                  Featured · {featured.category}
                </span>
                <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
                  {featured.title}
                </h2>
                <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>{formatDate(featured.publishedAt)}</span>
                  <span>·</span>
                  <span>{featured.readTime} min read</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  Read article <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div className="relative aspect-video">
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    {post.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold mt-2 leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>{post.readTime} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-2xl">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-10 text-center neon-border">
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Get the CBT weekly briefing
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              One email, every Friday: trade routes, factory closures, and what's hot on
              Alibaba this week.
            </p>
            <form className="mt-6 flex gap-2 max-w-md mx-auto">
              <Input type="email" placeholder="you@company.com" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
