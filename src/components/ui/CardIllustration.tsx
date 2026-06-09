"use client";

import { motion } from "framer-motion";

type IllustrationVariant = "game" | "music" | "code" | "ai" | "writing" | "social";

const geometricPatterns: Record<IllustrationVariant, { circles: { cx: string; cy: string; r: string; opacity: string }[]; lines: { x1: string; y1: string; x2: string; y2: string }[] }> = {
  game: {
    circles: [
      { cx: "85%", cy: "15%", r: "40%", opacity: "0.12" },
      { cx: "20%", cy: "80%", r: "30%", opacity: "0.08" },
      { cx: "70%", cy: "60%", r: "20%", opacity: "0.06" },
    ],
    lines: [
      { x1: "10%", y1: "30%", x2: "90%", y2: "70%" },
      { x1: "30%", y1: "10%", x2: "70%", y2: "90%" },
    ],
  },
  music: {
    circles: [
      { cx: "50%", cy: "50%", r: "45%", opacity: "0.1" },
      { cx: "75%", cy: "25%", r: "15%", opacity: "0.08" },
      { cx: "25%", cy: "75%", r: "10%", opacity: "0.06" },
    ],
    lines: [
      { x1: "0%", y1: "50%", x2: "100%", y2: "50%" },
      { x1: "50%", y1: "0%", x2: "50%", y2: "100%" },
    ],
  },
  code: {
    circles: [
      { cx: "20%", cy: "20%", r: "25%", opacity: "0.1" },
      { cx: "80%", cy: "70%", r: "35%", opacity: "0.08" },
      { cx: "50%", cy: "45%", r: "15%", opacity: "0.05" },
    ],
    lines: [
      { x1: "0%", y1: "30%", x2: "100%", y2: "30%" },
      { x1: "0%", y1: "60%", x2: "100%", y2: "60%" },
    ],
  },
  ai: {
    circles: [
      { cx: "50%", cy: "50%", r: "45%", opacity: "0.1" },
      { cx: "30%", cy: "30%", r: "10%", opacity: "0.12" },
      { cx: "70%", cy: "70%", r: "10%", opacity: "0.12" },
      { cx: "30%", cy: "70%", r: "8%", opacity: "0.08" },
      { cx: "70%", cy: "30%", r: "8%", opacity: "0.08" },
    ],
    lines: [
      { x1: "50%", y1: "50%", x2: "30%", y2: "30%" },
      { x1: "50%", y1: "50%", x2: "70%", y2: "70%" },
      { x1: "50%", y1: "50%", x2: "30%", y2: "70%" },
      { x1: "50%", y1: "50%", x2: "70%", y2: "30%" },
    ],
  },
  writing: {
    circles: [
      { cx: "15%", cy: "85%", r: "35%", opacity: "0.1" },
      { cx: "90%", cy: "15%", r: "25%", opacity: "0.06" },
    ],
    lines: [
      { x1: "10%", y1: "20%", x2: "50%", y2: "80%" },
      { x1: "50%", y1: "20%", x2: "90%", y2: "80%" },
    ],
  },
  social: {
    circles: [
      { cx: "50%", cy: "50%", r: "42%", opacity: "0.1" },
      { cx: "78%", cy: "22%", r: "18%", opacity: "0.08" },
      { cx: "22%", cy: "78%", r: "14%", opacity: "0.06" },
    ],
    lines: [
      { x1: "20%", y1: "80%", x2: "80%", y2: "20%" },
    ],
  },
};

const variantGradients: Record<IllustrationVariant, string[]> = {
  game: ["from-emerald-700/90 to-teal-800/90", "from-emerald-400/20 to-teal-500/20"],
  music: ["from-violet-700/90 to-purple-800/90", "from-violet-400/20 to-purple-500/20"],
  code: ["from-indigo-700/90 to-blue-800/90", "from-indigo-400/20 to-blue-500/20"],
  ai: ["from-teal-700/90 to-emerald-800/90", "from-teal-400/20 to-emerald-500/20"],
  writing: ["from-amber-700/90 to-orange-800/90", "from-amber-400/20 to-orange-500/20"],
  social: ["from-rose-700/90 to-pink-800/90", "from-rose-400/20 to-pink-500/20"],
};

function categoryToVariant(category: string): IllustrationVariant {
  if (category === "game" || category === "novel") return "game";
  if (category === "music") return "music";
  if (category === "ai" || category === "tool") return "ai";
  if (category === "writing") return "writing";
  if (category === "social") return "social";
  return "code";
}

const variantIcons: Record<IllustrationVariant, string> = {
  game: "/icons/illustrations/game.svg",
  music: "/icons/illustrations/music.svg",
  code: "/icons/illustrations/code.svg",
  ai: "/icons/illustrations/ai.svg",
  writing: "/icons/illustrations/writing.svg",
  social: "/icons/illustrations/social.svg",
};

interface CardIllustrationProps {
  icon?: string;
  image?: string;
  variant: IllustrationVariant;
  className?: string;
}

export { categoryToVariant, variantGradients, variantIcons };
export type { IllustrationVariant };

export default function CardIllustration({ icon, image, variant, className = "" }: CardIllustrationProps) {
  const pattern = geometricPatterns[variant];
  const [bgGradient] = variantGradients[variant];
  const iconSrc = icon || variantIcons[variant];

  return (
    <div className={`group relative flex h-36 items-center justify-center overflow-hidden rounded-xl ${!image ? `bg-gradient-to-br ${bgGradient}` : ""} ${className}`}>
      {/* Background image when provided */}
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </>
      )}

      {/* Geometric SVG pattern (only when no image) */}
      {!image && (
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {pattern.circles.map((c, i) => (
            <circle key={`c-${i}`} cx={c.cx} cy={c.cy} r={c.r} fill="white" opacity={c.opacity} />
          ))}
          {pattern.lines.map((l, i) => (
            <line key={`l-${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="white" strokeWidth="0.3" opacity="0.1" />
          ))}
          <circle cx="50" cy="50" r="3" fill="white" opacity="0.15" />
        </svg>
      )}

      {/* Decorative corner circles - only when no image */}
      {!image && (
        <>
          <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-150" />
          <div className="absolute -bottom-3 -left-3 h-10 w-10 rounded-full bg-white/8 transition-transform duration-700 group-hover:scale-125" />
        </>
      )}

      {/* Icon image - only when no real image */}
      {!image && (
        <motion.img
          src={iconSrc}
          alt=""
          className="relative h-16 w-16 object-contain transition-transform duration-500 group-hover:scale-110"
          whileHover={{ rotate: [0, -8, 8, -4, 0], transition: { duration: 0.6 } }}
        />
      )}

      {/* Bottom shine - only when no image */}
      {!image && (
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
      )}
    </div>
  );
}
