import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ClientWrapper from "@/components/layout/ClientWrapper";

export const metadata: Metadata = {
  title: {
    default: "Europe | 欧悟舟",
    template: "%s | Europe",
  },
  description:
    "欧悟舟的个人博客 —— 历史爱好者 · AI 前沿探索者 · 游戏发烧友 · 少女乐队 lover",
  keywords: ["博客", "编程", "AI", "游戏", "历史", "音乐", "个人网站"],
  authors: [{ name: "Europe", url: "https://europeowz.com" }],
  creator: "Europe",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://europeowz.com",
    siteName: "Europe | 欧悟舟",
    title: "Europe | 欧悟舟",
    description:
      "欧悟舟的个人博客 —— 历史爱好者 · AI 前沿探索者 · 游戏发烧友 · 少女乐队 lover",
  },
  twitter: {
    card: "summary_large_image",
    title: "Europe | 欧悟舟",
    description:
      "欧悟舟的个人博客 —— 历史爱好者 · AI 前沿探索者 · 游戏发烧友 · 少女乐队 lover",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full font-sans text-ink-soft">
        <ClientWrapper>
          <div className="gradient-bg w-full overflow-hidden">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </ClientWrapper>
      </body>
    </html>
  );
}
