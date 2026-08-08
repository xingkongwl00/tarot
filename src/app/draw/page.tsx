"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";
import { CARDS } from "@/lib/cards";
import { Sparkles, RotateCcw } from "lucide-react";

export default function Draw() {
  const [question, setQuestion] = useState("");
  const [spread, setSpread] = useState<"one" | "three">("one");
  const [result, setResult] = useState<{ card: (typeof CARDS)[0]; reversed: boolean; position: number }[]>([]);
  const [thinking, setThinking] = useState(false);

  const draw = () => {
    setThinking(true);
    setTimeout(() => {
      const count = spread === "one" ? 1 : 3;
      const pool = [...CARDS];
      const picks: typeof result = [];
      for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        picks.push({ card: pool[idx], reversed: Math.random() < 0.4, position: i + 1 });
        pool.splice(idx, 1);
      }
      setResult(picks);
      setThinking(false);
    }, 900);
  };

  const positions = ["过去", "现在", "未来"];

  return (
    <ToolPageLayout title="在线抽牌" desc="集中注意力，默念你的问题，然后抽牌">
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium mb-1 block">你的问题（可选）</label>
          <input value={question} onChange={e => setQuestion(e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="例如：我接下来三个月的工作运势如何？" />
        </div>
        <div className="flex gap-2">
          {([["one", "单张"], ["three", "三张牌阵"]] as const).map(([v, label]) => (
            <button key={v} onClick={() => setSpread(v)} className={`px-4 py-2 text-sm rounded-lg cursor-pointer ${spread === v ? "bg-[#6d4c9a] text-white" : "bg-muted hover:bg-muted/80"}`}>{label}</button>
          ))}
        </div>
        <button onClick={draw} disabled={thinking} className="w-full py-2.5 bg-[#6d4c9a] text-white rounded-lg font-medium hover:bg-[#5a3d82] disabled:opacity-60 transition-colors cursor-pointer flex items-center justify-center gap-2">
          {thinking ? <><RotateCcw className="w-4 h-4 animate-spin" /> 洗牌中...</> : <><Sparkles className="w-4 h-4" /> 开始抽牌</>}
        </button>

        {result.length > 0 && (
          <div className="space-y-4 pt-2">
            {result.map((r, i) => (
              <div key={i} className="border border-border rounded-lg overflow-hidden">
                <div className="bg-[#6d4c9a] text-white px-4 py-2 flex items-center justify-between">
                  <span className="font-medium">{spread === "three" ? positions[i] : "今日指引"}</span>
                  <span className="text-xs">{r.reversed ? "逆位" : "正位"}</span>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold">{r.card.name}</h3>
                    <span className="text-xs text-muted-foreground">{r.card.keywords}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.reversed ? r.card.reversed : r.card.upright}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
