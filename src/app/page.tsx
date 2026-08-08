import { Wand2, BookOpen, MoonStar, Sparkles, Feather } from "lucide-react";

const tools = [
  { title: "在线抽牌", desc: "专注问题，抽取单张或三张牌，获得即时解读", icon: Wand2, href: "/draw", color: "text-[#6d4c9a]", bg: "bg-[#ede6f5]" },
  { title: "牌意查询", desc: "78 张塔罗牌正逆位含义全收录", icon: BookOpen, href: "/cards", color: "text-[#b8791c]", bg: "bg-[#f6ecd9]" },
  { title: "每日一牌", desc: "每天抽取一张指引牌，点亮今日能量", icon: MoonStar, href: "/daily", color: "text-[#3e6e8e]", bg: "bg-[#e0eef4]" },
];

const articles = [
  { title: "塔罗入门：78 张牌的基本结构", desc: "认识大阿尔卡纳与小阿尔卡纳", href: "/articles/tarot-intro" },
  { title: "大阿尔卡纳 22 张", desc: "从愚者到世界的灵魂旅程地图", href: "/articles/major-arcana" },
  { title: "常见塔罗牌阵", desc: "单张、三张与凯尔特十字怎么选", href: "/articles/spreads" },
  { title: "正逆位解读技巧", desc: "逆位不是反向吉凶，而是能量受阻", href: "/articles/reversed-reading" },
];

export default function Home() {
  return (
    <div>
      <section className="border-b border-border bg-[#efe9f5]">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="text-[#6d4c9a] text-5xl mb-4">✦</div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-wide mb-4">让牌阵照亮你的答案</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">在线塔罗占卜，内置 78 张牌完整牌库与正逆位解读。无需注册，全部在浏览器本地完成。</p>
          <a href="/draw" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#6d4c9a] text-white rounded-lg hover:bg-[#5a3d82] transition-colors"><Sparkles className="w-4 h-4" /> 开始抽牌</a>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-3 gap-4">
          {tools.map((t) => (
            <a key={t.href} href={t.href} className="rounded-lg border border-border bg-card p-6 hover:shadow-sm transition-shadow">
              <div className={`w-10 h-10 rounded-lg ${t.bg} flex items-center justify-center mb-3`}><t.icon className={`w-5 h-5 ${t.color}`} /></div>
              <h3 className="font-serif font-semibold mb-1">{t.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex items-center gap-2 mb-4">
          <Feather className="w-5 h-5 text-[#6d4c9a]" />
          <h2 className="font-serif text-2xl font-bold">塔罗指南</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {articles.map((a) => (
            <a key={a.href} href={a.href} className="rounded-lg border border-border bg-card p-5 hover:shadow-sm transition-shadow">
              <h3 className="font-serif font-semibold mb-1">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
