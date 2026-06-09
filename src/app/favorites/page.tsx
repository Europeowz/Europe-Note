import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Favorites | Europe",
  description: "收藏的网站和资源",
};

const links = [
  {
    category: "AI 工具",
    color: "from-teal-500 to-emerald-600",
    items: [
      { name: "Claude", url: "https://claude.ai", desc: "AI 助手" },
      { name: "ChatGPT", url: "https://chatgpt.com", desc: "OpenAI 对话" },
      { name: "GitHub Copilot", url: "https://github.com/features/copilot", desc: "AI 编程助手" },
      { name: "DeepSeek", url: "https://deepseek.com", desc: "国产 AI" },
    ],
  },
  {
    category: "开发",
    color: "from-violet-500 to-purple-600",
    items: [
      { name: "GitHub", url: "https://github.com", desc: "代码托管" },
      { name: "Next.js", url: "https://nextjs.org", desc: "React 框架" },
      { name: "Stack Overflow", url: "https://stackoverflow.com", desc: "开发者社区" },
    ],
  },
  {
    category: "游戏",
    color: "from-rose-500 to-pink-600",
    items: [
      { name: "Steam", url: "https://store.steampowered.com", desc: "游戏平台" },
      { name: "Bilibili 游戏区", url: "https://www.bilibili.com/v/game", desc: "游戏视频" },
    ],
  },
  {
    category: "学习",
    color: "from-amber-500 to-orange-600",
    items: [
      { name: "天津理工大学", url: "https://www.tjut.edu.cn", desc: "学校官网" },
      { name: "中国大学 MOOC", url: "https://www.icourse163.org", desc: "在线课程" },
    ],
  },
];

export default function FavoritesPage() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pt-28 pb-16 lg:px-8">
      <SectionHeading title="Favorites" subtitle="收藏的网站和资源" />

      <div className="grid gap-8 md:grid-cols-2">
        {links.map((group) => (
          <div key={group.category}>
            <div className="mb-5 flex items-center gap-3">
              <div
                className={`h-2 w-8 rounded-full bg-gradient-to-r ${group.color}`}
              />
              <h3 className="text-sm font-semibold uppercase tracking-widest text-ink-muted">
                {group.category}
              </h3>
            </div>
            <div className="space-y-3">
              {group.items.map((item, i) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-black/5 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
                      {item.name}
                    </p>
                    <svg
                      className="h-4 w-4 text-ink-light opacity-0 transition-all duration-300 group-hover:opacity-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
