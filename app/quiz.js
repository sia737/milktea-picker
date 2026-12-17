// 奶茶人格小测试：10 道性格题 → 6 种奶茶人格
// 纯数据 + 纯函数，无 DOM；人格的 cats/tastes 会喂给推荐引擎做软加权。

export const PERSONAS = {
  tea: {
    id: "tea", emoji: "🍵",
    name: "佛系清茶仙", nameEn: "Zen Tea Sage",
    desc: "表面云淡风轻，心里戏其实很多。不追热闹，但一开口往往说到点子上。",
    descEn: "Looks totally chill, but there's a whole drama running in your head. You skip the noise — yet when you speak, it lands.",
    keys: "通透 · 克制 · 回甘", keysEn: "Clear · Restrained · Sweet aftertaste",
    motto: "「随便，都行。」（其实心里早有答案）", mottoEn: "\"Whatever works.\" (You already know the answer.)",
    order: "三分糖 · 不加料", orderEn: "30% sugar · no toppings",
    cats: ["puretea", "lightmilk"], tastes: ["bitter", "fresh"],
    picks: ["chagee-boyajuexian", "puretea-lvyan"],
    picksFallback: ["伯牙绝弦", "纯绿妍茶后"],
  },
  creamy: {
    id: "creamy", emoji: "🧁",
    name: "奶盖软糖治愈系", nameEn: "Creamy Soft-Hearted",
    desc: "人群里那个会默默递纸巾的人。第一口一定要先尝到奶盖，就像你总是先照顾别人的情绪。",
    descEn: "You're the one quietly handing out tissues. You always taste the foam first — just like you always look after everyone else's feelings first.",
    keys: "温柔 · 绵密 · 会疼人", keysEn: "Gentle · Velvety · Caring",
    motto: "「你先吃。」", mottoEn: "\"You go first.\"",
    order: "五分糖 · 加奶盖", orderEn: "50% sugar · extra foam",
    cats: ["cheesefoam", "latte"], tastes: ["rich", "sweet"],
    picks: ["cheesefoam", "latte"],
    picksFallback: ["芝士奶盖四季春", "四季春玛奇朵"],
  },
  fruity: {
    id: "fruity", emoji: "🍇",
    name: "多肉水果精", nameEn: "Fruity Explorer",
    desc: "哪家出了新品你第一个知道，朋友圈里一半的热闹都是你带的。",
    descEn: "You're always the first to know about a new drop — and half the fun in every group chat comes from you.",
    keys: "鲜活 · 好奇 · 超会玩", keysEn: "Fresh · Curious · Fun",
    motto: "「这个新出的必须试试！」", mottoEn: "\"We HAVE to try this new one!\"",
    order: "七分糖 · 加椰果", orderEn: "70% sugar · add nata de coco",
    cats: ["fruittea", "mango"], tastes: ["sweet", "fresh"],
    picks: ["fruittea"],
    picksFallback: ["多肉葡萄", "杨枝甘露"],
  },
  pearl: {
    id: "pearl", emoji: "🧋",
    name: "珍珠嚼嚼收藏家", nameEn: "Chewy Pearl Collector",
    desc: "没东西嚼的奶茶不叫奶茶。做事也一样——认准了，就一定要有结果。",
    descEn: "A milk tea with nothing to chew isn't a milk tea. Same with work: once you're on it, you finish it.",
    keys: "扎实 · 满足 · 有韧性", keysEn: "Grounded · Satisfied · Gritty",
    motto: "「……不够，再来一份。」", mottoEn: "\"...not enough. One more.\"",
    order: "全糖 · 珍珠双份", orderEn: "Full sugar · double pearls",
    cats: ["milktea", "taro"], tastes: ["sweet", "rich"],
    picks: ["milktea"],
    picksFallback: ["珍珠奶茶", "芋泥波波奶茶"],
  },
  coffee: {
    id: "coffee", emoji: "☕",
    name: "冰美式续命战士", nameEn: "Iced Americano Warrior",
    desc: "别人靠睡觉，你靠咖啡因。脑子里同时开着十个窗口也不卡。",
    descEn: "Others run on sleep; you run on caffeine. Ten browser tabs in your head and still no lag.",
    keys: "清醒 · 高效 · 利落", keysEn: "Sharp · Efficient · Decisive",
    motto: "「我没事，还能再干两小时。」", mottoEn: "\"I'm fine. Two more hours, easy.\"",
    order: "冰美式 · 不加糖", orderEn: "Iced americano · no sugar",
    cats: ["americano", "latte", "coconut"], tastes: ["bitter"],
    picks: ["americano", "coconut"],
    picksFallback: ["冰美式", "生椰拿铁"],
  },
  lemon: {
    id: "lemon", emoji: "🍋",
    name: "酸爽柠檬吐槽机", nameEn: "Zesty Lemon Snarker",
    desc: "一句话就能让全场气氛松下来。嘴上不饶人，心里比谁都软。",
    descEn: "One line from you and the whole room relaxes. Sharp tongue, softest heart.",
    keys: "直爽 · 解腻 · 嘴硬心软", keysEn: "Blunt · Refreshing · Soft inside",
    motto: "「不是，你这就不对了吧？」", mottoEn: "\"Hold on, that's not right, is it?\"",
    order: "三分糖 · 多冰", orderEn: "30% sugar · extra ice",
    cats: ["lemontea", "yakult"], tastes: ["sour", "fresh"],
    picks: ["lemontea", "yakult"],
    picksFallback: ["冰鲜柠檬水", "柠檬养乐多"],
  },
};

// 计分平手时的优先顺序
export const PERSONA_ORDER = ["tea", "creamy", "fruity", "pearl", "coffee", "lemon"];

// 10 道题：opts 每项含 t(中文) / te(英文) / p(对应人格)
export const QUIZ = [
  {
    q: "周一早上闹钟响了第 5 遍，你的第一反应是？",
    qe: "Monday alarm, 5th snooze. Your first reaction?",
    opts: [
      { t: "再躺 5 分钟，让灵魂先归位", te: "Five more minutes — let my soul catch up", p: "tea" },
      { t: "直接弹起来，今天有大事要干", te: "Up instantly — big day ahead", p: "coffee" },
      { t: "边骂边爬起来", te: "Up, but complaining the whole way", p: "lemon" },
      { t: "已经开始想中午吃啥了", te: "Already thinking about lunch", p: "pearl" },
    ],
  },
  {
    q: "朋友第一次见你，通常会形容你——",
    qe: "A friend meeting you for the first time would say you're —",
    opts: [
      { t: "软软的，像块棉花糖", te: "Soft, like a marshmallow", p: "creamy" },
      { t: "话多爱笑，气氛组担当", te: "Talkative, the one who lifts the mood", p: "fruity" },
      { t: "有点慢热，熟了特别能闹", te: "Quiet at first, wild once you warm up", p: "pearl" },
      { t: "看着淡定，心里戏很多", te: "Looks calm, lots going on inside", p: "tea" },
    ],
  },
  {
    q: "周末你最理想的状态是？",
    qe: "Your ideal weekend looks like —",
    opts: [
      { t: "泡杯茶看本书，谁也别找我", te: "Tea, a book, and nobody bothering me", p: "tea" },
      { t: "窝在沙发追剧，配点甜的", te: "Curled up watching shows with something sweet", p: "creamy" },
      { t: "出门探店，打卡新联名", te: "Out exploring new spots and collabs", p: "fruity" },
      { t: "约朋友吃顿好的再续摊", te: "A big meal with friends, then round two", p: "pearl" },
    ],
  },
  {
    q: "点奶茶时，你对甜度的态度是？",
    qe: "How do you feel about sugar level?",
    opts: [
      { t: "五分刚好，温柔不齁", te: "50% — gentle, never cloying", p: "creamy" },
      { t: "无糖或三分，能喝出茶味就行", te: "Zero or 30% — I want to taste the tea", p: "tea" },
      { t: "七分，果茶不甜等于白喝", te: "70% — unsweetened fruity tea is a waste", p: "fruity" },
      { t: "全糖，生活已经够苦了", te: "Full sugar — life is bitter enough", p: "pearl" },
    ],
  },
  {
    q: "排队时前面有人插队，你的反应是？",
    qe: "Someone cuts the line in front of you. You —",
    opts: [
      { t: "懒得计较，反正也不急", te: "Not worth it, I'm not in a rush anyway", p: "tea" },
      { t: "心里吐槽但不说，默默翻个白眼", te: "Silently judging, with an internal eye roll", p: "creamy" },
      { t: "直接开口：“麻烦去后面排队”", te: "Speak up: \"The line starts back there\"", p: "lemon" },
      { t: "火大，但看到新出的产品就不气了", te: "Annoyed — but the new release makes me forget", p: "fruity" },
    ],
  },
  {
    q: "团队里你更像谁？",
    qe: "In a team, you're the one who —",
    opts: [
      { t: "照顾每个人情绪的那个", te: "Looks after everyone's mood", p: "creamy" },
      { t: "带来新点子和热闹的那个", te: "Brings the new ideas and the energy", p: "fruity" },
      { t: "定节奏、扛事的那个", te: "Sets the pace and carries the load", p: "coffee" },
      { t: "认准一样就停不下来的那个", te: "Locks onto one thing and won't stop", p: "pearl" },
    ],
  },
  {
    q: "压力山大的 deadline 前，你会？",
    qe: "Before a crushing deadline, you —",
    opts: [
      { t: "关掉消息，静下心慢慢搞定", te: "Mute everything and calmly get it done", p: "tea" },
      { t: "一边焦虑一边硬撑", te: "Anxious but pushing through anyway", p: "creamy" },
      { t: "疯狂吐槽，吐槽完反而好了", te: "Rant about it, then feel fine", p: "lemon" },
      { t: "灌杯咖啡直接开干", te: "Chug a coffee and just charge in", p: "coffee" },
    ],
  },
  {
    q: "你觉得自己最“上头”的瞬间是？",
    qe: "Your most adrenal moment is —",
    opts: [
      { t: "抢到限量款/限时联名，心跳加速", te: "Snagging a limited-edition collab — heart rate up", p: "fruity" },
      { t: "把一件事从头到尾做完，满足感爆棚", te: "Finishing something start to finish", p: "pearl" },
      { t: "一口气清完待办，效率高到飞起", te: "Clearing the whole to-do list in one go", p: "coffee" },
      { t: "终于把憋着的话说出口，整个人都轻了", te: "Finally saying the thing you'd been holding in", p: "lemon" },
    ],
  },
  {
    q: "朋友圈里，你最常发的是？",
    qe: "What you post most on social media —",
    opts: [
      { t: "猫猫狗狗 + 睡着的自己", te: "Pets + yourself passed out", p: "creamy" },
      { t: "美食打卡 + 朋友合照", te: "Food check-ins + group photos", p: "fruity" },
      { t: "深夜吐槽 + 沙雕表情包", te: "Late-night rants + cursed memes", p: "lemon" },
      { t: "早起打卡 / 学习进度 / 效率分享", te: "Early-morning check-ins / study progress", p: "coffee" },
    ],
  },
  {
    q: "用一句话总结你的人生信条——",
    qe: "Your life motto in one sentence —",
    opts: [
      { t: "有话直说，不爽就讲", te: "Say it straight — if it bothers you, speak up", p: "lemon" },
      { t: "认准的事，就一定做完", te: "Once I commit, I finish it", p: "pearl" },
      { t: "慢一点没关系，舒服最重要", te: "Slower is fine — comfort comes first", p: "tea" },
      { t: "想做的事，现在就去做", te: "If you want it, do it now", p: "coffee" },
    ],
  },
];

// 计分：每题选一个选项，对应人格 +1；最高分胜出，平手按 PERSONA_ORDER 取靠前
export function scoreQuiz(answers) {
  const score = {};
  PERSONA_ORDER.forEach((id) => { score[id] = 0; });
  (answers || []).forEach((opt) => {
    if (opt && score[opt.p] != null) score[opt.p] += 1;
  });
  let best = PERSONA_ORDER[0];
  let bestN = -1;
  for (const id of PERSONA_ORDER) {
    if (score[id] > bestN) { bestN = score[id]; best = id; }
  }
  return { persona: best, score };
}

export function validPersona(id) {
  return Object.prototype.hasOwnProperty.call(PERSONAS, id);
}
