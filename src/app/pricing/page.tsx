"use client";

import { Check, ExternalLink } from "lucide-react";

const plans = [
  { name: "免费", price: "¥0", period: "永久", desc: "基础占卜体验", features: ["单张/三张牌阵", "78 张牌意查询", "每日一牌", "每日 5 次抽牌"], cta: "当前套餐", popular: false },
  { name: "高级会员", price: "¥29", period: "/月", desc: "深度解读与无限抽牌", features: ["不限次数抽牌", "专属牌阵解读", "占卜记录保存", "优先新增功能"], cta: "订阅高级会员", popular: true },
  { name: "年度会员", price: "¥199", period: "/年", desc: "最优惠（省 43%）", features: ["包含高级会员全部功能", "专属咨询通道", "月度运势报告"], cta: "订阅年度会员", popular: false },
];

export default function Pricing() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl font-bold tracking-tight mb-3">简洁定价</h1>
        <p className="text-muted-foreground">先免费体验，需要深度解读再升级</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
        {plans.map(plan => (
          <div key={plan.name} className={`relative rounded-lg border p-6 ${plan.popular ? "border-[#6d4c9a] shadow-lg shadow-[#6d4c9a]/10 scale-[1.02]" : "border-border bg-card"}`}>
            {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6d4c9a] text-white text-xs font-medium px-3 py-1 rounded-full">推荐</div>}
            <h3 className="font-serif font-semibold text-lg mb-1">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{plan.desc}</p>
            <div className="flex items-baseline gap-1 mb-6"><span className="text-3xl font-bold">{plan.price}</span>{plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}</div>
            <ul className="space-y-2.5 mb-6">{plan.features.map(f => <li key={f} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-[#6d4c9a] mt-0.5 shrink-0" /><span>{f}</span></li>)}</ul>
            {plan.name !== "免费" ? (
              <a href="https://ifdian.net/a/hzyhhh" target="_blank" className="w-full py-2.5 rounded-lg text-sm font-medium bg-[#6d4c9a] text-white hover:bg-[#5a3d82] transition-colors inline-flex items-center justify-center gap-2"><ExternalLink className="w-4 h-4" /> {plan.cta}</a>
            ) : <div className="w-full py-2.5 rounded-lg text-sm font-medium text-center bg-muted text-muted-foreground">{plan.cta}</div>}
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">通过爱发电安全支付，支持微信/支付宝。订阅后会员状态自动同步到当前浏览器。</p>
    </div>
  );
}
