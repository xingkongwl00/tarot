import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "常见塔罗牌阵：单张、三张与凯尔特十字 - 星语塔罗",
  description: "根据不同问题选择合适的牌阵，让解读更有层次。",
};

export default function Article() {
  return (
    <article className="max-w-2xl mx-auto px-4 py-10">
      <header className="mb-8">
        <p className="text-xs text-muted-foreground mb-2">2026-08-08</p>
        <h1 className="font-serif text-3xl font-bold mb-3">常见塔罗牌阵：单张、三张与凯尔特十字</h1>
        <p className="text-muted-foreground leading-relaxed">根据不同问题选择合适的牌阵，让解读更有层次。</p>
      </header>
      <div className="space-y-4 text-[15px] leading-relaxed text-[#3d3648]">
        <p>牌阵是问题的结构。选对牌阵，解读会更聚焦。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">单张牌阵</h2>
<p>适合每日指引、快速决策或简单的是非参考。一张牌足够给你一个当下最重要的提醒。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">三张牌阵</h2>
<p>经典三张牌可表示过去、现在、未来，也可表示现状、建议、结果，或身体、心理、精神。灵活运用同一结构，可回答大多数问题。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">凯尔特十字</h2>
<p>十张牌覆盖问题核心、阻碍、潜意识、过去、未来、自身态度、环境、他人、希望与结果，适合深度关系与事业分析。</p>
<p>新手建议从单张和三张开始，熟练后再挑战复杂牌阵。</p>
      </div>
      <div className="mt-10 border-t border-border pt-6">
        <a href="/draw" className="inline-flex items-center gap-2 text-[#6d4c9a] font-medium hover:underline">立即在线抽牌 →</a>
      </div>
    </article>
  );
}

