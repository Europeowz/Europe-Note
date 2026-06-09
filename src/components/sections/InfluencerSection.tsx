"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { formatNumber } from "@/lib/utils";
import { socialPlatforms, getTotalFollowers } from "@/data/social";

interface PlatformCard {
  id: string;
  color: string;
  colorAccent: string;
  shadowColor: string;
  label: string;
  labelIcon?: string;
  stats: { value: string; unit: string }[];
  description: string;
  url?: string;
}

const bilibiliData = socialPlatforms.find((p) => p.id === "bilibili-code")!;
const douyinData = socialPlatforms.find((p) => p.id === "douyin")!;

const cards: PlatformCard[] = [
  {id:"github",color:"bg-pink-600",colorAccent:"from-pink-400 to-rose-500",shadowColor:"rgba(219,39,119,0.3)",label:"Europeowz",labelIcon:"GH",stats:[{value:"4",unit:"个作品"},{value:"Next.js",unit:"主栈"}],description:"欧洲的个人代码仓库。",url:"https://github.com/Europeowz"},
  {id:"bilibili",color:"bg-indigo-600",colorAccent:"from-indigo-400 to-blue-500",shadowColor:"rgba(79,70,229,0.3)",label:"Bilibili",labelIcon:"B",stats:[{value:formatNumber(bilibiliData.followers??0),unit:"粉丝"},{value:formatNumber(bilibiliData.views??0),unit:"播放"},{value:String(bilibiliData.videoCount??0),unit:"视频"}],description:"分享编程、游戏与日常。用代码创造小游戏，用视频记录奇思妙想。",url:bilibiliData.url},
  {id:"ai-explore",color:"bg-green-600",colorAccent:"from-green-400 to-emerald-500",shadowColor:"rgba(22,163,74,0.3)",label:"AI 探索",labelIcon:"AI",stats:[{value:"6",unit:"个工具"},{value:"LLM",unit:"核心"}],description:"热爱探索 AI 前沿技术。从大语言模型到智能体编排。"},
  {id:"douyin",color:"bg-teal-600",colorAccent:"from-teal-400 to-cyan-500",shadowColor:"rgba(13,148,136,0.3)",label:"抖音",labelIcon:"T",stats:[{value:formatNumber(douyinData.followers??0),unit:"粉丝"},{value:formatNumber(douyinData.likes??0),unit:"获赞"}],description:"我喜欢在抖音上做一些有趣抽象的视频",url:douyinData.url},
  {id:"novel",color:"bg-blue-600",colorAccent:"from-blue-400 to-sky-500",shadowColor:"rgba(37,99,235,0.3)",label:"创作",labelIcon:"W",stats:[{value:"50%",unit:"进度"},{value:"10万",unit:"预计字数"}],description:"长篇悬疑犯罪小说《Europe》创作中。"},
  {id:"blog",color:"bg-purple-600",colorAccent:"from-purple-400 to-violet-500",shadowColor:"rgba(147,51,234,0.3)",label:"Europe Note",labelIcon:"N",stats:[{value:"3",unit:"个分区"},{value:"/blog",unit:"文章"}],description:"个人博客与收藏。AI 工具测评、游戏杂谈、编程心得。",url:"/blog"},
];

function BreathingNumber({ children }: { children: React.ReactNode }) {
  return (<motion.span className="inline-block font-bold text-orange-400" animate={{ opacity: [1, 0.55, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>{children}</motion.span>);
}

function Card({ card }: { card: PlatformCard }) {
  return (
    <a href={card.url || "#"} target={card.url?.startsWith("http") ? "_blank" : undefined} rel={card.url?.startsWith("http") ? "noopener noreferrer" : undefined}
      className={"group relative flex w-[350px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-b-0 border-white/10 px-8 py-6 text-white transition-all duration-500 hover:-translate-y-2 hover:brightness-110 md:w-[450px] " + card.color}
      style={{ boxShadow: `0 10px 30px -10px ${card.shadowColor}`, transition: "box-shadow 0.5s ease, transform 0.5s ease" }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 20px 50px -10px ${card.shadowColor}`; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 10px 30px -10px ${card.shadowColor}`; }}
      >
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 w-full h-full scale-[1.2] transform opacity-10 [mask-image:radial-gradient(#fff,transparent,75%)]"
        style={{ backgroundImage: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 60%)` }} />
      <div className="relative z-10 flex flex-col gap-1 h-full">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">{card.labelIcon}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-sm transition-all duration-300 group-hover:bg-white/25 group-hover:scale-110">
            {card.labelIcon && <span className="font-bold">{card.labelIcon}</span>}{card.label}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 my-4">
          {card.stats.map((stat, i) => (
            <div key={i} className="min-w-[56px]">
              <p className="text-xl font-bold tracking-tight tabular-nums">{stat.value}</p>
              <p className="text-xs text-white/60">{stat.unit}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-white/80">{card.description}</p>
      </div>
      <div className={"absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r " + card.colorAccent + " origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"} />
    </a>
  );
}

function ScrollerRow({ items, direction }: { items: PlatformCard[]; direction: "normal" | "reverse" }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div
      className="scroller relative z-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
      style={{ "--animation-direction": direction, "--animation-duration": "80s" } as React.CSSProperties}
    >
      <ul className="flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap animate-scroll hover:[animation-play-state:paused]">
        {doubled.map((card, i) => (
          <li key={card.id + "-" + i} className="h-auto">
            <Card card={card} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function InfluencerSection() {
  const totalFollowers = getTotalFollowers();
  const formattedFollowers = formatNumber(totalFollowers);
  return (
    <section id="influencer" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 py-36 md:py-48 overflow-hidden">
      <img src="/images/sections/influencer.svg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none" />
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.3 }} className="mb-12 text-center">
        <p className="mx-auto max-w-2xl text-xl leading-relaxed tracking-wide text-slate-700 md:text-2xl">
          我在互联网上分享关于{" "}
          <span className="relative inline-block pb-1 px-1 rounded-lg bg-gradient-to-r from-orange-300 to-orange-300 text-black cursor-default">#编程</span>
          {"、"}
          <span className="relative inline-block pb-1 px-1 rounded-lg bg-gradient-to-r from-orange-300 to-orange-300 text-black cursor-default">#游戏</span>
          {"、"}
          <span className="relative inline-block pb-1 px-1 rounded-lg bg-gradient-to-r from-orange-300 to-orange-300 text-black cursor-default">#AI</span>
          {" 和 "}
          <span className="relative inline-block pb-1 px-1 rounded-lg bg-gradient-to-r from-orange-300 to-orange-300 text-black cursor-default">#内容创作</span>
          {" 的故事。我的故事吸引了 "}
          <BreathingNumber>{formattedFollowers}</BreathingNumber>
          {" 名粉丝。"}
        </p>
        <motion.div initial={{ opacity: 0, x: -60, y: 8 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }} className="mt-5 inline-block">
          <span className="rounded-full bg-orange-400 px-6 py-2.5 text-sm font-semibold tracking-wide text-white shadow-md shadow-orange-200/50">讲述世界故事的方式无数种，这是我的。</span>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: 0.3 }} className="space-y-6">
        <ScrollerRow items={cards.slice(0, 3)} direction="reverse" />
        <ScrollerRow items={cards.slice(3, 6)} direction="normal" />
      </motion.div>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.4, delay: 0.6 }} className="mt-14 text-center">
        <p className="text-base leading-relaxed tracking-wide text-slate-700 md:text-lg">讲故事是我的热情所在，因为我深受他人故事的影响。</p>
        <Link href="/favorites" className="group relative mt-4 inline-flex items-center gap-1.5 text-base font-medium text-orange-400 transition-colors duration-300 hover:text-orange-500">
          <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-orange-400 transition-transform group-hover:scale-x-100" />
          <span>在这里发现我的灵感来源</span>
          <motion.span className="inline-block" whileHover={{ scale: [1, 1.35, 0.9, 1.2, 1], transition: { duration: 0.6, ease: "easeInOut" } }}>→</motion.span>
        </Link>
      </motion.div>
    </section>
  );
}
