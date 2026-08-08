"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";
import { CARDS } from "@/lib/cards";

export default function Cards() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [suit, setSuit] = useState<string>("全部");

  const suits = ["全部", "大阿尔卡纳", "权杖", "圣杯", "宝剑", "星币"];
  const filtered = CARDS.filter(c => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q);
    const matchSuit =
      suit === "全部" ? true :
      suit === "大阿尔卡纳" ? c.arcana === "major" :
      c.suit === suit;
    return matchQ && matchSuit;
  });

  return (
    <ToolPageLayout title="牌意查询" desc="78 张塔罗牌正逆位含义速查">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input value={query} onChange={e => setQuery(e.target.value)} className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="搜索牌名或关键词..." />
          <div className="flex gap-2 flex-wrap">
            {suits.map(s => <button key={s} onClick={() => setSuit(s)} className={`px-3 py-1.5 text-sm rounded-lg cursor-pointer ${suit === s ? "bg-[#6d4c9a] text-white" : "bg-muted hover:bg-muted/80"}`}>{s}</button>)}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {filtered.map(c => (
            <div key={c.id} className="border border-border rounded-lg bg-card">
              <button onClick={() => setExpanded(expanded === c.id ? null : c.id)} className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer">
                <span className="font-serif font-semibold">{c.name}</span>
                <span className="text-xs text-muted-foreground">{c.keywords}</span>
              </button>
              {expanded === c.id && (
                <div className="px-4 pb-4 space-y-2 text-sm">
                  <p className="text-muted-foreground"><span className="text-[#6d4c9a] font-medium">正位：</span>{c.upright}</p>
                  <p className="text-muted-foreground"><span className="text-[#b3422d] font-medium">逆位：</span>{c.reversed}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
}
