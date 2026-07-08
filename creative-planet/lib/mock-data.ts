export type Character = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  ability: string;
  personality: string;
  dream: string;
  likes: string;
  fears: string;
};

export type Story = {
  id: string;
  title: string;
  cover: string;
  color: string;
  characterId: string;
  pages: { image: string; text: string }[];
};

export type WorldItem = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string;
};

export const characters: Character[] = [
  {
    id: "c1",
    name: "焰尾龙·可可",
    emoji: "🐉",
    color: "#FF9F6B",
    ability: "喷出会发光的火焰",
    personality: "勇敢又有点害羞",
    dream: "找到传说中的星海",
    likes: "在云朵上打滚",
    fears: "黑暗的洞穴",
  },
  {
    id: "c2",
    name: "铁皮书包侠",
    emoji: "🤖",
    color: "#6C63FF",
    ability: "背包能变出任何文具",
    personality: "认真又爱开玩笑",
    dream: "帮所有同学找到答案",
    likes: "解开难题",
    fears: "考试忘带橡皮",
  },
  {
    id: "c3",
    name: "星际发明家 诺娃",
    emoji: "👽",
    color: "#4DABF7",
    ability: "用星尘制造机器",
    personality: "好奇心爆棚",
    dream: "造一艘能装下全宇宙朋友的飞船",
    likes: "收集奇怪的零件",
    fears: "机器人罢工",
  },
];

export const stories: Story[] = [
  {
    id: "s1",
    title: "龙之谷的秘密",
    cover: "🐉",
    color: "#FF9F6B",
    characterId: "c1",
    pages: [
      { image: "🌋", text: "在云雾缭绕的龙之谷，住着一只会发光的小龙——可可。" },
      { image: "🔥", text: "可可最特别的地方，是它喷出的火焰会闪闪发光，像星星洒落一样。" },
      { image: "☁️", text: "有一天，可可决定飞去传说中的星海，那里藏着它一直寻找的答案。" },
      { image: "🕳️", text: "路上，它遇到了一个黑漆漆的山洞，洞里传来奇怪的声音，可可有点害怕。" },
      { image: "✨", text: "但它想起朋友们的鼓励，鼓起勇气点亮了自己的尾巴，照亮了整个山洞。" },
      { image: "🌊", text: "最终，可可找到了星海——原来星海就是无数只小龙的光聚在一起。" },
    ],
  },
  {
    id: "s2",
    title: "未来校园大冒险",
    cover: "🏫",
    color: "#6C63FF",
    characterId: "c2",
    pages: [
      { image: "🏫", text: "铁皮书包侠是未来校园里最受欢迎的伙伴，它的背包能变出任何文具。" },
      { image: "📚", text: "有一天，全校的答案都消失了，没有人知道今天的作业是什么。" },
      { image: "🧩", text: "书包侠决定挨个教室寻找线索，把碎片一点点拼凑起来。" },
      { image: "😱", text: "它发现最大的困难是——答案被锁在了一台故障的机器人心脏里。" },
      { image: "🔧", text: "书包侠用背包变出工具，耐心地修好了机器人，答案重新出现。" },
      { image: "🎉", text: "从此，书包侠成了全校最信赖的朋友，答案再也没有丢失过。" },
    ],
  },
];

export const worlds: WorldItem[] = [
  { id: "w1", name: "龙之谷", emoji: "🏔️", color: "#FF9F6B", description: "云雾缭绕，住着会发光的小龙" },
  { id: "w2", name: "未来校园", emoji: "🏫", color: "#6C63FF", description: "机器人和孩子一起上课的地方" },
  { id: "w3", name: "火星城市", emoji: "🪐", color: "#4DABF7", description: "红色土地上的透明穹顶城市" },
];

export const inspirationCards = [
  { id: "i1", title: "创造一个机器人", emoji: "🤖" },
  { id: "i2", title: "创造一个新生物", emoji: "🐲" },
  { id: "i3", title: "设计未来校园", emoji: "🏫" },
  { id: "i4", title: "设计火星城市", emoji: "🪐" },
];

export const monthlyChallenge = {
  title: "未来校园",
  description: "设计一所属于未来的学校，机器人、飞行课桌都可以出现",
  emoji: "🏫",
};

export type CoachStage = "观察" | "想象" | "关联" | "冲突" | "解决" | "表达";

export const coachStages: CoachStage[] = ["观察", "想象", "关联", "冲突", "解决", "表达"];

export const coachQuestions: Record<CoachStage, string> = {
  观察: "我发现你创造了一个新伙伴。它最特别的地方是什么？",
  想象: "如果它有一个超能力，你希望是什么？",
  关联: "它最好的朋友是谁？它们是怎么认识的？",
  冲突: "它遇到过最大的困难是什么？",
  解决: "它最后是怎么解决这个困难的？",
  表达: "如果把这个故事讲给别人听，你会怎么开头？",
};
