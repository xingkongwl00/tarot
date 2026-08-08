import type { Metadata } from "next";
import { Noto_Serif_SC, Inter } from "next/font/google";
import "./globals.css";

const serif = Noto_Serif_SC({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "600", "700"] });
const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "星语塔罗 - 在线塔罗牌占卜",
  description: "免费在线塔罗牌占卜，支持单张、三张牌阵，内置 78 张塔罗牌正逆位解读与每日一牌。",
  keywords: ["塔罗牌", "在线占卜", "塔罗占卜", "每日一牌", "牌意查询"],
  robots: "index, follow",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${serif.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f7f4f0] text-[#241f2e] antialiased">
        <header className="sticky top-0 z-50 border-b border-[#ddd6e8] bg-[#f7f4f0]/95 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-bold text-lg tracking-wide">
              <span className="text-[#6d4c9a]">✦</span>
              <span className="font-serif">星语塔罗</span>
            </a>
            <nav className="flex items-center gap-4 sm:gap-6 text-sm text-[#6b6478]">
              <a href="/" className="hover:text-[#241f2e]">首页</a>
              <a href="/draw" className="hover:text-[#241f2e]">在线抽牌</a>
              <a href="/cards" className="hover:text-[#241f2e]">牌意查询</a>
              <a href="/daily" className="hover:text-[#241f2e]">每日一牌</a>
              <a href="/pricing" className="hover:text-[#241f2e]">定价</a>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#ddd6e8] py-8 text-center text-sm text-[#8a8298]">
          <div className="max-w-6xl mx-auto px-4 space-y-2">
            <p>塔罗解读仅供参考，请理性看待。</p>
            <p className="text-xs">星语塔罗 © {new Date().getFullYear()}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
