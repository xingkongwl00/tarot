"use client";

import { ReactNode } from "react";

export default function ToolPageLayout({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground text-sm">{desc}</p>
      </div>
      {children}
    </div>
  );
}
