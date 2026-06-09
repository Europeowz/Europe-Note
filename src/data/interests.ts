export interface Interest {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  url?: string;
  tags: string[];
  icon?: string;
}

export const games: Interest[] = [
  {
    id: "hoi4",
    title: "钢铁雄心 IV",
    subtitle: "Hearts of Iron IV",
    description:
      "历史策略游戏巅峰之作。喜欢在二战的风云变幻中改写历史进程，从军事战略到政治博弈，每一局都是全新的平行时空。",
    tags: ["策略", "历史", "P社"],
    icon: "/icons/illustrations/game.svg",
    image: "/images/cards/hoi4.jpg",
  },
  {
    id: "persona",
    title: "女神异闻录系列",
    subtitle: "Persona Series",
    description:
      "P3R、P4G、P5R 全部通关。现代校园 × 人格面具 × 殿堂攻略的完美结合。最喜欢的还是 Persona 系列对人心与社会的深刻探讨。",
    tags: ["JRPG", "剧情", "Atlus"],
    icon: "/icons/illustrations/game.svg",
    image: "/images/cards/persona.jpg",
  },
  {
    id: "ananta",
    title: "异环",
    subtitle: "Nevertheless to Everness",
    description:
      "期待中的超自然开放世界游戏。独特的异环能力系统和都市传说风格世界观令人着迷。",
    tags: ["开放世界", "超自然", "期待"],
    icon: "/icons/illustrations/game.svg",
    image: "/images/cards/ananta.jpg",
  },
  {
    id: "bangdream",
    title: "BanG Dream! 少女乐队",
    subtitle: "バンドリ！",
    description:
      "少女乐队 × 音乐 × 梦想的完美组合。Poppin'Party、MyGO!!!!!、Ave Mujica——每一支乐队都有自己的故事，每一首歌都承载着少女们的闪耀与挣扎。",
    tags: ["音乐", "乐队", "少女"],
    icon: "/icons/illustrations/music.svg",
    image: "/images/cards/bangdream.jpg",
  },
];

export const musicItems: Interest[] = [
  {
    id: "idol",
    title: "アイドル",
    subtitle: "YOASOBI · 推しの子",
    description:
      "在谎言与真实之间，偶像的光辉与阴影。YOASOBI 用这首歌完美诠释了星野爱的双面人生。",
    tags: ["YOASOBI", "推しの子", "J-POP"],
    icon: "/icons/illustrations/music.svg",
    image: "/images/cards/oshinoko.jpg",
  },
  {
    id: "haruhikage",
    title: "春日影",
    subtitle: "MyGO!!!!! · BanG Dream!",
    description:
      "「即使迷路也要前进」——MyGO!!!!! 的每一个音符都带着青春的痛感和勇气。",
    tags: ["MyGO!!!!!", "BanG Dream", "摇滚"],
    icon: "/icons/illustrations/music.svg",
    image: "/images/cards/bangdream.jpg",
  },
];

export const books: Interest[] = [
  {
    id: "europe-novel",
    title: "《Europe》",
    subtitle: "长篇悬疑小说（创作中）",
    description:
      "阿舟是一名刚毕业就失业的年轻人，在快意楼偶遇八年未见的发小殷正航——对方竟是通缉犯。一桩赌场命案、一个能逆转物体行为的神秘能力、一个自称「书生」的梦中访客，将他拖入了一场超自然的 noir 冒险。",
    tags: ["悬疑", "犯罪", "黑色幽默", "超自然"],
    icon: "/icons/illustrations/writing.svg",
    image: "/images/cards/writing.jpg",
  },
];

export const aiInterests: Interest[] = [
  {
    id: "ai-tools",
    title: "AI 前沿探索",
    subtitle: "AI 工具与实践",
    description:
      "热衷于探索最新 AI 技术的前沿应用。从大语言模型到 AI 编程助手，从图像生成到智能体编排——我相信 AI 是人类认知能力的延伸，是提高学习效率的终极伙伴。",
    tags: ["LLM", "AI 编程", "智能体", "效率工具"],
    icon: "/icons/illustrations/ai.svg",
    image: "/images/sections/ai.jpg",
  },
  {
    id: "ai-learning",
    title: "AI 驱动学习",
    subtitle: "用 AI 提高学习效率",
    description:
      "擅长使用各类 AI 工具辅助学习和开发。从 Claude 辅助编程到 AI 辅助文献阅读，从代码生成到知识管理——用 AI 武装自己的学习工作流。",
    tags: ["Claude", "学习法", "工作流", "自动化"],
    icon: "/icons/illustrations/ai.svg",
    image: "/images/sections/ai.jpg",
  },
];
