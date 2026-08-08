"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";
import { CARDS } from "@/lib/cards";
import { Sparkles } from "lucide-react";

export default function Daily() {
  const [card, setCard] = useState<typeof CARDS[0] | null>(null);
  const [reversed, setReversed] = useState(false);
  const [loading, setLoading] = useState(false);

  const draw = () => {
    setLoading(true);
    setTimeout(() => {
      setCard(CARDS[Math.floor(Math.random() * CARDS.length)]);
      setReversed(Math.random() < 0.4);
      setLoading(false);
    }, 700);
  };

  return (
    <ToolPageLayout title="每日一牌" desc="抽取今天的指引牌，点亮今日能量">
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <button onClick={draw} disabled={loading} className="w-full py-2.5 bg-[#6d4c9a] text-white rounded-lg font-medium hover:bg-[#5a3d82] disabled:opacity-60 transition-colors cursor-pointer">
          {loading ? "洗牌中..." : "抽取今日牌"}
        </button>
        {card && (
          <div className="text-center border border-border rounded-lg p-8 bg-[#efe9f5] space-y-3">
            <div className="text-2xl">{reversed ? "▼" : "▲"}</div>
            <div className={`font-serif text-3xl font-bold ${reversed ? "text-[#b3422d]" : "text-[#6d4c9a]"}`}>{card.name}</div>
            <div className="text-xs text-muted-foreground">{reversed ? "逆位" : "正位"} · {card.keywords}</div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">{reversed ? card.reversed : card.upright}</p>
            <Sparkles className="w-5 h-5 text-[#6d4c9a] mx-auto mt-2" />
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
