"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Tag from "@/components/ui/Tag";
import ProjectCard from "@/components/cards/ProjectCard";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function CodeSection() {
  const codeProjects = projects.filter((p) => p.category !== "novel");
  const featured = codeProjects[0];
  const rest = codeProjects.slice(1);

  return (
    <section id="code" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-24 lg:my-32 lg:mt-64">
      <ScrollReveal>
        <SectionHeading title="项目 / Code" subtitle="用代码创造有趣的东西" />
      </ScrollReveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal className="md:col-span-2 lg:col-span-2 lg:row-span-2">
          <motion.div whileHover={{ y: -4 }}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700/95 to-purple-800/95 p-8 text-white shadow-lg transition-shadow hover:shadow-2xl border border-b-0 border-slate-700">
            <img src="/images/cards/coding.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none" />
            <div className="absolute inset-0 w-full h-full scale-[1.2] transform opacity-10 [mask-image:radial-gradient(#fff,transparent,75%)]" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 60%)" }} />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5 transition-transform duration-700 group-hover:scale-150" />
            <div className="relative flex h-full flex-col z-10">
              <span className="mb-3 inline-block self-start rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-sm">Featured</span>
              <h3 className="mb-2 text-2xl font-bold tracking-tight">{featured.title}</h3>
              <p className="mb-4 text-sm text-white/60">{featured.subtitle}</p>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-white/80">{featured.description}</p>
              <div className="mt-auto flex flex-wrap gap-2">{featured.techStack.map((t: string) => (<Tag key={t}>{t}</Tag>))}</div>
            </div>
          </motion.div>
        </ScrollReveal>

        {rest.map((project, i) => (
          <ScrollReveal key={project.id} delay={i * 80}>
            <ProjectCard project={project} index={i + 1} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
