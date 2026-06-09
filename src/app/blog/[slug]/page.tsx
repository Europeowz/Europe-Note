import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, categories } from "@/data/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      publishedTime: post.date,
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const cat = categories.find((c) => c.key === post.category);

  return (
    <article className="mx-auto max-w-3xl px-4 pt-28 pb-16 lg:px-8">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-accent"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        返回文章列表
      </Link>

      <header className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          {cat && (
            <span
              className={`inline-block rounded-full bg-gradient-to-r ${cat.color} px-2.5 py-0.5 text-xs font-medium text-white`}
            >
              {cat.label}
            </span>
          )}
          <time dateTime={post.date} className="text-sm text-ink-muted">
            {post.date}
          </time>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-muted">
          {post.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-card px-2.5 py-0.5 text-xs text-ink-muted dark:bg-surface-warm"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-slate max-w-none dark:prose-invert">
        {post.content.split("\n").map((line, i) => {
          if (line.startsWith("## ")) {
            return (
              <h2 key={i} className="mb-4 mt-8 text-2xl font-bold text-ink">
                {line.replace("## ", "")}
              </h2>
            );
          }
          if (line.startsWith("### ")) {
            return (
              <h3 key={i} className="mb-3 mt-6 text-xl font-semibold text-ink">
                {line.replace("### ", "")}
              </h3>
            );
          }
          if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ")) {
            return (
              <li key={i} className="ml-4 text-ink-soft">
                {line.replace(/^\d\.\s/, "")}
              </li>
            );
          }
          if (line.trim() === "") {
            return <div key={i} className="h-3" />;
          }
          return (
            <p key={i} className="leading-relaxed text-ink-soft">
              {line}
            </p>
          );
        })}
      </div>

      <footer className="mt-12 border-t border-black/5 pt-6 dark:border-white/5">
        <Link
          href="/blog"
          className="text-sm text-ink-muted transition-colors hover:text-accent"
        >
          查看所有文章
        </Link>
      </footer>
    </article>
  );
}
