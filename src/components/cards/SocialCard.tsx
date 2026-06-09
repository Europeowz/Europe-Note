"use client";

import { motion } from "framer-motion";
import { formatNumber } from "@/lib/utils";
import CardIllustration from "@/components/ui/CardIllustration";
import type { SocialPlatform } from "@/data/social";

const platformColors: Record<string, { gradient: string; accent: string; variant: "social" | "music" | "code" }> = {
  Bilibili: { gradient: "from-pink-700/90 to-rose-800/90", accent: "from-pink-500 to-rose-600", variant: "social" },
  "抖音": { gradient: "from-slate-800/90 to-slate-900/90", accent: "from-slate-700 to-slate-800", variant: "music" },
};

export default function SocialCard({ platform }: { platform: SocialPlatform }) {
  const config = platformColors[platform.platformName] || { gradient: "from-indigo-700/90 to-blue-800/90", accent: "from-indigo-500 to-blue-600", variant: "code" as const };

  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6, scale: 1.025 }}
      className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white p-5 transition-all duration-500 hover:shadow-xl dark:bg-surface-card dark:border-white/5"
    >
      {/* Top accent strip */}
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${config.accent}`} />

      {/* Card illustration */}
      <CardIllustration
        icon={platform.icon}
        image={platform.image}
        variant={config.variant}
        className="mb-2"
      />

      <div className="mb-5 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${config.accent} text-base font-bold text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
          <img src={platform.icon} alt="" className="h-6 w-6 object-contain" />
        </div>
        <div>
          <p className="font-semibold tracking-tight text-ink dark:text-ink">{platform.name}</p>
          <p className="text-xs text-ink-muted">
            {platform.platformName}
            {platform.category && ` · ${platform.category}`}
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mb-4 grid grid-cols-3 gap-2.5">
        {platform.followers !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-lg bg-surface-card px-3 py-2.5 text-center transition-colors group-hover:bg-surface-warm dark:bg-surface-warm dark:group-hover:bg-surface"
          >
            <p className="text-lg font-bold tabular-nums tracking-tight text-ink dark:text-ink">
              {formatNumber(platform.followers)}
            </p>
            <p className="text-xs text-ink-muted">关注</p>
          </motion.div>
        )}
        {platform.views !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="rounded-lg bg-surface-card px-3 py-2.5 text-center transition-colors group-hover:bg-surface-warm dark:bg-surface-warm dark:group-hover:bg-surface"
          >
            <p className="text-lg font-bold tabular-nums tracking-tight text-ink dark:text-ink">
              {formatNumber(platform.views)}
            </p>
            <p className="text-xs text-ink-muted">播放</p>
          </motion.div>
        )}
        {platform.likes !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="rounded-lg bg-surface-card px-3 py-2.5 text-center transition-colors group-hover:bg-surface-warm dark:bg-surface-warm dark:group-hover:bg-surface"
          >
            <p className="text-lg font-bold tabular-nums tracking-tight text-ink dark:text-ink">
              {formatNumber(platform.likes)}
            </p>
            <p className="text-xs text-ink-muted">获赞</p>
          </motion.div>
        )}
        {platform.videoCount !== undefined && !platform.likes && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="col-span-3 rounded-lg bg-surface-card px-3 py-2.5 text-center transition-colors group-hover:bg-surface-warm dark:bg-surface-warm dark:group-hover:bg-surface"
          >
            <p className="text-lg font-bold tabular-nums tracking-tight text-ink dark:text-ink">
              {platform.videoCount}
            </p>
            <p className="text-xs text-ink-muted">视频</p>
          </motion.div>
        )}
      </div>

      <p className="text-sm leading-relaxed text-ink-muted">
        {platform.description}
      </p>
    </motion.a>
  );
}
