export interface SocialPlatform {
  id: string;
  name: string;
  platformName: string;
  url: string;
  followers?: number;
  views?: number;
  likes?: number;
  videoCount?: number;
  category?: string;
  description: string;
  icon?: string;
  image?: string;
}

export const socialPlatforms: SocialPlatform[] = [
  {
    id: "bilibili-code",
    name: "欧神の号",
    platformName: "Bilibili",
    url: "https://space.bilibili.com/1833031693",
    followers: 103,
    views: 568000,
    likes: 47000,
    videoCount: 21,
    category: "编程 & 游戏",
    description: "分享编程、游戏与日常。用代码创造小游戏，用视频记录奇思妙想。",
    icon: "/icons/illustrations/social.svg",
    image: "/images/cards/coding.jpg",
  },
  {
    id: "douyin",
    name: "Europe",
    platformName: "抖音",
    url: "https://www.douyin.com/user/MS4wLjABAAAAyhbm_1pZpFPOktIdiJld0DKYeGbIVxrhwqURJ4yj5Ow",
    followers: 183,
    likes: 40000,
    category: "AI & 编程",
    description: "分享AI前沿知识与编程技巧。",
    icon: "/icons/illustrations/social.svg",
    image: "/images/cards/social.jpg",
  },
];

export function getTotalFollowers(): number {
  return socialPlatforms.reduce((sum, p) => sum + (p.followers || 0), 0);
}

