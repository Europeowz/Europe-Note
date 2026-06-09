"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Tag from "@/components/ui/Tag";
import { books } from "@/data/interests";
import { motion } from "framer-motion";

export default function BooksSection() {
  const novel = books[0];

  return (
    <section id="books" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 py-4">
      <ScrollReveal>
        <SectionHeading
          title="创作 / Books"
          subtitle="用文字构建世界"
        />
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white transition-all duration-500 hover:shadow-xl dark:bg-surface-card dark:border-white/5">
          <img src="/images/sections/books.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.08] pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-6 p-8 md:flex-row">
            {/* Book cover illustration */}
            <div className="relative flex h-60 w-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 shadow-inner transition-transform duration-700 group-hover:scale-[1.03] dark:from-amber-900/30 dark:via-orange-900/30 dark:to-rose-900/30">
              {/* Decorative lines representing book pages */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="15" y1="20" x2="85" y2="20" stroke="currentColor" strokeWidth="0.3" opacity="0.15" />
                <line x1="15" y1="30" x2="80" y2="30" stroke="currentColor" strokeWidth="0.3" opacity="0.12" />
                <line x1="15" y1="40" x2="85" y2="40" stroke="currentColor" strokeWidth="0.3" opacity="0.1" />
                <line x1="15" y1="50" x2="70" y2="50" stroke="currentColor" strokeWidth="0.3" opacity="0.08" />
                <line x1="15" y1="60" x2="82" y2="60" stroke="currentColor" strokeWidth="0.3" opacity="0.1" />
                <line x1="15" y1="70" x2="75" y2="70" stroke="currentColor" strokeWidth="0.3" opacity="0.12" />
                <line x1="15" y1="80" x2="85" y2="80" stroke="currentColor" strokeWidth="0.3" opacity="0.08" />
              </svg>
              <motion.span
                className="relative text-6xl transition-all duration-700 group-hover:scale-110"
                whileHover={{ rotate: [0, -8, 8, -3, 0], transition: { duration: 0.6 } }}
              >
                <img src={novel.icon} alt="" className="h-16 w-16 object-contain" />
              </motion.span>
            </div>

            <div className="flex flex-1 flex-col justify-center">
              <h3 className="mb-1 text-2xl font-bold tracking-tight text-ink dark:text-ink">
                {novel.title}
              </h3>
              <p className="mb-3 text-sm font-medium tracking-wide text-ink-muted">
                {novel.subtitle}
              </p>
              <p className="mb-5 leading-relaxed text-ink-muted">
                {novel.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-1.5">
                {novel.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-ink-muted">创作进度</span>
                  <span className="font-semibold text-ink dark:text-ink">第1-8章 · 约 50%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-card dark:bg-surface-warm">
                  <div
                    className="h-full w-1/2 rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-rose-400 transition-all duration-1000 group-hover:w-[55%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
