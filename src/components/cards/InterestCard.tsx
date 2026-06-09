"use client";

import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import CardIllustration from "@/components/ui/CardIllustration";
import type { Interest } from "@/data/interests";
import type { IllustrationVariant } from "@/components/ui/CardIllustration";

export default function InterestCard({
  item,
  gradient,
  variant = "game",
}: {
  item: Interest;
  gradient?: string;
  variant?: IllustrationVariant;
}) {
  const bg = gradient || "from-emerald-800 to-teal-900";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6, scale: 1.025 }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-black/5 bg-white p-5 transition-all duration-500 hover:shadow-xl hover:shadow-black/5 dark:bg-surface-card dark:border-white/5"
    >
      {/* Gradient hover backdrop */}
      <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className={`h-full w-full bg-gradient-to-br ${bg} opacity-[0.04]`} />
      </div>

      {/* Card illustration */}
      <CardIllustration
        icon={item.icon}
        image={item.image}
        variant={variant}
      />

      <div className="mt-4">
        <h3 className="mb-1 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent dark:text-ink">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="mb-2 text-xs font-medium tracking-wide text-ink-muted">
            {item.subtitle}
          </p>
        )}
        <p className="mb-4 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
