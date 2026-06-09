export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  image?: string;
  github?: string;
  demo?: string;
  category: "game" | "fullstack" | "frontend" | "tool" | "novel";
  icon?: string;
}

export const projects: Project[] = [
  {
    id: "cardrpg",
    title: "迷城探险",
    subtitle: "Labyrinth Card RPG",
    description:
      "一款基于卡牌 + TRPG 探索的网页游戏。牌组上限 13 张，骰子决定出牌数，职介系统改变核心策略。包含了力量、速度、体质、疯狂四项核心属性与独特的疯狂状态系统。",
    techStack: ["HTML", "CSS", "JavaScript"],
    category: "game",
    icon: "/icons/illustrations/game.svg",
    image: "/images/cards/boardgame.jpg",
  },
  {
    id: "trpg-system",
    title: "跑团管理系统",
    subtitle: "TRPG Management System",
    description:
      "一个基于 Next.js 的跑团（TRPG）管理平台，包含卡牌管理、职介系统、事件设计、怪兽设计等完整功能模块。支持创建和管理跑团战役。",
    techStack: ["Next.js", "React", "Node.js", "SQLite"],
    category: "fullstack",
    icon: "/icons/illustrations/game.svg",
    image: "/images/cards/dice.jpg",
  },
  {
    id: "tjut-edu",
    title: "天理校园门户",
    subtitle: "Tianjin University of Technology Portal",
    description:
      "仿天津理工大学官网风格的校园信息门户。BentoGrid 卡片布局，包含课程管理、考试安排、毕业要求查询、图书馆检索、选课系统等 10+ 功能页面。",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    category: "frontend",
    icon: "/icons/illustrations/code.svg",
    image: "/images/cards/tjut.jpg",
  },
  {
    id: "fullstack",
    title: "全栈项目",
    subtitle: "Full-Stack Application",
    description:
      "包含前后端的全栈 Web 应用，展示了完整的 CRUD 操作、用户认证和数据可视化能力。",
    techStack: ["React", "Node.js", "Express", "Database"],
    category: "fullstack",
    icon: "/icons/illustrations/code.svg",
    image: "/images/cards/coding.jpg",
  },
  {
    id: "europe-novel",
    title: "Europe 小说",
    subtitle: "长篇悬疑小说创作",
    description:
      "正在创作的长篇悬疑犯罪小说。主角阿舟在快意楼偶遇八年未见的通缉犯老友，被卷入一场赌场命案调查。融合了 noir 风格、超自然元素和黑色幽默。",
    techStack: ["Creative Writing"],
    category: "novel",
    icon: "/icons/illustrations/writing.svg",
    image: "/images/cards/writing.jpg",
  },
];
