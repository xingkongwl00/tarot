import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "塔罗入门：78 张牌的基本结构与使用方式 - 星语塔罗",
  description: "认识大阿尔卡纳与小阿尔卡纳，了解塔罗占卜的基本流程。",
};

export default function Article() {
  return (
    <article className="max-w-2xl mx-auto px-4 py-10">
      <header className="mb-8">
        <p className="text-xs text-muted-foreground mb-2">2026-08-08</p>
        <h1 className="font-serif text-3xl font-bold mb-3">塔罗入门：78 张牌的基本结构与使用方式</h1>
        <p className="text-muted-foreground leading-relaxed">认识大阿尔卡纳与小阿尔卡纳，了解塔罗占卜的基本流程。</p>
      </header>
      <div className="space-y-4 text-[15px] leading-relaxed text-[#3d3648]">
        <p>塔罗牌共有 78 张，分为大阿尔卡纳与小阿尔卡纳两部分。大阿尔卡纳 22 张讲述灵魂成长的大旅程，小阿尔卡纳 56 张描绘日常生活的具体情境。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">大阿尔卡纳</h2>
<p>从愚者到世界，22 张大牌依次展开从出发、历练、考验到圆满的生命故事。愚者代表开始，世界代表整合与完成。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">小阿尔卡纳</h2>
<p>56 张小牌分为权杖、圣杯、宝剑、星币四组，分别对应火、水、风、土四大元素，象征行动、情感、思维与现实。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">占卜的基本流程</h2>
<p>先安静下来，默念问题，再洗牌、切牌、抽牌。牌阵的位置赋予每张牌具体含义，最后把牌意串联起来回答提问。</p>
<p>塔罗不是预言，而是借牌映照内心状态，帮助你看见更多选择与可能。</p>
      </div>
      <div className="mt-10 border-t border-border pt-6">
        <a href="/draw" className="inline-flex items-center gap-2 text-[#6d4c9a] font-medium hover:underline">立即在线抽牌 →</a>
      </div>
    </article>
  );
}

