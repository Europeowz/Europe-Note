"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Tag from "@/components/ui/Tag";
import { aiInterests } from "@/data/interests";
import { motion } from "framer-motion";

const tools = ["Claude", "ChatGPT", "GitHub Copilot", "Cursor", "Trae", "DeepSeek"];

export default function AISection() {
  const [main, secondary] = aiInterests;
  return (
    <section id="ai" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-24 lg:my-32">
      <ScrollReveal><SectionHeading title="AI / 前沿探索" subtitle="用 AI 武装头脑，让学习事半功倍" /></ScrollReveal>

      <div className="relative grid gap-6 lg:grid-cols-5">
        <ScrollReveal className="lg:col-span-3">
          <motion.div whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700/95 to-emerald-800/95 p-8 text-white shadow-lg transition-shadow hover:shadow-2xl border border-b-0 border-slate-700">
            <img src="/images/sections/ai.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-teal-700/60 to-emerald-800/60" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/5 transition-transform duration-700 group-hover:scale-150" />
            <div className="relative z-10">
              <motion.span
                className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-4xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-110"
                whileHover={{ rotate: [0, -15, 15, -5, 0], transition: { duration: 0.6 } }}
              >
                <img src={main.icon} alt="" className="h-10 w-10 object-contain" />
              </motion.span>
              <p className="mb-1 text-xs font-medium uppercase tracking-widest text-white/50">{main.subtitle}</p>
              <h3 className="mb-3 text-2xl font-bold tracking-tight">{main.title}</h3>
              <p className="mb-6 max-w-md text-sm leading-relaxed text-white/80">{main.description}</p>
              <div className="flex flex-wrap gap-2">{main.tags.map((t: string) => (<Tag key={t}>{t}</Tag>))}</div>
            </div>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-2" delay={150}>
          <motion.div whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600/95 to-blue-800/95 p-8 text-white shadow-lg transition-shadow hover:shadow-2xl border border-b-0 border-slate-700">
            <img src="/images/sections/ai.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-sky-600/60 to-blue-800/60" />
            <div className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-white/5 transition-transform duration-700 group-hover:scale-150" />
            <div className="relative z-10">
              <motion.span
                className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-110"
                whileHover={{ rotate: [0, -15, 15, -5, 0], transition: { duration: 0.6 } }}
              >
                <img src={secondary.icon} alt="" className="h-9 w-9 object-contain" />
              </motion.span>
              <p className="mb-1 text-xs font-medium uppercase tracking-widest text-white/50">{secondary.subtitle}</p>
              <h3 className="mb-3 text-xl font-bold tracking-tight">{secondary.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-white/80">{secondary.description}</p>
              <div className="flex flex-wrap gap-2">{secondary.tags.map((t: string) => (<Tag key={t}>{t}</Tag>))}</div>
            </div>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-5" delay={300}>
          <div className="-mx-4 overflow-hidden lg:mx-0">
            <div className="flex gap-3 px-4 lg:px-0" style={{ flexWrap: "wrap" }}>
              {tools.map((tool) => (
                <motion.span key={tool} whileHover={{ scale: 1.08, y: -2 }}
                  className="cursor-default rounded-full bg-gradient-to-r from-orange-400 to-orange-500 px-4 py-2 text-sm font-medium text-white shadow-md transition-shadow hover:shadow-lg">
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
