/* ============================================================
   一元一辅 · 单词记忆卡
   ------------------------------------------------------------
   架构说明：
   - 数据层 api() 默认走内置 Mock（localStorage 持久化，模拟网络延迟）
   - 接真实后端时，在页面注入 window.WC_API_BASE 即可切换为 fetch 请求
   - 接口契约与需求文档一致：
       GET   /api/user/profile
       GET   /api/groups
       GET   /api/group/:id/words
       PATCH /api/word/:id/status
       POST  /api/user/action
   ============================================================ */

import { badgeSVG, wordGlyph, hasRealGlyph } from "./art";

interface WordCard {
  id: string;
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  exampleEn: string;
  exampleZh: string;
  mnemonic: string;
  status: WordStatus;
  groupId: string;
}
type WordStatus = "new" | "weak" | "familiar" | "mastered";

interface WordGroup {
  id: string;
  name: string;
  description: string;
  wordIds: string[];
  book?: string;
  label?: string;
}

type Rarity = "common" | "rare" | "epic" | "legendary";

interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  rarity: Rarity;
  icon: string;
  cond: string;
  points: number;
}

interface BadgeRecord extends BadgeDef {
  unlocked: boolean;
  unlockedAt?: string;
}

interface UserProfile {
  userId: string;
  nickname: string;
  level: number;
  levelName: string;
  totalPoints: number;
  todayPoints: number;
  streakDays: number;
  learnedCount: number;
  masteredCount: number;
  badges: string[];
  lastStudyDate: string | null;
}

interface ActionResult {
  pointsEarned: number;
  actionPoints?: number;
  badgePoints?: number;
  newBadges: string[];
  levelUp: boolean;
  level?: number;
  levelName?: string;
}

/* ================= 配置 ================= */

const LEVELS: { lv: number; name: string; min: number }[] = [
  { lv: 1, name: "单词新人", min: 0 },
  { lv: 2, name: "单词玩家", min: 100 },
  { lv: 3, name: "单词练习生", min: 300 },
  { lv: 4, name: "单词猎手", min: 700 },
  { lv: 5, name: "单词达人", min: 1200 },
  { lv: 6, name: "单词先锋", min: 2000 },
  { lv: 7, name: "单词指挥官", min: 3200 },
  { lv: 8, name: "单词大师", min: 4800 },
  { lv: 9, name: "单词传奇", min: 7200 },
];

const BADGES: BadgeDef[] = [
  { id: "hello", name: "初次见面", desc: "别问，问就是开始背单词了。", rarity: "common", icon: "🎈", cond: "第一次学习单词", points: 50 },
  { id: "first", name: "第一张卡", desc: "第一张卡，手感找到了。", rarity: "common", icon: "🃏", cond: "完成第一个单词学习", points: 30 },
  { id: "sound", name: "发音小能手", desc: "发音按钮已被我点爆。", rarity: "common", icon: "🎧", cond: "点击发音 10 次", points: 100 },
  { id: "day1", name: "坚持一天", desc: "今天也在悄悄变强。", rarity: "common", icon: "📅", cond: "连续学习 1 天", points: 20 },
  { id: "ten", name: "初露锋芒", desc: "十个词，稳稳拿下。", rarity: "common", icon: "⭐", cond: "掌握 10 个单词", points: 80 },
  { id: "week", name: "一周达人", desc: "连续 7 天，能量满格。", rarity: "rare", icon: "💫", cond: "连续学习 7 天", points: 150 },
  { id: "fifty", name: "单词新手", desc: "五十个词已入库。", rarity: "common", icon: "📚", cond: "累计学习 50 个单词", points: 100 },
  { id: "group", name: "全组通关", desc: "一组打完，收工。", rarity: "rare", icon: "🏁", cond: "完成一个卡组一轮", points: 200 },
  { id: "morning", name: "清晨学习者", desc: "天还没亮，我先亮了。", rarity: "common", icon: "🌅", cond: "早 7 点前完成学习", points: 60 },
  { id: "night", name: "夜读之星", desc: "夜里也在偷偷卷。", rarity: "common", icon: "🌙", cond: "晚 21 点后完成学习", points: 60 },
  { id: "hunter", name: "单词猎手", desc: "单词库正在被你清空。", rarity: "rare", icon: "🏹", cond: "累计学习 200 个单词", points: 300 },
  { id: "bounce", name: "不倒翁", desc: "不会就不会，会了就全会。", rarity: "rare", icon: "🫧", cond: "同一单词从「不会」改为「掌握」", points: 150 },
];

const BADGE_MAP: Record<string, BadgeDef> = {};
BADGES.forEach((b) => (BADGE_MAP[b.id] = b));

/* ================= 内置词库 ================= */

import { PEP6A } from "./words.js";

const BOOKS = [
  { id: "pep6a", name: "人教 · 六上", hint: "Unit 1–6" },
  { id: "ext", name: "拓展包", hint: "综合 · 易错" },
];

function w(
  id: string, groupId: string, word: string, phonetic: string, pos: string,
  meaning: string, exampleEn: string, exampleZh: string, mnemonic: string
): WordCard {
  return { id, groupId, word, phonetic, pos, meaning, exampleEn, exampleZh, mnemonic, status: "new" };
}

const SEED_WORDS: WordCard[] = [
  /* --- Unit 1 · 校园里 --- */
  w("w01", "g1", "borrow", "/ˈbɒrəʊ/", "v.", "借入；借用", "Could I borrow your pen?", "我能借你的笔吗？", "bor-row 读作「包肉」——借了东西要还，不然肉包子打狗。"),
  w("w02", "g1", "library", "/ˈlaɪbrəri/", "n.", "图书馆", "I read books in the library.", "我在图书馆看书。", "li-bra-ry 像「来不来了」——天天都来，图书馆来不来了。"),
  w("w03", "g1", "between", "/bɪˈtwiːn/", "prep.", "在……之间", "The ball is between the two chairs.", "球在两张椅子之间。", "be-tween「逼特温」——被夹在两个中间，挤得特别温。"),
  w("w04", "g1", "together", "/təˈɡeðə(r)/", "adv.", "一起；共同", "We study together every day.", "我们每天一起学习。", "to-get-her「去得到她」——一起才拿得到。"),
  w("w05", "g1", "subject", "/ˈsʌbdʒɪkt/", "n.", "科目；主题", "My favourite subject is English.", "我最喜欢的科目是英语。", "sub-ject「杀不掉的课」——科目嘛，永远杀不掉。"),
  w("w06", "g1", "difficult", "/ˈdɪfɪkəlt/", "adj.", "困难的；难对付的", "This question is difficult.", "这道题很难。", "di-ffi-cult「地肥裤头」——难题把裤子都磨破了。"),
  w("w07", "g1", "remember", "/rɪˈmembə(r)/", "v.", "记得；记住", "I remember your name.", "我记得你的名字。", "re-mem-ber「蕊门伯」——记忆像门一样，推开就记住。"),
  w("w08", "g1", "mistake", "/mɪˈsteɪk/", "n.", "错误", "Don't be afraid of mistakes.", "别怕犯错。", "mis-take「米斯特克」——把米撒错了地方，就是失误。"),
  w("w09", "g1", "practise", "/ˈpræktɪs/", "v.", "练习", "I practise English every day.", "我每天练英语。", "pra-ctise「不来可太死」——不来练就完蛋。"),
  w("w10", "g1", "answer", "/ˈɑːnsə(r)/", "v./n.", "回答；答案", "Please answer my question.", "请回答我的问题。", "an-swer「俺思索」——想清楚了才回答。"),
  w("w11", "g1", "question", "/ˈkwestʃən/", "n.", "问题", "Can I ask a question?", "我能问个问题吗？", "quest-ion「快思特」——像做任务一样，赶快想。"),
  w("w12", "g1", "finish", "/ˈfɪnɪʃ/", "v.", "完成；结束", "I finish my homework at eight.", "我八点写完作业。", "fi-nish「非你死」——不写完，誓不罢休。"),

  /* --- Unit 2 · 天气与自然 --- */
  w("w13", "g2", "weather", "/ˈweðə(r)/", "n.", "天气", "The weather is nice today.", "今天天气很好。", "wea-ther「喂着」——天气好坏，要天天喂着看。"),
  w("w14", "g2", "umbrella", "/ʌmˈbrelə/", "n.", "雨伞", "Take an umbrella with you.", "带把伞。", "um-brel-la「俺不来了」——下雨了，俺不来了。"),
  w("w15", "g2", "sunshine", "/ˈsʌnʃaɪn/", "n.", "阳光", "I love the sunshine in spring.", "我喜欢春天的阳光。", "sun-shine「闪晒」——太阳一闪一闪地晒。"),
  w("w16", "g2", "cloudy", "/ˈklaʊdi/", "adj.", "多云的", "It's cloudy this morning.", "今早多云。", "cloud-y「克劳迪」——云把他盖住了。"),
  w("w17", "g2", "forest", "/ˈfɒrɪst/", "n.", "森林", "We walked in the forest.", "我们在森林里散步。", "for-rest「佛瑞斯特」——森林里正好休息。"),
  w("w18", "g2", "mountain", "/ˈmaʊntən/", "n.", "山；山脉", "The mountain is very high.", "这座山很高。", "mount-ain「猫登山」——猫爬上去就成山了。"),
  w("w19", "g2", "river", "/ˈrɪvə(r)/", "n.", "河；江", "The river runs through the city.", "这条河穿过城市。", "ri-ver「日味儿」——河水晒出太阳味儿。"),
  w("w20", "g2", "season", "/ˈsiːzn/", "n.", "季节", "Autumn is my favourite season.", "秋天是我最喜欢的季节。", "sea-son「喜子」——大海的儿子，分四季长大。"),
  w("w21", "g2", "protect", "/prəˈtekt/", "v.", "保护", "We should protect the earth.", "我们应该保护地球。", "pro-te-ct「不来的」——保护，就是把危险挡在门外。"),
  w("w22", "g2", "environment", "/ɪnˈvaɪrənmənt/", "n.", "环境", "Keep the environment clean.", "保持环境干净。", "environ-ment「硬外柔门」——外面硬邦邦，门里要柔和。"),
  w("w23", "g2", "temperature", "/ˈtemprətʃə(r)/", "n.", "温度；气温", "The temperature is falling.", "温度在下降。", "tem-pera-ture「太怕热」——温度一高就太怕热。"),
  w("w24", "g2", "wonderful", "/ˈwʌndəfl/", "adj.", "极好的；精彩的", "What a wonderful day!", "多美好的一天！", "wonder-ful「万德福」——万分德行，福气满满。"),

  /* --- 期末高频易错 --- */
  w("w25", "g3", "receive", "/rɪˈsiːv/", "v.", "收到；接到", "I received a letter yesterday.", "我昨天收到一封信。", "rec-eive「蕊媳妇」——收到媳妇寄来的信。拼写记 i 在 e 前。"),
  w("w26", "g3", "beautiful", "/ˈbjuːtɪfl/", "adj.", "美丽的", "She has a beautiful voice.", "她的声音很美。", "beau-ti-ful「彪体佛」——美到让人变佛。注意 beau 三连元音。"),
  w("w27", "g3", "because", "/bɪˈkɒz/", "conj.", "因为", "I stayed home because it rained.", "因为下雨，我待在家里。", "be-cause「必靠死」——因为所以，必须靠它。"),
  w("w28", "g3", "favourite", "/ˈfeɪvərɪt/", "adj.", "最喜爱的", "Blue is my favourite colour.", "蓝色是我最喜欢的颜色。", "favour-ite「飞佛爱他」——最爱的那个他。英式 -ourite 别写错。"),
  w("w29", "g3", "delicious", "/dɪˈlɪʃəs/", "adj.", "美味的", "The soup is delicious.", "这汤很好喝。", "de-li-cious「地里馊死」——地里放馊了？反着记，越记越牢。"),
  w("w30", "g3", "interesting", "/ˈɪntrəstɪŋ/", "adj.", "有趣的", "The story is very interesting.", "这故事很有趣。", "inter-est-ing「印特瑞斯汀」——有趣的东西印在脑子里。"),
  w("w31", "g3", "different", "/ˈdɪfrənt/", "adj.", "不同的", "We have different ideas.", "我们有不同的想法。", "di-fferen-t「地弗润特」——地不一样，所以不同。"),
  w("w32", "g3", "exercise", "/ˈeksəsaɪz/", "n./v.", "锻炼；练习", "I exercise every morning.", "我每天早上锻炼。", "ex-er-cise「一个赛死」——练一个就能赛过死。"),
  w("w33", "g3", "important", "/ɪmˈpɔːtnt/", "adj.", "重要的", "Health is more important.", "健康更重要。", "im-port-ant「硬跑ten」——重要的事，硬跑十趟。"),
  w("w34", "g3", "tomorrow", "/təˈmɒrəʊ/", "adv.", "明天", "See you tomorrow.", "明天见。", "to-mor-row「吐猫肉」——明天要吐猫肉（当然是假的）。"),
];

const SEED_GROUPS: WordGroup[] = [
  { id: "g1", book: "ext", label: "校园综合", name: "Unit 1 · 校园里", description: "上课、借东西、记笔记", wordIds: SEED_WORDS.filter((x) => x.groupId === "g1").map((x) => x.id) },
  { id: "g2", book: "ext", label: "天气自然", name: "Unit 2 · 天气与自然", description: "气候、山河、环保", wordIds: SEED_WORDS.filter((x) => x.groupId === "g2").map((x) => x.id) },
  { id: "g3", book: "ext", label: "期末易错", name: "期末高频易错", description: "拼写和读音最容易翻车的词", wordIds: SEED_WORDS.filter((x) => x.groupId === "g3").map((x) => x.id) },
];

/* --- 人教版六上：把 UnitSeed 展开成词卡与单元组 --- */
const PEP_WORDS: WordCard[] = [];
const PEP_GROUPS: WordGroup[] = PEP6A.map((u) => {
  const ids: string[] = [];
  u.words.forEach((row, i) => {
    const id = u.id + "_" + String(i + 1).padStart(2, "0");
    PEP_WORDS.push({
      id, groupId: u.id, word: row[0], phonetic: row[1], pos: row[2], meaning: row[3],
      exampleEn: row[4], exampleZh: row[5], mnemonic: row[6], status: "new",
    });
    ids.push(id);
  });
  return {
    id: u.id, book: "pep6a", label: u.no.replace("Unit ", "U") + " " + u.label,
    name: u.no + " · " + u.title, description: u.desc, wordIds: ids,
  } as WordGroup;
});

/* ================= Mock 数据层（模拟服务端） ================= */

const STORE_KEY = "wc_mock_v1";

function CATALOG_WORDS(): WordCard[] { return SEED_WORDS.concat(PEP_WORDS); }
function CATALOG_GROUPS(): WordGroup[] { return PEP_GROUPS.concat(SEED_GROUPS); }

interface Store {
  profile: UserProfile;
  words: WordCard[];
  groups: WordGroup[];
  flags: {
    learnedIds: string[];
    masteredIds: string[];
    everWeakIds: string[];
    soundClicks: number;
    roundDone: string[];
    lastDay: string | null;
  };
}

function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dayDiff(a: string, b: string): number {
  const pa = new Date(a + "T00:00:00");
  const pb = new Date(b + "T00:00:00");
  return Math.round((pb.getTime() - pa.getTime()) / 86400000);
}

function seedStore(): Store {
  return {
    profile: {
      userId: "u_zoe",
      nickname: "ZOE",
      level: 1,
      levelName: "单词新人",
      totalPoints: 0,
      todayPoints: 0,
      streakDays: 0,
      learnedCount: 0,
      masteredCount: 0,
      badges: [],
      lastStudyDate: null,
    },
    words: CATALOG_WORDS().map((x) => ({ ...x })),
    groups: CATALOG_GROUPS().map((x) => ({ ...x })),
    flags: { learnedIds: [], masteredIds: [], everWeakIds: [], soundClicks: 0, roundDone: [], lastDay: null },
  };
}

let memoryStore: Store = seedStore();

function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Store;
      if (parsed && parsed.words && parsed.profile) {
        // 目录升级（旧版只有 3 组）：重建词库，保留档案/状态/积分
        if (!parsed.groups.some((g) => g.id === "pep6a_u1")) {
          const old: Record<string, WordStatus> = {};
          parsed.words.forEach((x) => { old[x.id] = x.status; });
          const fresh = seedStore();
          fresh.profile = parsed.profile || fresh.profile;
          fresh.flags = parsed.flags || fresh.flags;
          fresh.words.forEach((x) => { if (old[x.id]) x.status = old[x.id]; });
          saveStore(fresh);
          return fresh;
        }
        return parsed;
      }
    }
  } catch (e) {
    /* localStorage 不可用，退回内存 */
  }
  return memoryStore;
}

function saveStore(s: Store): void {
  memoryStore = s;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch (e) {
    /* 忽略：内存态仍可用 */
  }
}

function levelOf(points: number): { lv: number; name: string; cur: number; next: number } {
  let cur = LEVELS[0];
  let next = LEVELS[0];
  for (let i = 0; i < LEVELS.length; i++) {
    if (points >= LEVELS[i].min) {
      cur = LEVELS[i];
      next = LEVELS[i + 1] || LEVELS[i];
    }
  }
  return { lv: cur.lv, name: cur.name, cur: cur.min, next: next.min };
}

/** 每日积分上限 */
const DAILY_CAP = { learn: 100, mastered: 200, familiar: 100, weak: 50 };

interface DayTracker { date: string; learn: number; mastered: number; familiar: number; weak: number }
const DAY_KEY = "wc_day_v1";

function getDay(): DayTracker {
  const t = todayStr();
  try {
    const raw = localStorage.getItem(DAY_KEY);
    if (raw) {
      const d = JSON.parse(raw) as DayTracker;
      if (d.date === t) return d;
    }
  } catch (e) { /* noop */ }
  return { date: t, learn: 0, mastered: 0, familiar: 0, weak: 0 };
}
function saveDay(d: DayTracker): void {
  try { localStorage.setItem(DAY_KEY, JSON.stringify(d)); } catch (e) { /* noop */ }
}

/** 服务端式：结算积分 / 徽章 / 等级 */
function settle(s: Store, kind: "learn" | "mastered" | "familiar" | "weak" | "speak" | "round", base: number, capKey?: keyof typeof DAILY_CAP): ActionResult {
  const day = getDay();
  let pts = base;
  if (capKey) {
    const remain = DAILY_CAP[capKey] - day[capKey];
    pts = Math.max(0, Math.min(base, remain));
    day[capKey] += pts;
    saveDay(day);
  }

  const p = s.profile;
  const beforeLevel = p.level;
  p.totalPoints += pts;
  p.todayPoints += pts;

  // 连续天数
  const t = todayStr();
  if (p.lastStudyDate !== t) {
    if (p.lastStudyDate && dayDiff(p.lastStudyDate, t) === 1) p.streakDays += 1;
    else p.streakDays = 1;
    p.lastStudyDate = t;
  }

  // 徽章判定
  const got: string[] = [];
  const give = (id: string) => {
    if (p.badges.indexOf(id) >= 0) return;
    p.badges.push(id);
    got.push(id);
    const def = BADGE_MAP[id];
    if (def) {
      p.totalPoints += def.points;
      p.todayPoints += def.points;
    }
  };

  if (s.flags.learnedIds.length >= 1) give("hello");
  if (s.flags.learnedIds.length >= 1) give("first");
  if (s.flags.soundClicks >= 10) give("sound");
  if (p.streakDays >= 1) give("day1");
  if (p.streakDays >= 7) give("week");
  if (p.masteredCount >= 10) give("ten");
  if (s.flags.learnedIds.length >= 50) give("fifty");
  if (s.flags.learnedIds.length >= 200) give("hunter");
  if (s.flags.roundDone.length >= 1) give("group");
  if (s.flags.everWeakIds.length > 0 && s.flags.masteredIds.length > 0) {
    const bounced = s.flags.everWeakIds.some((id) => s.flags.masteredIds.indexOf(id) >= 0);
    if (bounced) give("bounce");
  }
  const hour = new Date().getHours();
  if (hour < 7) give("morning");
  if (hour >= 21) give("night");

  // 等级
  const lv = levelOf(p.totalPoints);
  p.level = lv.lv;
  p.levelName = lv.name;

  saveStore(s);
  const badgePoints = got.reduce((n, id) => n + (BADGE_MAP[id] ? BADGE_MAP[id].points : 0), 0);
  return {
    pointsEarned: pts + badgePoints,
    actionPoints: pts,
    badgePoints: badgePoints,
    newBadges: got,
    levelUp: p.level > beforeLevel,
    level: p.level,
    levelName: p.levelName,
  };
}

/* --- 网络适配：Mock / 真实后端 --- */

declare global { interface Window { WC_API_BASE?: string } }

const API_BASE = (typeof window !== "undefined" && window.WC_API_BASE) || "";

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

let mockChain: Promise<any> = Promise.resolve();

async function api(path: string, init?: { method?: string; body?: any }): Promise<any> {
  if (API_BASE) {
    const res = await fetch(API_BASE + path, {
      method: init && init.method ? init.method : "GET",
      headers: { "Content-Type": "application/json" },
      body: init && init.body ? JSON.stringify(init.body) : undefined,
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }
  // Mock 模式：串行执行，避免并发写覆盖（模拟服务端顺序处理）
  const run = mockChain.then(() => mockApi(path, init));
  mockChain = run.then(() => undefined, () => undefined);
  return run;
}

async function mockApi(path: string, init?: { method?: string; body?: any }): Promise<any> {
  await delay(160 + Math.random() * 200);
  const s = loadStore();
  const method = (init && init.method) || "GET";

  if (path === "/api/user/profile") return { ...s.profile, badges: [...s.profile.badges] };

  if (path === "/api/groups") return s.groups.map((g) => ({ ...g }));

  const mWords = path.match(/^\/api\/group\/([^/]+)\/words$/);
  if (mWords) {
    const gid = mWords[1];
    return s.words.filter((x) => x.groupId === gid).map((x) => ({ ...x }));
  }

  const mStatus = path.match(/^\/api\/word\/([^/]+)\/status$/);
  if (mStatus && method === "PATCH") {
    const id = mStatus[1];
    const next = init!.body.status as "weak" | "familiar" | "mastered";
    const card = s.words.find((x) => x.id === id);
    if (!card) throw new Error("word not found");
    const prev = card.status;

    // 只有用户主动标为「不会」才记入曾错清单（默认状态不算）
    if (next === "weak" && s.flags.everWeakIds.indexOf(id) < 0) s.flags.everWeakIds.push(id);
    card.status = next;

    if (next === "mastered") {
      if (s.flags.masteredIds.indexOf(id) < 0) s.flags.masteredIds.push(id);
      s.profile.masteredCount = s.flags.masteredIds.length;
    } else if (s.flags.masteredIds.indexOf(id) >= 0 && prev === "mastered") {
      s.flags.masteredIds = s.flags.masteredIds.filter((x) => x !== id);
      s.profile.masteredCount = s.flags.masteredIds.length;
    }

    if (!s.flags.learnedIds.some((x) => x === id)) {
      s.flags.learnedIds.push(id);
      s.profile.learnedCount = s.flags.learnedIds.length;
    }

    const base = next === "mastered" ? 20 : next === "familiar" ? 5 : 2;
    const res = settle(s, next, base, next === "mastered" ? "mastered" : next === "familiar" ? "familiar" : "weak");

    const group = s.groups.find((g) => g.id === card.groupId);
    if (group) {
      const allMastered = group.wordIds.every((wid) => {
        const c = s.words.find((x) => x.id === wid);
        return c && c.status === "mastered";
      });
      if (allMastered && s.flags.roundDone.indexOf(group.id) < 0) {
        s.flags.roundDone.push(group.id);
        const r2 = settle(s, "round", 50);
        res.pointsEarned += r2.pointsEarned;
        res.actionPoints = (res.actionPoints || 0) + (r2.actionPoints || 0);
        res.badgePoints = (res.badgePoints || 0) + (r2.badgePoints || 0);
        res.newBadges = res.newBadges.concat(r2.newBadges);
        res.levelUp = res.levelUp || r2.levelUp;
      }
    }
    return { status: next, ...res };
  }

  if (path === "/api/user/action" && method === "POST") {
    const action = init!.body.action as string;
    const wordId = init!.body.wordId as string;
    let res: ActionResult = { pointsEarned: 0, newBadges: [], levelUp: false };

    if (action === "speak") {
      s.flags.soundClicks += 1;
      fallbackSave(s);
      if (s.flags.soundClicks === 10) res = settle(s, "speak", 0);
      else saveStore(s);
      return res;
    }

    if (action === "learn_word") {
      if (s.flags.learnedIds.indexOf(wordId) < 0) {
        s.flags.learnedIds.push(wordId);
        s.profile.learnedCount = s.flags.learnedIds.length;
        res = settle(s, "learn", 10, "learn");
        return res;
      }
      return res;
    }

    return res;
  }

  throw new Error("unknown endpoint: " + path);
}

function fallbackSave(s: Store): void {
  memoryStore = s;
}

/* ================= DOM ================= */

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => document.getElementById(id) as T;

const el = {
  avatar: $("avatar"), nickname: $("nickname"), lvName: $("lvName"), streak: $("streak"),
  todayPts: $("todayPts"), totalPts: $("totalPts"), masteredN: $("masteredN"),
  lvFill: $("lvFill"), lvNote: $("lvNote"), badgePeek: $("badgePeek"),
  segs: $("segs"), bookLabel: $("bookLabel"), unitLabel: $("unitLabel"),
  bookPick: $<HTMLButtonElement>("bookPick"), unitPick: $<HTMLButtonElement>("unitPick"),
  sheet: $("sheet"), sheetMask: $("sheetMask"), sheetClose: $("sheetClose"),
  sheetBooks: $("sheetBooks"), sheetGrid: $("sheetGrid"),
  card: $("card"), faceFront: $("faceFront"), faceBack: $("faceBack"),
  wordText: $("wordText"), speakBtn: $<HTMLButtonElement>("speakBtn"), tapHint: $("tapHint"),
  glyph: $("glyph"), bkArt: $("bkArt"),
  clues: $("clues"), statusFlag: $("statusFlag"),
  bkWord: $("bkWord"), bkPhon: $("bkPhon"), bkPos: $("bkPos"), bkMean: $("bkMean"),
  bkEx: $("bkEx"), bkMnText: $("bkMnText"),
  stateBox: $("stateBox"), stage: $("stage"), controls: $("controls"), marks: $("marks"),
  prevBtn: $("prevBtn"), nextBtn: $("nextBtn"), flipBtn: $("flipBtn"),
  progressNum: $("progressNum"), pfill: $("pfill"),
  wall: $("wall"), wallGrid: $("wallGrid"), wallCount: $("wallCount"),
  rewards: $("rewards"),
  celebrate: $("celebrate"), fw: $<HTMLCanvasElement>("fw"),
  celBadge: $("celBadge"), celName: $("celName"), celCond: $("celCond"),
  celPts: $("celPts"), celOk: $("celOk"),
};

/* ================= 状态 ================= */

const S = {
  profile: null as UserProfile | null,
  groups: [] as WordGroup[],
  bookId: "pep6a",
  allWords: [] as WordCard[],
  view: [] as WordCard[],
  groupId: "",
  filter: "all" as "all" | "familiar" | "weak",
  index: 0,
  stage: 0,
  flipped: false,
  playing: false,
  timer: 0 as any,
  loading: false,
};

const CLUE_TOTAL = 5;
let swiped = false;

/* ================= 渲染：档案 ================= */

/** 毛毡小女孩头像：毡底 + 头发毡片 + 蝴蝶结 + 缝线 */
function feltAvatar(initial: string): string {
  return `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="24" cy="24" r="23" fill="#F7EBDC"/>
  <circle cx="24" cy="24" r="23" fill="none" stroke="#E3D0B8" stroke-width="1.6"/>
  <path d="M6 30a18 18 0 0 1 36 0v3a21 21 0 0 1-36 0z" fill="#EEDCC4"/>
  <ellipse cx="24" cy="28.5" rx="12.4" ry="12.8" fill="#FFE9D4"/>
  <path d="M9.6 27.6c0-8.4 5.6-15 14.4-15s14.4 6.6 14.4 15c0-2.4-2-4-5.4-4.4-2.4-2-5.4-3-9-3s-6.6 1-9 3c-3.4.4-5.4 2-5.4 4.4z" fill="#8E6248"/>
  <circle cx="18.6" cy="28.4" r="1.5" fill="#4A372C"/>
  <circle cx="29.4" cy="28.4" r="1.5" fill="#4A372C"/>
  <circle cx="19.1" cy="27.8" r=".55" fill="#FFF8EC"/>
  <circle cx="29.9" cy="27.8" r=".55" fill="#FFF8EC"/>
  <path d="M21.4 32.6q2.6 1.8 5.2 0" fill="none" stroke="#B4654F" stroke-width="1.1" stroke-linecap="round"/>
  <ellipse cx="15.6" cy="31.8" rx="1.8" ry="1.1" fill="#F2A9A0" opacity=".7"/>
  <ellipse cx="32.4" cy="31.8" rx="1.8" ry="1.1" fill="#F2A9A0" opacity=".7"/>
  <path d="M35.4 14.6l3.8 2.4-3.6 2.6z" fill="#C25B6C"/>
  <path d="M35.4 14.8l-3.4 2.2 3.2 2.6z" fill="#C25B6C"/>
  <circle cx="35.4" cy="17.2" r="1.5" fill="#A8485A"/>
  <circle cx="24" cy="24" r="18.6" fill="none" stroke="#C9B49A" stroke-width="1" stroke-dasharray="3.2 2.6" opacity=".5"/>
  <text x="24" y="41.6" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-size="7" font-weight="700" fill="#8A6551" opacity=".55">${initial}</text>
</svg>`;
}

function renderArchive(p: UserProfile) {
  el.nickname.textContent = p.nickname || "ZOE";
  el.avatar.innerHTML = feltAvatar((p.nickname || "ZOE").slice(0, 1).toUpperCase());
  el.lvName.textContent = "Lv." + p.level + " " + p.levelName;
  el.todayPts.textContent = "+" + p.todayPoints;
  el.totalPts.textContent = String(p.totalPoints);
  el.masteredN.textContent = String(p.masteredCount);
  el.streak.textContent = p.streakDays > 0 ? "🔥 连续 " + p.streakDays + " 天" : "";

  const lv = levelOf(p.totalPoints);
  const span = lv.next - lv.cur || 1;
  const pct = Math.max(0, Math.min(100, ((p.totalPoints - lv.cur) / span) * 100));
  el.lvFill.style.width = pct.toFixed(1) + "%";
  el.lvNote.textContent = lv.next > lv.cur
    ? "升到「" + (LEVELS[lv.lv] ? LEVELS[lv.lv].name : "下一等级") + "」还差 " + (lv.next - p.totalPoints) + " 分"
    : "已是最高等级 · 单词传奇";

  // 最近 3 枚徽章
  el.badgePeek.innerHTML = "";
  const got = p.badges.slice(-3).map((id) => BADGE_MAP[id]).filter(Boolean);
  const showList = got.length ? got : BADGES.slice(0, 3);
  showList.slice(0, 3).forEach((b) => {
    const unlockedNow = p.badges.indexOf(b.id) >= 0;
    const d = document.createElement("div");
    d.className = "peek" + (unlockedNow ? "" : " dim");
    d.title = b.name + (unlockedNow ? "" : "（未解锁）");
    d.innerHTML = badgeSVG(b);
    d.onclick = () => toggleWall();
    el.badgePeek.appendChild(d);
  });
}

/* ================= 渲染：卡组与筛选 ================= */

function renderPickers() {
  const book = BOOKS.find((b) => b.id === S.bookId) || BOOKS[0];
  el.bookLabel.textContent = book.name;
  const g = S.groups.find((x) => x.id === S.groupId);
  el.unitLabel.textContent = g ? (g.label || g.name) : "选单元";
}

function renderSheet() {
  el.sheetBooks.innerHTML = "";
  BOOKS.forEach((b) => {
    const btn = document.createElement("button");
    btn.className = "chip book-chip" + (b.id === S.bookId ? " on" : "");
    btn.textContent = b.name;
    btn.onclick = () => {
      if (b.id !== S.bookId) {
        S.bookId = b.id;
        const first = S.groups.find((g) => (g.book || "ext") === b.id);
        if (first) S.groupId = first.id;
      }
      renderSheet(); renderPickers();
    };
    el.sheetBooks.appendChild(btn);
  });

  el.sheetGrid.innerHTML = "";
  S.groups.filter((g) => (g.book || "ext") === S.bookId).forEach((g) => {
    const words = S.allWords.filter((w) => g.wordIds.indexOf(w.id) >= 0);
    const done = words.filter((w) => w.status === "mastered").length;
    const pct = words.length ? Math.round((done / words.length) * 100) : 0;
    const card = document.createElement("button");
    card.className = "ucard" + (g.id === S.groupId ? " on" : "");
    const parts = (g.label || g.name).split(" ");
    card.innerHTML = `<span class="un">${parts[0]}</span>
      <span class="ut">${parts.slice(1).join(" ") || g.name}</span>
      <span class="uc" style="--p:${pct}%"></span>
      <span class="um">${words.length} 词 · ${done} 已掌握</span>`;
    card.onclick = () => {
      const changed = g.id !== S.groupId;
      S.groupId = g.id;
      closeSheet();
      renderPickers();
      if (changed) loadGroup();
    };
    el.sheetGrid.appendChild(card);
  });
}

function openSheet() {
  renderSheet();
  el.sheet.classList.add("show");
}
function closeSheet() { el.sheet.classList.remove("show"); }

function applyFilter() {
  if (S.filter === "all") S.view = S.allWords.slice();
  else S.view = S.allWords.filter((x) => x.status === S.filter);
  if (S.index >= S.view.length) S.index = 0;
}

/* ================= 渲染：卡片 ================= */

function paintStatus(status: WordStatus) {
  const sc = status === "mastered" ? "#789B6E" : status === "familiar" ? "#DFA552" : status === "weak" ? "#C25B6C" : "transparent";
  el.faceFront.style.setProperty("--sc", sc);
  el.statusFlag.className = "flag" + (status === "new" ? "" : " on f-" + status);
  el.statusFlag.textContent =
    status === "mastered" ? "已掌握" : status === "familiar" ? "不熟" : status === "weak" ? "待攻克" : "";
  Array.prototype.forEach.call(el.marks.children, (b: HTMLElement) => {
    b.classList.toggle("on", b.getAttribute("data-status") === status);
  });
}

function clueHTML(c: WordCard): string {
  return `
    <div class="clue c-ph"><div class="ci">${c.phonetic}</div></div>
    <div class="clue c-pos"><div class="ci"><span class="pos">${c.pos}</span></div></div>
    <div class="clue c-mean"><div class="ci"><div class="meaning">${c.meaning}</div></div></div>
    <div class="clue c-ex">
      <div class="ci">
        <div class="ex-en">${c.exampleEn}</div>
        <div class="ex-zh">${c.exampleZh}</div>
      </div>
    </div>
    <div class="clue c-mn">
      <div class="ci">
        <span class="sp">✦</span>
        <div class="mn-text"><span class="mn-label">记忆钩子</span>${c.mnemonic}</div>
      </div>
    </div>`;
}

function renderCard(reset: boolean) {
  clearTimeout(S.timer);
  const c = S.view[S.index];
  if (!c) {
    el.stage.style.display = "none";
    el.controls.style.display = "none";
    el.marks.style.display = "none";
    return;
  }
  el.stage.style.display = "";
  el.controls.style.display = "";
  el.marks.style.display = "";

  if (reset) {
    S.stage = 0;
    S.flipped = false;
    el.card.classList.remove("flipped");
  }

  const PAD: Record<string, string> = {
    pep6a_u1: "#FBEBDA", pep6a_u2: "#E9F3F8", pep6a_u3: "#F6EDF3",
    pep6a_u4: "#FDEAEC", pep6a_u5: "#EFF6E4", pep6a_u6: "#FEF3D9",
  };
  el.glyph.style.setProperty("--pad", PAD[c.groupId] || "#F9EFDF");
  el.glyph.innerHTML = '<div class="pad"></div><div class="halo"></div>' + wordGlyph(c.word, c.groupId);
  // 每张卡一片专属柔光，跟着单词换色，卡片不呆板
  let hue = 0;
  for (let i = 0; i < c.word.length; i++) hue = (hue * 37 + c.word.charCodeAt(i)) % 360;
  const TINTS = ["rgba(196,105,90,.16)", "rgba(223,165,82,.16)", "rgba(120,155,110,.15)", "rgba(111,143,169,.15)"];
  el.faceFront.style.setProperty("--glow", TINTS[hue % 4]);
  el.wordText.textContent = c.word;
  el.clues.innerHTML = clueHTML(c);

  el.bkArt.innerHTML = wordGlyph(c.word, c.groupId);
  el.bkWord.textContent = c.word;
  el.bkPhon.textContent = c.phonetic;
  el.bkPos.textContent = c.pos;
  el.bkMean.textContent = c.meaning;
  el.bkEx.innerHTML = `<div class="ex-en">${c.exampleEn}</div><div class="ex-zh">${c.exampleZh}</div>`;
  el.bkMnText.textContent = c.mnemonic;

  // 状态角标 + 标记按钮
  paintStatus(c.status);

  // 进度
  el.progressNum.innerHTML = "<b>" + (S.index + 1) + "</b> / " + S.view.length;
  const pct = S.view.length ? ((S.index + 1) / S.view.length) * 100 : 0;
  el.pfill.style.width = pct.toFixed(1) + "%";

  // 复位线索与提示
  if (reset) {
    const clues = el.clues.children;
    for (let i = 0; i < clues.length; i++) (clues[i] as HTMLElement).classList.remove("on");
    el.tapHint.style.opacity = "1";
    el.faceFront.classList.remove("active");
  }
}

let lastReportedWord = "";
function reportLearn(id: string) {
  if (id === lastReportedWord) return;
  lastReportedWord = id;
  api("/api/user/action", { method: "POST", body: { action: "learn_word", wordId: id } })
    .then((res: ActionResult) => {
      if (res && res.pointsEarned > 0) {
        refreshProfile();
        if (res.newBadges && res.newBadges.length) pushBadges(res.newBadges);
      }
    })
    .catch(() => { /* 静默 */ });
}

/* ================= 时序揭示 ================= */

function revealStep(): boolean {
  if (S.stage >= CLUE_TOTAL) return false;
  const node = el.clues.children[S.stage] as HTMLElement;
  if (node) node.classList.add("on");
  el.faceFront.classList.add("active");
  S.stage++;
  return true;
}

function playSequence() {
  const cur = S.view[S.index];
  if (cur) reportLearn(cur.id);
  if (S.stage >= CLUE_TOTAL) {
    revealAll();
    return;
  }
  el.tapHint.style.opacity = "0.35";
  const tick = () => {
    if (!revealStep()) return;
    if (S.stage < CLUE_TOTAL) S.timer = setTimeout(tick, 340);
    else el.tapHint.style.opacity = "0";
  };
  tick();
}

function revealAll() {
  clearTimeout(S.timer);
  for (let i = 0; i < el.clues.children.length; i++) (el.clues.children[i] as HTMLElement).classList.add("on");
  el.faceFront.classList.add("active");
  S.stage = CLUE_TOTAL;
  el.tapHint.style.opacity = "0";
}

function resetSequence() {
  clearTimeout(S.timer);
  const clues = el.clues.children;
  for (let i = 0; i < clues.length; i++) (clues[i] as HTMLElement).classList.remove("on");
  S.stage = 0;
  el.tapHint.style.opacity = "1";
  el.faceFront.classList.remove("active");
}

/* ================= 发音 ================= */

let voiceCache: SpeechSynthesisVoice[] = [];
function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  voiceCache = window.speechSynthesis.getVoices() || [];
}
loadVoices();
if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadVoices;

const TTS_OK = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

if (!TTS_OK) {
  el.speakBtn.disabled = true;
  el.speakBtn.title = "当前浏览器不支持语音朗读";
}

function speak(text: string) {
  if (!TTS_OK || S.playing) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.85;
    u.pitch = 1.0;
    const en = voiceCache.find((v) => /en[-_]US/i.test(v.lang)) || voiceCache.find((v) => /^en/i.test(v.lang));
    if (en) u.voice = en;
    S.playing = true;
    el.speakBtn.classList.add("playing");
    u.onend = () => { S.playing = false; el.speakBtn.classList.remove("playing"); };
    u.onerror = () => { S.playing = false; el.speakBtn.classList.remove("playing"); };
    window.speechSynthesis.speak(u);
  } catch (e) {
    S.playing = false;
    el.speakBtn.classList.remove("playing");
  }
  // 上报发音动作（用于"发音小能手"徽章）
  api("/api/user/action", { method: "POST", body: { action: "speak", wordId: S.view[S.index] ? S.view[S.index].id : "" } })
    .then((res: ActionResult) => { if (res && res.newBadges && res.newBadges.length) pushBadges(res.newBadges); })
    .catch(() => { /* noop */ });
}

/* ================= 奖励浮层 ================= */

function pushRewards(title: string, sub: string, icon: string, pts?: number) {
  const d = document.createElement("div");
  d.className = "rw";
  const isSvg = icon.trim().startsWith("<svg");
  const inner = isSvg
    ? icon
    : `<span style="font-family:'Space Grotesk',sans-serif;font-size:15px;color:#5B4DFF">${icon}</span>`;
  d.innerHTML = `
    <div class="rw-ic">${inner}</div>
    <div class="rw-m"><div class="rw-t">${title}</div><div class="rw-s">${sub}</div></div>
    ${pts ? '<div class="rw-p">+' + pts + '</div>' : ""}`;
  el.rewards.appendChild(d);
  setTimeout(() => { d.classList.add("out"); setTimeout(() => d.remove(), 420); }, 3200);
}

function pushBadges(ids: string[]) {
  if (!ids.length) return;
  celQueue.push(...ids);
  if (!celActive) nextCelebrate();
  refreshProfile().catch(() => { if (S.profile) renderArchive(S.profile); });
}

/* ---------- 徽章庆典：逐枚弹出 + 烟花 ---------- */

const celQueue: string[] = [];
let celActive = false;
let celTimer = 0 as any;
let fwRaf = 0;

function resetAnim(nodes: HTMLElement[]) {
  nodes.forEach((n) => {
    n.style.animation = "none";
    void n.offsetWidth;
    n.style.animation = "";
  });
}

function nextCelebrate() {
  const id = celQueue.shift();
  if (!id) return endCelebrate();
  const b = BADGE_MAP[id];
  if (!b) return nextCelebrate();
  celActive = true;
  showCelebrate(b);
}

function showCelebrate(b: BadgeDef) {
  el.celebrate.classList.add("show");
  el.celebrate.setAttribute("aria-hidden", "false");
  el.celBadge.innerHTML = badgeSVG(b);
  el.celName.textContent = b.name;
  el.celCond.textContent = b.cond + " · " + rarityLabel(b.rarity) + "徽章";
  el.celPts.textContent = "积分 +" + b.points;
  el.celOk.textContent = celQueue.length ? "下一枚（还剩 " + celQueue.length + "）" : "收下徽章";
  resetAnim([el.celBadge, el.celName, el.celCond, el.celPts, el.celOk]);
  fireworks(el.fw, 2400);
  clearTimeout(celTimer);
  // 8 秒没动，自动进入下一枚，避免一直挡着
  celTimer = setTimeout(() => { if (celActive) advanceCelebrate(); }, 8000);
}

function advanceCelebrate() {
  clearTimeout(celTimer);
  el.celebrate.classList.remove("show");
  el.celebrate.setAttribute("aria-hidden", "true");
  cancelAnimationFrame(fwRaf);
  if (celQueue.length) setTimeout(nextCelebrate, 260);
  else endCelebrate();
}

function endCelebrate() {
  celActive = false;
  el.celebrate.classList.remove("show");
  el.celebrate.setAttribute("aria-hidden", "true");
  cancelAnimationFrame(fwRaf);
}

el.celOk.addEventListener("click", advanceCelebrate);
el.celebrate.addEventListener("click", (ev) => {
  if (ev.target === el.celebrate) advanceCelebrate();
});

interface FWPart {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; size: number; color: string;
  kind: 0 | 1; rot: number; vr: number;
}

function fireworks(canvas: HTMLCanvasElement, dur: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  cancelAnimationFrame(fwRaf);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const COLORS = ["#FFC93C", "#FF6B93", "#3FD6B0", "#7C9CFF", "#FF9E4A", "#B388FF", "#FFFFFF", "#FF4D6D"];
  const parts: FWPart[] = [];
  const t0 = performance.now();
  let nextBurst = 120;
  let burstN = 0;

  const spawn = (cx: number, cy: number, count: number, power: number) => {
    const base = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.22;
      const sp = power * (0.55 + Math.random() * 0.75);
      const kind: 0 | 1 = Math.random() < 0.4 ? 1 : 0;
      const color = Math.random() < 0.55 ? base : COLORS[Math.floor(Math.random() * COLORS.length)];
      parts.push({
        x: cx, y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.8,
        life: 0,
        max: 1.15 + Math.random() * 0.95,
        size: kind === 1 ? 3.2 + Math.random() * 2.4 : 2 + Math.random() * 1.6,
        color,
        kind,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 8,
      });
    }
  };

  const tick = (now: number) => {
    const el2 = now - t0;
    ctx.clearRect(0, 0, W, H);

    // 开场中心大爆 + 后续随机小爆
    if (el2 > nextBurst && el2 < dur * 0.82) {
      if (burstN === 0) {
        // 开场：徽章左右两侧对称双爆
        spawn(W * 0.3, H * 0.3, 66, 7.4);
        spawn(W * 0.7, H * 0.3, 66, 7.4);
        nextBurst = el2 + 160;
      } else {
        const cx = W * (0.14 + Math.random() * 0.72);
        const cy = H * (0.1 + Math.random() * 0.45);
        spawn(cx, cy, 44 + Math.floor(Math.random() * 26), 5.6);
        nextBurst = el2 + 190 + Math.random() * 220;
      }
      burstN++;
    }

    ctx.globalCompositeOperation = "source-over";
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      const dt = 1 / 60;
      p.life += dt;
      if (p.life >= p.max) { parts.splice(i, 1); continue; }
      p.vy += 1.25 * dt;          // 重力
      p.vx *= 0.988;
      p.vy *= 0.988;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr * dt;

      const t = p.life / p.max;
      const alpha = t < 0.72 ? 1 : (1 - t) / 0.28;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = p.color;

      if (p.kind === 1) {
        // 彩纸屑
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size / 2, -p.size * 0.7, p.size, p.size * 1.4);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - t * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (el2 < dur || parts.length) fwRaf = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, W, H);
  };
  fwRaf = requestAnimationFrame(tick);
}

function rarityLabel(r: Rarity): string {
  return r === "common" ? "普通" : r === "rare" ? "稀有" : r === "epic" ? "史诗" : "传说";
}

/* ================= 徽章墙 ================= */

let wallOn = false;
function toggleWall() {
  wallOn = !wallOn;
  el.wall.classList.toggle("show", wallOn);
  if (wallOn) {
    renderWall();
    el.wall.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

let wallFilter: "all" | "unlocked" | "locked" = "all";
const wallSegs = document.getElementById("wallSegs") as HTMLElement;
wallSegs.addEventListener("click", (ev: MouseEvent) => {
  const t = (ev.target as HTMLElement).closest("button[data-filter]") as HTMLElement | null;
  if (!t) return;
  const f = t.getAttribute("data-wf") as typeof wallFilter;
  if (!f || f === wallFilter) return;
  wallFilter = f;
  Array.prototype.forEach.call(wallSegs.children, (b: HTMLElement) => b.classList.toggle("on", b === t));
  renderWall();
});

function renderWall() {
  if (!S.profile) return;
  const p = S.profile;
  el.wallCount.innerHTML = "已解锁 <b>" + p.badges.length + "</b> / " + BADGES.length;
  el.wallGrid.innerHTML = "";

  let list = BADGES.slice();
  if (wallFilter === "unlocked") list = list.filter((b) => p.badges.indexOf(b.id) >= 0);
  if (wallFilter === "locked") list = list.filter((b) => p.badges.indexOf(b.id) < 0);

  list.forEach((b) => {
    const on = p.badges.indexOf(b.id) >= 0;
    const card = document.createElement("div");
    card.className = "bcard rar-" + b.rarity + (on ? "" : " locked");
    card.innerHTML = `
      <div class="medal">${badgeSVG(b)}</div>
      <div class="bn">${b.name}</div>
      <div class="bd">${b.desc}</div>
      <div class="bfoot">
        <span class="rar">${rarityLabel(b.rarity)}</span>
        ${on ? '<span class="got">已收藏</span>' : '<span class="need">' + b.cond + "</span>"}
      </div>`;
    el.wallGrid.appendChild(card);
  });
}

/* ================= 数据加载 ================= */

function showState(kind: "loading" | "empty" | "error", msg?: string) {
  el.stateBox.style.display = "";
  el.controls.style.display = "none";
  el.marks.style.display = "none";
  if (kind === "loading") el.stateBox.innerHTML = '<div class="spinner"></div>' + (msg || "正在加载单词…");
  else el.stateBox.innerHTML = '<div class="st">' + (kind === "empty" ? "这里还没有词" : "加载失败") + "</div>" + (msg || "");
}

function hideState() {
  el.stateBox.style.display = "none";
}

async function refreshProfile() {
  const p = (await api("/api/user/profile")) as UserProfile;
  S.profile = p;
  renderArchive(p);
  if (wallOn) renderWall();
}

async function loadGroup() {
  S.loading = true;
  showState("loading");
  try {
    const words = (await api("/api/group/" + S.groupId + "/words")) as WordCard[];
    S.allWords = words;
    S.index = 0;
    lastReportedWord = "";
    applyFilter();
    hideState();
    if (!S.view.length) {
      showState("empty", "这个卡组里没有符合条件的单词，换个筛选试试。");
      return;
    }
    renderCard(true);
  } catch (e) {
    showState("error", "网络好像断了，稍后再试。");
  } finally {
    S.loading = false;
  }
}

async function boot() {
  try {
    const [profile, groups] = await Promise.all([api("/api/user/profile"), api("/api/groups")]) as [UserProfile, WordGroup[]];
    S.profile = profile;
    S.groups = groups;
    S.groupId = (groups.find((g) => g.id === "pep6a_u1") || groups[0]).id;
    S.bookId = (S.groups.find((g) => g.id === S.groupId) as WordGroup).book || "pep6a";
    renderArchive(profile);
    renderPickers();
    await loadGroup();
  } catch (e) {
    showState("error", "初始化失败，请刷新页面重试。");
  }
}

/* ================= 交互绑定 ================= */

// 点卡片：启动 / 跳过时序
el.faceFront.addEventListener("click", (ev: MouseEvent) => {
  if (swiped) return;
  const t = ev.target as HTMLElement;
  if (t.closest(".speak")) return;
  if (S.flipped) return;
  if (S.stage >= CLUE_TOTAL) {
    // 已全开：再点一次收回到"一元"
    resetSequence();
    return;
  }
  if (S.timer) {
    // 播放中：跳过
    revealAll();
    return;
  }
  playSequence();
});

// 发音
el.speakBtn.addEventListener("click", (ev: MouseEvent) => {
  ev.stopPropagation();
  const c = S.view[S.index];
  if (c) speak(c.word);
});

// 翻面复盘
el.flipBtn.addEventListener("click", () => {
  if (!S.view[S.index]) return;
  clearTimeout(S.timer);
  reportLearn(S.view[S.index].id);
  S.flipped = !S.flipped;
  el.card.classList.toggle("flipped", S.flipped);
  if (S.flipped) revealAll();
});

// 上一张 / 下一张
function move(delta: number) {
  if (!S.view.length) return;
  S.index = (S.index + delta + S.view.length) % S.view.length;
  renderCard(true);
}
el.prevBtn.addEventListener("click", () => move(-1));
el.nextBtn.addEventListener("click", () => move(1));

// 标记状态（乐观更新 + 失败回滚）
Array.prototype.forEach.call(el.marks.children, (btn: HTMLElement) => {
  btn.addEventListener("click", async () => {
    const c = S.view[S.index];
    if (!c) return;
    const next = btn.getAttribute("data-status") as WordStatus;
    if (!next || c.status === next) return;

    const prev = c.status;
    // 乐观更新
    c.status = next;
    const origin = S.allWords.find((x) => x.id === c.id);
    if (origin) origin.status = next;
    paintStatus(next);

    try {
      const res = (await api("/api/word/" + c.id + "/status", { method: "PATCH", body: { status: next } })) as ActionResult;
      await refreshProfile();
      const ap = typeof res.actionPoints === "number" ? res.actionPoints : res.pointsEarned;
      if (ap > 0) {
        const icon = next === "mastered" ? "✓" : next === "familiar" ? "◐" : "✕";
        pushRewards(next === "mastered" ? "掌握一个" : next === "familiar" ? "标记不熟" : "标记不会", c.word, icon, ap);
      }
      if (res.levelUp && res.levelName) {
        setTimeout(() => pushRewards("升级 · Lv." + res.level + " " + res.levelName, "继续冲，下一级不远了", "★"), 300);
      }
      if (res.newBadges && res.newBadges.length) pushBadges(res.newBadges);
      // 若当前筛选与状态不符，需要重新过滤
      if (S.filter !== "all") { applyFilter(); renderCard(true); }
    } catch (e) {
      // 回滚
      c.status = prev;
      if (origin) origin.status = prev;
      paintStatus(prev);
      pushRewards("没同步上", "网络抖了一下，再点一次试试", "⚠");
    }
  });
});

el.bookPick.addEventListener("click", openSheet);
el.unitPick.addEventListener("click", openSheet);
el.sheetMask.addEventListener("click", closeSheet);
el.sheetClose.addEventListener("click", closeSheet);

// 筛选
el.segs.addEventListener("click", (ev: MouseEvent) => {
  const t = (ev.target as HTMLElement).closest("button[data-filter]") as HTMLElement | null;
  if (!t) return;
  const f = t.getAttribute("data-filter") as typeof S.filter;
  if (!f || f === S.filter) return;
  S.filter = f;
  Array.prototype.forEach.call(el.segs.children, (b: HTMLElement) => b.classList.toggle("on", b === t));
  applyFilter();
  if (!S.view.length) {
    el.stage.style.display = "none";
    showState("empty", "这个筛选下暂时没有单词。");
  } else {
    hideState();
    el.stage.style.display = "";
    renderCard(true);
  }
});

// 键盘
document.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "ArrowLeft") move(-1);
  else if (e.key === "ArrowRight") move(1);
  else if (e.key === " ") { e.preventDefault(); el.flipBtn.click(); }
});

// 触摸：左右滑动切词
let touchX = 0, touchY = 0, touching = false;
el.stage.addEventListener("touchstart", (e: TouchEvent) => {
  if (e.touches.length !== 1) return;
  touching = true;
  swiped = false;
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
el.stage.addEventListener("touchend", (e: TouchEvent) => {
  if (!touching) return;
  touching = false;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchX;
  const dy = t.clientY - touchY;
  if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) {
    swiped = true;
    setTimeout(() => (swiped = false), 500);
    move(dx > 0 ? -1 : 1);
  }
}, { passive: true });

/* ================= 启动 ================= */

boot();
