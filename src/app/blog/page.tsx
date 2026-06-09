import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { blogPosts, categories } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI 工具测评、游戏杂谈、编程心得与创作笔记",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-16 lg:px-8">
      <SectionHeading title="Blog" subtitle="文章与思考" />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {blogPosts.map((post) => {
          const cat = categories.find((c) => c.key === post.category);
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-surface-card dark:border-white/5"
            >
              <div className="mb-3 flex items-center gap-3">
                {cat && (
                  <span
                    className={`inline-block rounded-full bg-gradient-to-r ${cat.color} px-2.5 py-0.5 text-xs font-medium text-white`}
                  >
                    {cat.label}
                  </span>
                )}
                <time
                  dateTime={post.date}
                  className="text-xs text-ink-muted"
                >
                  {post.date}
                </time>
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-ink-muted line-clamp-2">
                {post.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-card px-2 py-0.5 text-xs text-ink-muted dark:bg-surface-warm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/"
          className="text-sm text-ink-muted transition-colors hover:text-accent"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
