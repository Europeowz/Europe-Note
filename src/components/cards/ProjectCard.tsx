"use client";

import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import CardIllustration, { categoryToVariant } from "@/components/ui/CardIllustration";
import type { Project } from "@/data/projects";

const glowColors = [
  "group-hover:shadow-violet-200/50 dark:group-hover:shadow-violet-500/10",
  "group-hover:shadow-indigo-200/50 dark:group-hover:shadow-indigo-500/10",
  "group-hover:shadow-emerald-200/50 dark:group-hover:shadow-emerald-500/10",
  "group-hover:shadow-amber-200/50 dark:group-hover:shadow-amber-500/10",
  "group-hover:shadow-rose-200/50 dark:group-hover:shadow-rose-500/10",
];

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const i = index % glowColors.length;
  const variant = categoryToVariant(project.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -6, scale: 1.025 }}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-black/5 bg-white p-5 transition-all duration-500 hover:shadow-xl dark:bg-surface-card dark:border-white/5 ${glowColors[i]}`}
    >
      {/* Card illustration */}
      <CardIllustration
        icon={project.icon}
        image={project.image}
        variant={variant}
      />

      <div className="mt-4">
        <h3 className="mb-1 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mb-2 text-xs font-medium tracking-wide text-ink-muted">
          {project.subtitle}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
