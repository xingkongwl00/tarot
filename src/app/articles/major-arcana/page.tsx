import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "大阿尔卡纳 22 张：灵魂旅程的完整地图 - 星语塔罗",
  description: "从愚者到世界，逐一了解大牌的核心含义。",
};

export default function Article() {
  return (
    <article className="max-w-2xl mx-auto px-4 py-10">
      <header className="mb-8">
        <p className="text-xs text-muted-foreground mb-2">2026-08-08</p>
        <h1 className="font-serif text-3xl font-bold mb-3">大阿尔卡纳 22 张：灵魂旅程的完整地图</h1>
        <p className="text-muted-foreground leading-relaxed">从愚者到世界，逐一了解大牌的核心含义。</p>
      </header>
      <div className="space-y-4 text-[15px] leading-relaxed text-[#3d3648]">
        <p>大阿尔卡纳是塔罗的灵魂。愚者带着纯真出发，魔术师开始行动，女祭司聆听直觉，皇后感受丰盛，皇帝建立秩序。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">前七张：起步与秩序</h2>
<p>恋人面对选择，战车凭借意志前进，力量以温柔化解冲突。这一段代表人生的奠基期：认识自己、建立关系、承担责任。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">中段：转折与蜕变</h2>
<p>隐士向内探索，命运之轮带来转机，正义要求公正，倒吊人暂停换位，死神结束旧局，节制寻求平衡。这是成长的阵痛期。</p>
<h2 className="font-serif text-xl font-semibold mt-6 mb-2">后段：觉醒与圆满</h2>
<p>恶魔照见执念，高塔打破虚假，星星带来希望，月亮穿过迷雾，太阳照亮成就，审判唤醒新生，世界整合一切。</p>
<p>抽到任何大牌，都提示你正处在生命旅程的某个关键阶段，值得认真对待。</p>
      </div>
      <div className="mt-10 border-t border-border pt-6">
        <a href="/draw" className="inline-flex items-center gap-2 text-[#6d4c9a] font-medium hover:underline">立即在线抽牌 →</a>
      </div>
    </article>
  );
}

