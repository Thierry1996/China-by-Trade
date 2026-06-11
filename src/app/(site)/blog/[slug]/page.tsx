import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { POSTS, findPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.cover] },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pb-24">
      <div className="container max-w-3xl pt-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} /> Back to blog
        </Link>

        <div className="mt-8 mb-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <User size={14} /> {post.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar size={14} /> {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={14} /> {post.readTime} min read
            </span>
          </div>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 mb-10">
          <Image src={post.cover} alt={post.title} fill priority className="object-cover" />
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-foreground/85">{post.excerpt}</p>
          <p className="text-foreground/75 leading-relaxed">{post.body}</p>
          <p className="text-foreground/75 leading-relaxed">
            This is a placeholder article body. In production, this content is
            rendered from a CMS (Sanity, Contentful, MDX, etc.) with full
            rich-text support, image optimisation, and code highlighting.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04]"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>

      <div className="container max-w-6xl mt-20 pt-16 border-t border-white/10">
        <h2 className="font-display text-2xl font-bold mb-8">Related articles</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-primary/40 transition-colors"
            >
              <div className="relative aspect-video">
                <Image src={p.cover} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  {p.category}
                </span>
                <h3 className="font-display font-semibold mt-2 line-clamp-2">
                  {p.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
