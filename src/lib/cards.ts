export interface TarotCard {
  id: number;
  name: string;
  arcana: "major" | "minor";
  suit?: string;
  keywords: string;
  upright: string;
  reversed: string;
}

export const CARDS: TarotCard[] = [
  { id: 0, name: "愚者", arcana: "major", keywords: "新的开始、冒险、纯真", upright: "崭新的旅程开启，跟随直觉勇敢迈步，保持开放与纯真。", reversed: "鲁莽冒进或犹豫不决，需要先看清方向再行动。" },
  { id: 1, name: "魔术师", arcana: "major", keywords: "创造、行动、资源", upright: "拥有实现目标所需的资源与能力，主动创造机会。", reversed: "能力被浪费或方向分散，需要聚焦真正重要的事。" },
  { id: 2, name: "女祭司", arcana: "major", keywords: "直觉、内在智慧、静观", upright: "聆听内心的声音，答案藏在潜意识里，静待时机。", reversed: "忽略直觉或信息被隐藏，需要更深入地观察。" },
  { id: 3, name: "皇后", arcana: "major", keywords: "丰盛、滋养、创造力", upright: "感受丰盛与滋养，创造力旺盛，善待自己与他人。", reversed: "过度依赖或付出失衡，需要重新关注自我需求。" },
  { id: 4, name: "皇帝", arcana: "major", keywords: "秩序、权威、稳定", upright: "建立规则与结构，承担责任，以稳定推进目标。", reversed: "控制过强或缺乏权威，需要调整权力与弹性。" },
  { id: 5, name: "教皇", arcana: "major", keywords: "传统、指引、信念", upright: "寻求经验丰富的指引，遵循传统与内心信念。", reversed: "教条僵化或方向偏离，需要重新审视既有规则。" },
  { id: 6, name: "恋人", arcana: "major", keywords: "选择、结合、爱", upright: "重要的选择与结合，跟随真心建立深层连接。", reversed: "选择冲突或关系失衡，需要诚实面对自己。" },
  { id: 7, name: "战车", arcana: "major", keywords: "意志、前进、胜利", upright: "凭借意志力掌控方向，克服阻碍取得进展。", reversed: "方向失控或动力不足，需要重新掌握节奏。" },
  { id: 8, name: "力量", arcana: "major", keywords: "勇气、耐心、温柔", upright: "以温柔而坚定的力量面对挑战，耐心化解困难。", reversed: "自我怀疑或力量内耗，需要找回内心的勇气。" },
  { id: 9, name: "隐士", arcana: "major", keywords: "内省、独处、寻找", upright: "暂别喧嚣，向内探索，独自寻找答案与智慧。", reversed: "过度孤立或逃避连接，需要在独处与交流间平衡。" },
  { id: 10, name: "命运之轮", arcana: "major", keywords: "转机、循环、契机", upright: "命运正在转动，抓住新契机，顺应变化。", reversed: "时机未到或循环停滞，耐心等待转机到来。" },
  { id: 11, name: "正义", arcana: "major", keywords: "公正、平衡、因果", upright: "以诚实与公正做决定，因果回响，问心无愧。", reversed: "偏颇或逃避责任，需要正视事实与后果。" },
  { id: 12, name: "倒吊人", arcana: "major", keywords: "暂停、换位、牺牲", upright: "暂时停下脚步，换一个角度看待，牺牲换来觉悟。", reversed: "僵持或无效等待，需要主动打破困局。" },
  { id: 13, name: "死神", arcana: "major", keywords: "结束、蜕变、重生", upright: "一个阶段自然结束，旧事让位给新的可能。", reversed: "抗拒改变或迟迟不放手，拖延只会增加消耗。" },
  { id: 14, name: "节制", arcana: "major", keywords: "调和、耐心、适中", upright: "在两端之间找到平衡，以耐心与适度推进。", reversed: "失衡或过度，需要调整节奏与资源配置。" },
  { id: 15, name: "恶魔", arcana: "major", keywords: "束缚、欲望、执念", upright: "看清被欲望或习惯束缚之处，才有挣脱的可能。", reversed: "正在挣脱束缚，或执念逐渐松动，保持警觉。" },
  { id: 16, name: "高塔", arcana: "major", keywords: "剧变、真相、崩塌", upright: "旧结构突然崩塌，真相显现，重建从废墟开始。", reversed: "危机延迟或抗拒改变，尽早主动调整更有利。" },
  { id: 17, name: "星星", arcana: "major", keywords: "希望、疗愈、指引", upright: "希望重新点亮，相信未来，沿着直觉的方向前进。", reversed: "信心低落或目标模糊，需要找回内在光亮。" },
  { id: 18, name: "月亮", arcana: "major", keywords: "幻象、不安、潜意识", upright: "真相模糊，情绪起伏，信任直觉而不过度解读。", reversed: "迷雾正在散去，看清真实后不安也会减轻。" },
  { id: 19, name: "太阳", arcana: "major", keywords: "成功、喜悦、活力", upright: "阳光灿烂，成果显现，尽情享受成功与快乐。", reversed: "喜悦被遮蔽或自信不足，重新点燃热情。" },
  { id: 20, name: "审判", arcana: "major", keywords: "觉醒、召唤、新生", upright: "过去的经历得到回应，内在觉醒，走向新阶段。", reversed: "自我批判或逃避召唤，需要原谅并向前。" },
  { id: 21, name: "世界", arcana: "major", keywords: "圆满、完成、整合", upright: "一个循环圆满完成，目标达成，收获整合的成果。", reversed: "差一步完成或迟迟不收尾，补上最后的拼图。" },
  ...buildMinor("权杖", "火", "行动与热情", 22),
  ...buildMinor("圣杯", "水", "情感与直觉", 36),
  ...buildMinor("宝剑", "风", "思维与沟通", 50),
  ...buildMinor("星币", "土", "物质与现实", 64),
];

function buildMinor(suit: string, element: string, theme: string, startId: number): TarotCard[] {
  const rankNames = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "侍从", "骑士", "王后", "国王"];
  const keywords = ["开端", "合作", "成长", "稳定", "挑战", "收获", "坚持", "速度", "回顾", "完成", "新消息", "行动者", "成熟", "权威"];
  return rankNames.map((rank, i) => ({
    id: startId + i,
    name: `${suit}${rank}`,
    arcana: "minor" as const,
    suit,
    keywords: `${rank} · ${element} · ${keywords[i]}`,
    upright: `${suit}牌组象征${theme}。此牌代表${keywords[i]}，正位时意味着相关能量顺畅流动。`,
    reversed: `${suit}牌组象征${theme}。此牌逆位时，${keywords[i]}的能量受阻或需要调整。`,
  }));
}
