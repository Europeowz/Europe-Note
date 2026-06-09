"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InterestCard from "@/components/cards/InterestCard";
import { games } from "@/data/interests";

const gradients = ["from-emerald-800 to-teal-900", "from-violet-700 to-purple-800", "from-rose-700 to-pink-800", "from-amber-600 to-orange-700"];

export default function GameSection() {
  return (
    <section id="game" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-24">
      <ScrollReveal><SectionHeading title="游戏 / Game" subtitle="在虚拟世界里探索无限可能" /></ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {games.map((game, i) => (
          <ScrollReveal key={game.id} delay={i * 80}>
            <InterestCard item={game} gradient={gradients[i % gradients.length]} variant="game" />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
