/* ============================================================
   视觉资产
   1) 单词图案：3D 软胶插画（src/clay.ts）+ 字母纹章兜底
   2) 徽章：12 枚各自刺绣布章（embroidery patch）
   ============================================================ */

import { CLAY } from "./clay";

type Rarity = "common" | "rare" | "epic" | "legendary";

/* ---------- 单词图案 ---------- */

/* ---------- 毛毡字母牌（新增词的视觉锚，替代旧 monogram） ---------- */

const PLATE_PAL = [
  { bg: "#F2AFBB", deep: "#C24A63", ink: "#7E2C3D", hi: "#FFF1F3" },
  { bg: "#F7CE8E", deep: "#C0812A", ink: "#7E5013", hi: "#FFF6E2" },
  { bg: "#DCEBBF", deep: "#6F8C3E", ink: "#4A5C27", hi: "#F6FAEA" },
  { bg: "#BBD5E6", deep: "#5C86A2", ink: "#37596F", hi: "#EFF8FC" },
  { bg: "#DEC3D5", deep: "#95628A", ink: "#663A5C", hi: "#FAEFF6" },
  { bg: "#F4C39F", deep: "#BE6C46", ink: "#81402A", hi: "#FEEFE2" },
];

function yarnBall(cx: number, cy: number, r: number, col: string, hi: string): string {
  const k = r / 10;
  return `<g>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" stroke="${hi}" stroke-width="1.3"/>
  <path d="M${cx - r} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${hi}" stroke-width="${k * .9}" opacity=".5"/>
  <path d="M${cx - r * .84} ${cy + r * .48}a${r * .92} ${r * .92} 0 0 1 ${r * 1.68} 0" fill="none" stroke="${hi}" stroke-width="${k * .75}" opacity=".36"/>
  <circle cx="${cx}" cy="${cy}" r="${k * 1.1}" fill="${hi}" opacity=".45"/>
</g>`;
}

function plateStar(cx: number, cy: number, r: number, col: string): string {
  return `<path d="M${cx} ${cy - r}L${cx + r * .3} ${cy - r * .3}L${cx + r} ${cy}L${cx + r * .3} ${cy + r * .3}L${cx} ${cy + r}L${cx - r * .3} ${cy + r * .3}L${cx - r} ${cy}L${cx - r * .3} ${cy - r * .3}Z" fill="${col}"/>`;
}

/* ---------- 毡贴符号库：按词义给一块"毛毡贴布"图形 ---------- */

type Pal = { bg: string; deep: string; ink: string; hi: string };

const SYM: Record<string, string> = {
  cross: `<rect x="-20" y="-6" width="40" height="12" rx="4"/><rect x="-6" y="-20" width="12" height="40" rx="4"/>`,
  book: `<path d="M-22-16h20a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4h-20z"/><path d="M22-16h-20a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h20z"/><path d="M0-14v30" stroke-width="2"/>`,
  flask: `<path d="M-9-20h18v9l13 25a5 5 0 0 1-5 7h-34a5 5 0 0 1-5-7l13-25z"/><path d="M-9-11h18" stroke-width="2"/><circle cx="-6" cy="12" r="2.6"/><circle cx="6" cy="8" r="2"/>`,
  columns: `<rect x="-24" y="-20" width="48" height="6" rx="2"/><rect x="-24" y="16" width="48" height="6" rx="2"/><rect x="-17" y="-12" width="7" height="27"/><rect x="-3" y="-12" width="7" height="27"/><rect x="11" y="-12" width="7" height="27"/>`,
  film: `<rect x="-24" y="-18" width="48" height="36" rx="3"/><rect x="-20" y="-14" width="5" height="5"/><rect x="-20" y="-4" width="5" height="5"/><rect x="-20" y="6" width="5" height="5"/><rect x="15" y="-14" width="5" height="5"/><rect x="15" y="-4" width="5" height="5"/><rect x="15" y="6" width="5" height="5"/><rect x="-11" y="-12" width="22" height="24" rx="2" stroke-width="2"/>`,
  pizza: `<path d="M0-22-22 20 22 20z"/><circle cx="-5" cy="4" r="3.4"/><circle cx="6" cy="9" r="3"/><circle cx="1" cy="-3" r="2.8"/><path d="M-19 16h38" stroke-width="4"/>`,
  road: `<path d="M-24 20-12-20h24l12 40z"/><rect x="-3" y="-10" width="6" height="9" rx="2"/><rect x="-3" y="4" width="6" height="9" rx="2"/>`,
  plane: `<path d="M0-22v44" /><path d="M-2 0-20 13v6l20-7 20 7v6l-20-13"/><path d="M-4-22 0-26 4-22" stroke-width="2"/>`,
  bus: `<rect x="-24" y="-18" width="48" height="30" rx="6"/><rect x="-19" y="-12" width="16" height="11" rx="2" stroke-width="2"/><rect x="3" y="-12" width="16" height="11" rx="2" stroke-width="2"/><circle cx="-13" cy="16" r="5"/><circle cx="13" cy="16" r="5"/>`,
  car: `<path d="M-24 4h48v10a4 4 0 0 1-4 4h-40a4 4 0 0 1-4-4z"/><path d="M-13 4-7-14h20l8 18" stroke-width="2"/><circle cx="-13" cy="18" r="5"/><circle cx="13" cy="18" r="5"/>`,
  ship: `<path d="M-24 2h48l-9 18a6 6 0 0 1-5 2h-20a6 6 0 0 1-5-2z"/><path d="M0 2v-26l14 16h-14" stroke-width="2"/>`,
  train: `<rect x="-18" y="-24" width="36" height="34" rx="5"/><rect x="-12" y="-17" width="24" height="12" rx="2" stroke-width="2"/><circle cx="-9" cy="16" r="5"/><circle cx="9" cy="16" r="5"/><path d="M-9 20-14 24M9 20l5 4" stroke-width="2"/>`,
  light: `<rect x="-9" y="-24" width="18" height="44" rx="6"/><circle cx="0" cy="-13" r="4.4"/><circle cx="0" cy="0" r="4.4"/><circle cx="0" cy="13" r="4.4"/><path d="M0 20v6" stroke-width="2"/>`,
  foot: `<ellipse cx="0" cy="6" rx="11" ry="16"/><circle cx="-9" cy="-13" r="3.4"/><circle cx="-2" cy="-16" r="3"/><circle cx="5" cy="-15" r="2.7"/><circle cx="11" cy="-11" r="2.4"/>`,
  shield: `<path d="M0-24 22-16v16c0 14-14 22-22 26-22-26 0-10-22-18z"/><path d="M-8 0l6 7 12-13" stroke-width="3" stroke-dasharray="0"/>`,
  wind: `<path d="M-24-8h30a7 7 0 1 0-7 7" stroke-width="3"/><path d="M-22 4h22a6 6 0 1 1 6 6" stroke-width="3"/><path d="M-16 15h14a5 5 0 1 0-5 5" stroke-width="3"/>`,
  sun: `<circle cx="0" cy="0" r="13"/><path d="M0-24v7M0 17v7M-24 0h7M17 0h7M-17-17l5 5M12 12l5 5M-17 17l5-5M12-12l5-5" stroke-width="3"/>`,
  moon: `<path d="M6-22a24 24 0 1 0 0 44 20 20 0 0 1 0-44z"/>`,
  bag: `<path d="M-18-12h36l3 32a4 4 0 0 1-4 4h-34a4 4 0 0 1-4-4z"/><path d="M-9-12a9 9 0 0 1 18 0" stroke-width="2.6"/>`,
  envelope: `<rect x="-24" y="-15" width="48" height="30" rx="3"/><path d="M-24-15 0 6l24-21" stroke-width="2.4"/>`,
  note: `<path d="M-12-14v26a6 6 0 1 0 6-6" stroke-width="3"/><path d="M8-8v22a5 5 0 1 0 5-5" stroke-width="3"/><path d="M-12-14l20-6" stroke-width="2.4"/>`,
  mic: `<rect x="-8" y="-24" width="16" height="26" rx="8"/><path d="M-16-2a16 16 0 0 0 32 0" stroke-width="2.6"/><path d="M0 14v8M-8 22h16" stroke-width="2.6"/>`,
  heart: `<path d="M0-16a11 11 0 0 1 19 5c2 11-10 19-19 25-9-6-21-14-19-25a11 11 0 0 1 19-5z"/>`,
  drop: `<path d="M0-24c8 12 16 18 16 24a16 16 0 1 1-32 0c0-6 8-12 16-24z"/>`,
  mountain: `<path d="M-26 20-6-14 6 6l8-10 26 38z"/><path d="M-14-12-6-14 2-4" stroke-width="2"/>`,
  tree: `<circle cx="0" cy="-6" r="19"/><path d="M-19 8q6-6 19-4 19 4 19 4" stroke-width="2"/><path d="M0 12v12" stroke-width="3.4"/>`,
  gear: `<circle cx="0" cy="0" r="14"/><circle cx="0" cy="0" r="5" stroke-width="2"/><path d="M0-24v7M0 17v7M-24 0h7M17 0h7M-17-17l5 5M12 12l5 5M-17 17l5-5M12-12l5-5" stroke-width="3.4"/>`,
  wrench: `<path d="M-20 18-6 4" stroke-width="5"/><path d="M-6 4a11 11 0 1 1 15-6l-9 3-3-9 12-3a11 11 0 0 0-15 6z"/>`,
  fish: `<path d="M-6 0h22l10-11v22l-10-11"/><path d="M-6-14c-8 0-14 6-14 14 0 8 6 14 14 14" stroke-width="0"/><circle cx="0" cy="0" r="14"/><circle cx="5" cy="-3" r="2.2"/>`,
  pill: `<g transform="rotate(-28)"><rect x="-22" y="-9" width="44" height="18" rx="9"/><path d="M0-9v18" stroke-width="2"/></g>`,
  flag: `<path d="M-16 22v-44" stroke-width="3.4"/><path d="M-16-22h30l-7 11 7 11h-30z"/>`,
  home: `<path d="M-22 0 0-20 22 0" stroke-width="3"/><path d="M-16 0v20h32v-20" stroke-width="2"/><rect x="-5" y="8" width="10" height="12" stroke-width="2"/>`,
  pencil: `<path d="M-22 22h12l26-26a6 6 0 0 0-8-8l-26 26z"/><path d="M-16 16l-4 4" stroke-width="2"/><path d="M-20 12l8 8" stroke-width="2"/>`,
  clock: `<circle cx="0" cy="0" r="22"/><path d="M0-13v13h11" stroke-width="3"/>`,
  happy: `<circle cx="0" cy="0" r="22"/><circle cx="-8" cy="-5" r="2.6"/><circle cx="8" cy="-5" r="2.6"/><path d="M-10 5q10 11 20 0" stroke-width="3"/>`,
};

const ICON_MAP: Record<string, string[]> = {
  cross: ["hospital"],
  book: ["library", "bookstore", "comic", "story", "word"],
  flask: ["science", "scientist"],
  columns: ["museum"],
  film: ["cinema", "film"],
  pizza: ["pizza", "restaurant", "delicious"],
  road: ["street", "crossing"],
  plane: ["plane", "pilot", "trip"],
  bus: ["bus"],
  car: ["taxi", "drive", "car"],
  ship: ["ship", "fisherman"],
  train: ["subway", "train"],
  light: ["light", "traffic", "rule"],
  foot: ["foot", "hiking"],
  shield: ["protect", "police", "must", "rule"],
  wind: ["fast", "breath", "cloudy", "weather"],
  sun: ["sunshine", "weather", "early", "morning"],
  moon: ["evening", "night", "tonight"],
  bag: ["bag", "supermarket", "buy", "need"],
  envelope: ["letter", "postcard", "postman", "post", "receive"],
  note: ["sing", "dance", "piano"],
  mic: ["teach", "speak", "sing"],
  heart: ["favourite", "happy", "hobby", "love", "beautiful", "share"],
  drop: ["river", "dive", "deep", "temperature"],
  mountain: ["mountain", "forest", "season"],
  tree: ["environment", "forest"],
  gear: ["engineer", "design", "job", "factory", "exercise"],
  wrench: ["worker", "factory"],
  fish: ["fish", "fisherman"],
  pill: ["medicine", "ill", "doctor", "nurse", "hurt"],
  flag: ["country", "language", "important"],
  home: ["live", "home", "together", "visit"],
  pencil: ["study", "practise", "lesson", "plan", "word"],
  clock: ["count", "wait", "tomorrow", "week", "rest", "early"],
  happy: ["wonderful", "interesting", "happy", "feel"],
};

function iconFor(word: string): string | null {
  const k = word.toLowerCase().replace(/[^a-z]/g, "");
  for (const kind in ICON_MAP) {
    if (ICON_MAP[kind].some((t) => k === t || k.startsWith(t) || k.includes(t))) return kind;
  }
  return null;
}

function feltIcon(kind: string, pal: Pal, x: number, y: number, sc: number): string {
  const inner = SYM[kind] || "";
  return `<g transform="translate(${x} ${y}) scale(${sc})" fill="${pal.hi}" stroke="${pal.deep}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".95">
  <g transform="translate(2 3)" opacity=".2" style="fill:none;stroke:${pal.deep}">${inner}</g>
  ${inner}
</g>`;
}

/** 程序化毛毡字母牌：横版毡片 + 首字母 + 词义毡贴符号，每词配色/形制/装饰各异 */
export function feltPlate(word: string, groupId?: string): string {
  const w = (word || "?").trim();
  const ch = w.slice(0, 1).toUpperCase();
  let h = 0;
  for (let i = 0; i < w.length; i++) h = (h * 33 + w.charCodeAt(i) * (i + 3)) % 9973;
  const UNIT_PAL: Record<string, number> = {
    pep6a_u1: 5, pep6a_u2: 3, pep6a_u3: 4, pep6a_u4: 0, pep6a_u5: 2, pep6a_u6: 1,
  };
  const palIdx = groupId && UNIT_PAL[groupId] !== undefined ? UNIT_PAL[groupId] : h % PLATE_PAL.length;
  const pal = PLATE_PAL[palIdx];
  const shape = (h >> 2) % 3;
  const tilt = ((h >> 6) % 7) - 3;
  const kind = iconFor(w);

  let body = "";
  if (shape === 0) {
    body = `<path d="M46 20h236q24 0 24 24v72q0 24-24 24H46q-24 0-24-24V44q0-24 24-24z" fill="${pal.bg}"/>`;
  } else if (shape === 1) {
    body = `<path d="M40 22h242a18 18 0 0 1 18 18v62a18 18 0 0 1-18 18H40a18 18 0 0 1-18-18V40a18 18 0 0 1 18-18z" fill="${pal.bg}"/>`;
  } else {
    body = `<path d="M40 18h224l22 52-22 52H40l-22-52z" fill="${pal.bg}"/>`;
  }
  const grained = body.replace(/fill="[^"]+"/g, `fill="url(#pg${h})"`);

  const inner = `<path d="M42 28h240" stroke="${pal.deep}" stroke-width="1.4" stroke-dasharray="5 3.4" opacity=".3"/>
  <path d="M42 126h240" stroke="${pal.deep}" stroke-width="1.4" stroke-dasharray="5 3.4" opacity=".3"/>`;

  const hasIcon = !!kind;
  const letterX = hasIcon ? 68 : 92;
  const letterSize = hasIcon ? 58 : 68;
  const letters = `<text x="${letterX + 2}" y="88" text-anchor="middle"
    font-family="'Space Grotesk','Noto Sans SC',sans-serif" font-size="${letterSize}" font-weight="700"
    fill="${pal.hi}" opacity=".6" aria-hidden="true">${ch}</text>
  <text x="${letterX}" y="86" text-anchor="middle"
    font-family="'Space Grotesk','Noto Sans SC',sans-serif" font-size="${letterSize}" font-weight="700"
    fill="${pal.ink}" stroke="${pal.hi}" stroke-width="3.2" stroke-dasharray="4.5 3" paint-order="stroke" opacity=".28" aria-hidden="true">${ch}</text>
  <text x="${letterX}" y="86" text-anchor="middle"
    font-family="'Space Grotesk','Noto Sans SC',sans-serif" font-size="${letterSize}" font-weight="700"
    fill="${pal.ink}" letter-spacing=".5">${ch}</text>`;

  let decor = hasIcon ? feltIcon(kind, pal, 180, 70, 1.55) : "";
  if (!hasIcon) {
    if (((h >> 4) % 3) === 0) decor = yarnBall(196, 66, 20, pal.deep, pal.hi) + yarnBall(238, 44, 13, pal.deep, pal.hi) + yarnBall(244, 94, 9, pal.deep, pal.hi);
    else if (((h >> 4) % 3) === 1) decor = yarnBall(186, 74, 16, pal.deep, pal.hi) + plateStar(236, 48, 15, pal.hi) + plateStar(262, 84, 9, pal.hi) + plateStar(216, 104, 7, pal.deep);
    else decor = `<path d="M166 52q26-22 56-6" fill="none" stroke="${pal.deep}" stroke-width="4" stroke-dasharray="5 4" opacity=".5"/>
      <path d="M170 96q24 20 54 6" fill="none" stroke="${pal.deep}" stroke-width="4" stroke-dasharray="5 4" opacity=".5"/>
      ${yarnBall(238, 72, 18, pal.deep, pal.hi)}`;
  }

  const chipDot = `<path d="M${(letterX + 34).toFixed(0)} 26a4 4 0 1 0 .1 0" fill="${pal.deep}" opacity=".3"/>`;

  return `<svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" aria-label="${ch}" role="img">
  <defs><pattern id="pg${h}" width="9" height="9" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2.5" r=".9" fill="${pal.deep}" opacity=".22"/>
    <circle cx="6.5" cy="6" r="1.1" fill="${pal.hi}" opacity=".5"/>
    <circle cx="7.5" cy="1.5" r=".6" fill="${pal.deep}" opacity=".14"/>
    <path d="M0 4.5h9" stroke="${pal.hi}" stroke-width=".5" opacity=".18"/>
  </pattern></defs>
  <g transform="rotate(${tilt} 150 70)">
    <g transform="translate(4 7)" opacity=".4" style="filter:none">${body.replace(/fill="[^"]+"/g, `fill="${pal.deep}"`).replace(/fill="url\([^)]*\)"/g, `fill="${pal.deep}"`)}</g>
    <g transform="translate(-1 -1)" opacity=".55">${body.replace(/fill="[^"]+"/g, `stroke="${pal.hi}"`).replace(/fill="url\([^)]*\)"/g, `stroke="${pal.hi}"`)}</g>
    ${body}${grained}
    ${inner}
    ${letters}
    ${decor}
    ${chipDot}
  </g>
</svg>`;
}

export function wordGlyph(word: string, groupId?: string): string {
  const key = (word || "").toLowerCase().trim();
  const img = CLAY[key];
  if (img) return `<img class="clay" src="data:image/webp;base64,${img}" alt="${key}" draggable="false">`;
  return feltPlate(word, groupId);
}

export function hasRealGlyph(word: string): boolean {
  return !!CLAY[(word || "").toLowerCase().trim()];
}

/* ---------- 徽章：刺绣布章 ---------- */

function hex2rgb(h: string): [number, number, number] {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}
function rgb2hex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return "#" + c(r) + c(g) + c(b);
}
function mix(a: string, b: string, t: number): string {
  const x = hex2rgb(a), y = hex2rgb(b);
  return rgb2hex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
}
const lighten = (c: string, t: number) => mix(c, "#FFFFFF", t);
const darken = (c: string, t: number) => mix(c, "#0A0806", t);

/* ---------- 轮廓 ---------- */

type Silhouette =
  | "circle" | "scallop" | "gear" | "star5" | "hex"
  | "diamond" | "sunburst" | "flower6" | "shield" | "arch";

const CX = 50, CY = 50;

function polarPath(cx: number, cy: number, n: number, fn: (i: number, a: number) => number): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = fn(i, a);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  return d + "Z";
}

function shapePath(kind: Silhouette, R: number): string {
  switch (kind) {
    case "circle":
      return `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY} A ${R} ${R} 0 0 1 ${CX - R} ${CY} Z`;

    case "scallop":
      return polarPath(CX, CY, 160, (i) => {
        const a = (Math.PI * 2 * i) / 160;
        const wob = Math.cos(a * 17);
        return R * (0.955 + 0.045 * wob) * (1 - 0.012 * Math.abs(wob));
      });

    case "gear":
      return polarPath(CX, CY, 120, (i) => {
        const a = (Math.PI * 2 * i) / 120;
        return R * (0.9 + 0.1 * Math.cos(a * 14));
      });

    case "star5":
      return polarPath(CX, CY, 10, (i) => (i % 2 === 0 ? R + 3 : R * 0.66));

    case "hex":
      return polarPath(CX, CY, 96, (i) => {
        const a = (Math.PI * 2 * i) / 96;
        return R * (0.94 + 0.06 * Math.cos(a * 6));
      });

    case "diamond": {
      const w = R * 1.1, h = R * 1.16;
      return `M ${CX} ${CY - h} Q ${CX + w * 0.36} ${CY - h * 0.4} ${CX + w} ${CY} Q ${CX + w * 0.36} ${CY + h * 0.4} ${CX} ${CY + h} Q ${CX - w * 0.36} ${CY + h * 0.4} ${CX - w} ${CY} Q ${CX - w * 0.36} ${CY - h * 0.4} ${CX} ${CY - h} Z`;
    }

    case "sunburst":
      return polarPath(CX, CY, 72, (i) => (i % 2 === 0 ? R + 3.6 : R - 1.6));

    case "flower6":
      return polarPath(CX, CY, 180, (i) => {
        const a = (Math.PI * 2 * i) / 180;
        return R * (0.9 + 0.1 * Math.cos(a * 6));
      });

    case "shield": {
      const top = CY - R * 1.0, bot = CY + R * 1.12, hw = R * 1.0;
      return `M ${CX - hw} ${top + R * 0.24}
        Q ${CX - hw} ${top} ${CX - hw * 0.72} ${top}
        L ${CX + hw * 0.72} ${top}
        Q ${CX + hw} ${top} ${CX + hw} ${top + R * 0.24}
        L ${CX + hw} ${bot - R * 0.46}
        Q ${CX + hw} ${bot - R * 0.08} ${CX} ${bot}
        Q ${CX - hw} ${bot - R * 0.08} ${CX - hw} ${bot - R * 0.46} Z`;
    }

    case "arch": {
      const hw = R * 1.02, top = CY - R * 0.9, bot = CY + R * 0.92;
      return `M ${CX - hw} ${bot} L ${CX - hw} ${top + R * 0.3}
        A ${hw} ${hw * 0.86} 0 0 1 ${CX + hw} ${top + R * 0.3}
        L ${CX + hw} ${bot} Q ${CX + hw * 0.5} ${bot + R * 0.1} ${CX} ${bot + R * 0.12}
        Q ${CX - hw * 0.5} ${bot + R * 0.1} ${CX - hw} ${bot} Z`;
    }
  }
  return shapePath("circle", R);
}

/* ---------- 装饰（全部按绣线做法：虚线 + 针脚） ---------- */

type Deco = "laurel" | "rays" | "rivets" | "beads" | "chevrons" | "stars" | "doubleline" | "crosshair" | "none";

function decoLayer(kind: Deco, R: number, th: string, th2: string): string {
  let out = "";
  const dash = 'stroke-dasharray="4 2.6"';
  switch (kind) {
    case "beads": {
      const n = 22;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = CX + Math.cos(a) * (R - 3.4);
        const y = CY + Math.sin(a) * (R - 3.4);
        out += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.35" fill="${th}" opacity=".9"/>`;
      }
      break;
    }
    case "rivets": {
      const n = 12;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = CX + Math.cos(a) * (R * 0.8);
        const y = CY + Math.sin(a) * (R * 0.8);
        out += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.7" fill="${th2}" opacity=".55"/>
        <circle cx="${x.toFixed(2)}" cy="${(y - .55).toFixed(2)}" r="1.3" fill="${th}" opacity=".85"/>`;
      }
      break;
    }
    case "rays": {
      const n = 34;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r1 = R * 0.84, r2 = R * 0.97;
        const x1 = CX + Math.cos(a) * r1, y1 = CY + Math.sin(a) * r1;
        const x2 = CX + Math.cos(a) * r2, y2 = CY + Math.sin(a) * r2;
        out += `<path d="M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}" stroke="${th}" stroke-width="1.15" opacity=".5" ${dash}/>`;
      }
      break;
    }
    case "chevrons": {
      const y0 = CY + R * 0.5;
      for (let i = 0; i < 3; i++) {
        const y = y0 + i * 4.4;
        out += `<path d="M${CX - 8.5} ${y} L${CX} ${y + 4} L${CX + 8.5} ${y}" stroke="${th}" stroke-width="1.6" fill="none" opacity="${0.6 - i * 0.13}" ${dash} stroke-linecap="round"/>`;
      }
      break;
    }
    case "stars": {
      const pos: [number, number, number][] = [
        [CX + R * 0.6, CY - R * 0.58, 2.7],
        [CX - R * 0.64, CY - R * 0.4, 2.0],
        [CX + R * 0.54, CY + R * 0.5, 2.2],
        [CX - R * 0.48, CY + R * 0.56, 1.7],
        [CX + R * 0.1, CY - R * 0.82, 1.5],
      ];
      for (const [x, y, s] of pos) {
        out += `<path d="M${x} ${y - s}L${x + s * .4} ${y - s * .4}L${x + s} ${y}L${x + s * .4} ${y + s * .4}L${x} ${y + s}L${x - s * .4} ${y + s * .4}L${x - s} ${y}L${x - s * .4} ${y - s * .4}Z" fill="${th}" opacity=".62"/>`;
      }
      break;
    }
    case "doubleline": {
      out += `<path d="${shapePath("circle", R * 0.86)}" fill="none" stroke="${th}" stroke-width="1.3" opacity=".55" ${dash}/>`;
      out += `<path d="${shapePath("circle", R * 0.79)}" fill="none" stroke="${th}" stroke-width="1" opacity=".4" stroke-dasharray="2 2.4"/>`;
      break;
    }
    case "crosshair": {
      for (const a of [0, 90, 180, 270]) {
        const rad = (a * Math.PI) / 180;
        const r1 = R * 0.66, r2 = R * 0.92;
        out += `<path d="M${(CX + Math.cos(rad) * r1).toFixed(2)} ${(CY + Math.sin(rad) * r1).toFixed(2)}L${(CX + Math.cos(rad) * r2).toFixed(2)} ${(CY + Math.sin(rad) * r2).toFixed(2)}" stroke="${th}" stroke-width="1.5" opacity=".5" ${dash}/>`;
      }
      out += `<circle cx="${CX}" cy="${CY}" r="${(R * 0.7).toFixed(1)}" fill="none" stroke="${th}" stroke-width="1.2" opacity=".4" stroke-dasharray="3 3.2"/>`;
      break;
    }
    case "laurel": {
      for (const side of [-1, 1]) {
        out += `<path d="M${CX + side * R * 0.82} ${CY + R * 0.42} Q ${CX + side * R * 0.96} ${CY - R * 0.12} ${CX + side * R * 0.56} ${CY - R * 0.64}" stroke="${th}" stroke-width="1.6" fill="none" opacity=".7" ${dash}/>`;
        for (let i = 0; i < 4; i++) {
          const t = 0.16 + i * 0.24;
          const lx = CX + side * (R * 0.84 + R * 0.11 * Math.sin(t * 3));
          const ly = CY + R * 0.42 - t * (R * 1.06);
          out += `<ellipse cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" rx="3.5" ry="1.85" transform="rotate(${side * 32} ${lx.toFixed(2)} ${ly.toFixed(2)})" fill="${th}" opacity=".72"/>`;
        }
      }
      break;
    }
  }
  return out;
}

/* ---------- 符号（24×24 绣线图案） ---------- */

const BADGE_SYMBOL: Record<string, string> = {
  hello: '<rect x="2.4" y="4" width="18" height="12.8" rx="4.6"/><path d="M7.8 16.6l-.5 4.6 4.4-2.8"/><path d="M17.8 1.8l.4 1.4 1.4.4-1.4.4-.4 1.4-.4-1.4-1.4-.4 1.4-.4z"/>',
  first: '<rect x="3" y="6.4" width="17.6" height="13.2" rx="3.8"/><path d="M6 9.4h3.2M14.8 9.4h3.2"/><path d="M12 1.8l.5 1.8 1.8.5-1.8.5-.5 1.8-.5-1.8-1.8-.5 1.8-.5z"/>',
  sound: '<circle cx="7.6" cy="15.6" r="3.9"/><path d="M11.4 15.4V5.4c2.8.4 4.6 1.8 5.6 4"/><circle cx="18.2" cy="7.6" r=".85"/><circle cx="19.8" cy="11" r="1.15"/><circle cx="20.8" cy="15.2" r="1.45"/>',
  day1: '<rect x="3.2" y="5.4" width="17.4" height="14.2" rx="3.4"/><path d="M3.2 10.2h17.4"/><path d="M8.2 3.2v3.6M15.8 3.2v3.6"/>',
  ten: '<path d="M12 3.8L14.2 9.4 20.2 9.7 15.5 13.5 17.1 19.4 12 16.1 6.9 19.4 8.5 13.5 3.8 9.7 9.8 9.4Z"/>',
  week: '<path d="M12 3.4c2.9 3.3 4.4 5.9 4.4 8.2a4.4 4.4 0 0 1-8.8 0c0-2.3 1.5-4.9 4.4-8.2z"/>',
  fifty: '<path d="M12 8.2c-2.2-1.8-5.2-2-7.6-1.2v10.2c2.4-.8 5.4-.6 7.6 1.2 2.2-1.8 5.2-2 7.6-1.2V7c-2.4-.8-5.4-.6-7.6 1.2z"/><path d="M12 8.2v10.4"/>',
  group: '<path d="M7.2 3.4h9.6v5a4.8 4.8 0 0 1-9.6 0z"/><path d="M7.2 5H4.2a2.8 2.8 0 0 0 2.8 3"/><path d="M16.8 5h3a2.8 2.8 0 0 1-2.8 3"/><path d="M12 13.2v2.6"/><path d="M8.6 20h6.8c0-2.2.6-3 .6-4.2H8c0 1.2.6 2 .6 4.2z"/>',
  morning: '<circle cx="12" cy="13.4" r="5.4"/><path d="M12 4.4v2.2M5.4 6.6l1.6 1.6M18.6 6.6l-1.6 1.6M3 13.4h2.2M18.8 13.4h2.2"/>',
  night: '<path d="M15.2 4.2a8.4 8.4 0 1 0 5 12.6 6.8 6.8 0 0 1-5-12.6z"/><path d="M19.4 5.4l.4 1.5 1.5.4-1.5.4-.4 1.5-.4-1.5-1.5-.4 1.5-.4z"/>',
  hunter: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.6"/><path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2"/>',
  bounce: '<path d="M6.4 19.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v7.2"/><path d="M8.4 7l3.6 3.6 3.6-3.6"/><path d="M3.2 19.6h17.6"/>',
};

/** 二次元大眼睛 + ω 嘴 + 腮红，@ 为面部深色占位 */
const FACE: Record<string, string> = {
  hello: 'EYE(8.9,9.4,1.8,2.4)EYE(15.1,9.4,1.8,2.4)MOUTH(12,12.9,1.05,.9)BLUSH(5.9,11.2)BLUSH(18.1,11.2)',
  first: 'EYE(9.1,11.2,1.75,2.35)EYE(14.9,11.2,1.75,2.35)MOUTH(12,14.1,1,.85)BLUSH(6.7,13.4)BLUSH(17.3,13.4)',
  sound: 'EYE(6.5,15.2,1.3,1.8)EYE(8.8,15.2,1.3,1.8)MOUTH(7.65,17.1,.82,.68)BLUSH(4.9,16.7,1.25)BLUSH(10.3,16.7,1.25)',
  day1: 'EYE(9.2,14.1,1.6,2.1)EYE(14.8,14.1,1.6,2.1)MOUTH(12,16.9,.92,.72)BLUSH(6.7,16.4)BLUSH(17.3,16.4)',
  ten: 'EYE(10,11.3,1.65,2.2)EYE(14,11.3,1.65,2.2)MOUTH(12,13.7,1,.74)BLUSH(7.9,13.5,1.5)BLUSH(16.1,13.5,1.5)',
  week: 'EYE(10,12.3,1.55,2.1)EYE(14,12.3,1.55,2.1)MOUTH(12,14.7,.9,.7)BLUSH(8.4,14.2,1.3)BLUSH(15.6,14.2,1.3)',
  fifty: 'EYE(8,10.9,1.45,1.95)EYE(16,10.9,1.45,1.95)MOUTH(7.1,13.2,.72,.55)MOUTH(14.5,13.2,.72,.55)BLUSH(6.1,12.5,1.15)BLUSH(17.9,12.5,1.15)',
  group: 'EYE(9.7,6.7,1.4,1.9)EYE(14.3,6.7,1.4,1.9)MOUTH(12,8.6,.85,.65)BLUSH(7.4,8.7,1.2)BLUSH(16.6,8.7,1.2)',
  morning: 'EYE(10,12.7,1.6,2.1)EYE(14,12.7,1.6,2.1)MOUTH(12,15,.95,.72)BLUSH(7.6,14.6)BLUSH(16.4,14.6)',
  night: 'EYE(9.4,11.5,1.4,1.85)EYE(12.9,11.1,1.25,1.7)MOUTH(10.9,13.7,.8,.62)BLUSH(8.1,13.6,1.1)BLUSH(14.4,13.2,1.05)',
  hunter: 'EYE(10.4,11.6,1.45,1.9)EYE(13.6,11.6,1.45,1.9)MOUTH(12,13.5,.85,.65)BLUSH(8.9,13.4,1.1)BLUSH(15.1,13.4,1.1)',
  bounce: 'EYE(10.4,13.9,1.4,1.85)EYE(13.6,13.9,1.4,1.85)MOUTH(12,15.7,.8,.6)BLUSH(8.7,15.4,1.1)BLUSH(15.3,15.4,1.1)',
};

function catEars(R: number, cloth: string, edge: string, deep: string): string {
  const k = R / 44;
  const ear = (dir: 1 | -1) => {
    const xb = CX + dir * 30 * k, yb = CY - 20 * k;
    const xt = CX + dir * 20 * k, yt = CY - 54 * k;
    const xb2 = CX + dir * 4 * k, yb2 = CY - 28 * k;
    const d = `M${xb.toFixed(1)} ${yb.toFixed(1)} Q${(CX + dir * 32 * k).toFixed(1)} ${(CY - 42 * k).toFixed(1)} ${xt.toFixed(1)} ${yt.toFixed(1)} Q${(CX + dir * 10 * k).toFixed(1)} ${(CY - 40 * k).toFixed(1)} ${xb2.toFixed(1)} ${yb2.toFixed(1)} Z`;
    const inner = `M${(CX + dir * 24 * k).toFixed(1)} ${(CY - 26 * k).toFixed(1)} Q${(CX + dir * 24 * k).toFixed(1)} ${(CY - 42 * k).toFixed(1)} ${(CX + dir * 19 * k).toFixed(1)} ${(CY - 48 * k).toFixed(1)} Q${(CX + dir * 11 * k).toFixed(1)} ${(CY - 40 * k).toFixed(1)} ${(CX + dir * 10 * k).toFixed(1)} ${(CY - 31 * k).toFixed(1)} Z`;
    return `<path d="${d}" fill="${cloth}" stroke="${deep}" stroke-width="${(5 * k).toFixed(1)}" stroke-linejoin="round"/>`
      + `<path d="${inner}" fill="#FFB6C8" opacity=".55"/>`
      + `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${(2.2 * k).toFixed(1)}" stroke-linejoin="round"/>`;
  };
  return ear(-1) + ear(1);
}

function faceSVG(id: string, color: string): string {
  const src = FACE[id];
  if (!src) return "";
  let out = src
    .replace(/EYE\(([\d.]+),([\d.]+),([\d.]+),([\d.]+)\)/g, (_m, cx, cy, rx, ry) => {
      const x = +cx, y = +cy, a = +rx, b = +ry;
      const A = a * 1.13, B = b * 1.11;
      return `<ellipse cx="${x}" cy="${y}" rx="${A.toFixed(2)}" ry="${B.toFixed(2)}" fill="${color}"/>`
        + `<circle cx="${(x - A * 0.33).toFixed(2)}" cy="${(y - B * 0.38).toFixed(2)}" r="${(B * 0.36).toFixed(2)}" fill="#fff"/>`
        + `<circle cx="${(x + A * 0.34).toFixed(2)}" cy="${(y + B * 0.36).toFixed(2)}" r="${(B * 0.18).toFixed(2)}" fill="#fff" opacity=".9"/>`;
    })
    .replace(/MOUTH\(([\d.]+),([\d.]+),([\d.]+),([\d.]+)\)/g, (_m, cx, cy, u, v) => {
      const x = +cx, y = +cy, a = +u, b = +v;
      return `<path d="M${(x - a).toFixed(2)} ${y}q${a} ${b} ${(a * 2).toFixed(2)} 0q${a} ${b} ${(a * 2).toFixed(2)} 0" fill="none" stroke="${color}" stroke-width="${(a * 0.9).toFixed(2)}" stroke-linecap="round"/>`;
    })
    .replace(/BLUSH\(([\d.]+),([\d.]+)(?:,([\d.]+))?\)/g, (_m, cx, cy, s) => {
      const x = +cx, y = +cy, k = s ? +s : 1.55;
      return `<ellipse cx="${x}" cy="${y}" rx="${k}" ry="${(k * 0.6).toFixed(2)}" fill="#FF8FA8" opacity=".55"/>`;
    });
  return out;
}

/* ---------- 12 枚各自刺绣方案 ---------- */

type StitchStyle = "satin" | "chain" | "cross" | "couching" | "seed";

interface StitchSpec { w: number; dash: string; gap: number }

/** 绣法：线宽 / 针距 / 锁边密度，每枚各不相同 */
const STITCH: Record<StitchStyle, StitchSpec> = {
  satin:    { w: 3.1, dash: "4.6 2.1", gap: 2.4 },  // 缎面绣：密实平针
  chain:    { w: 2.8, dash: "2.6 2.6", gap: 2.2 },  // 链绣：点状链
  cross:    { w: 3.3, dash: "6 3",     gap: 3.0 },  // 十字绣：长针加粗
  couching: { w: 3.0, dash: "1.8 2.4", gap: 2.0 },  // 钉线绣：细碎短针
  seed:     { w: 3.4, dash: "9 3.6",   gap: 3.4 },  // 种子绣：疏朗大针
};

interface BadgeDesign {
  silhouette: Silhouette;
  R: number;
  deco: Deco;
  cloth: string;   // 布底主色
  thread: string;  // 绣线主色
  stitch: StitchStyle;
}

const DESIGN: Record<string, BadgeDesign> = {
  hello:   { silhouette: "scallop",  R: 44, deco: "beads",     cloth: "#FFECF2", thread: "#E2335A", stitch: "chain" },
  first:   { silhouette: "circle",   R: 44, deco: "doubleline",cloth: "#DEE9FF", thread: "#3F6BF0", stitch: "satin" },
  sound:   { silhouette: "sunburst", R: 43, deco: "rays",      cloth: "#D9F6F1", thread: "#00A98E", stitch: "couching" },
  day1:    { silhouette: "hex",      R: 44, deco: "chevrons",  cloth: "#FFF1CE", thread: "#EF9A12", stitch: "cross" },
  ten:     { silhouette: "star5",    R: 42, deco: "stars",     cloth: "#EFE6FF", thread: "#7A4BFF", stitch: "seed" },
  week:    { silhouette: "gear",     R: 44, deco: "stars",     cloth: "#FFEBDD", thread: "#FF7139", stitch: "satin" },
  fifty:   { silhouette: "flower6",  R: 44, deco: "beads",     cloth: "#FDE8F0", thread: "#C81757", stitch: "chain" },
  group:   { silhouette: "shield",   R: 43, deco: "laurel",    cloth: "#E4F6E0", thread: "#2AA84E", stitch: "cross" },
  morning: { silhouette: "diamond",  R: 44, deco: "beads",     cloth: "#FFF3D8", thread: "#FFA11C", stitch: "satin" },
  night:   { silhouette: "hex",      R: 43, deco: "stars",     cloth: "#E7EAFF", thread: "#4A5AD4", stitch: "couching" },
  hunter:  { silhouette: "circle",   R: 44, deco: "crosshair", cloth: "#DEF0FF", thread: "#0E86C9", stitch: "seed" },
  bounce:  { silhouette: "circle",   R: 43, deco: "chevrons",  cloth: "#FFEAF5", thread: "#C22E7C", stitch: "chain" },
};

export interface BadgeShape {
  id: string;
  name: string;
  rarity: Rarity;
}

export interface BadgeOpts {
  /** 简化渲染：省掉布料噪点滤镜，用于徽章墙批量展示 */
  simple?: boolean;
}

export function badgeSVG(def: BadgeShape, opts: BadgeOpts = {}): string {
  const d = DESIGN[def.id] || DESIGN.first;
  const uid = "b_" + def.id;
  const R = d.R;
  const st = STITCH[d.stitch];

  const cloth = d.cloth;
  const clothHi = lighten(cloth, 0.1);
  const clothLo = darken(cloth, 0.12);
  const edge = darken(cloth, 0.3);
  const edgeDeep = darken(cloth, 0.46);
  const edgeHi = lighten(edge, 0.34);
  const th = d.thread;
  const thLo = darken(th, 0.32);
  const thHi = lighten(th, 0.44);
  const thMid = mix(th, cloth, 0.45);
  const faceCol = darken(th, 0.4);
  const face = faceSVG(def.id, faceCol);
  const EARRED = def.id === "first" || def.id === "hunter" || def.id === "bounce" || def.id === "sound";
  const ears = EARRED ? catEars(R, cloth, edge, edgeDeep) : "";

  const rEnamel = R * 0.68;
  const outer = shapePath(d.silhouette, R);
  const inner = shapePath(d.silhouette, rEnamel);
  const rimLine = shapePath(d.silhouette, R * 0.9);
  const sym = BADGE_SYMBOL[def.id] || BADGE_SYMBOL.first;
  const symScale = (rEnamel * 1.56) / 24;
  const phase = (def.id.length * 1.7) % 5;

  const symG = `<g transform="translate(${CX} ${CY}) scale(${symScale.toFixed(3)}) translate(-12 -12)">
    <circle cx="12" cy="12" r="13.5" fill="${lighten(cloth, 0.66)}" opacity=".18"/>
    <g fill="none" stroke="${darken(th, 0.06)}" stroke-width="${(st.w + 0.5).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity=".28" transform="translate(1 1.3)">${sym}</g>
    <g fill="none" stroke="${th}" stroke-width="${st.w}" stroke-linecap="round" stroke-linejoin="round">${sym}</g>
    <g fill="none" stroke="${thLo}" stroke-width="${st.w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${st.dash}" stroke-dashoffset="${phase}" opacity=".26">${sym}</g>
    <g fill="none" stroke="${thHi}" stroke-width="${(st.w * 0.32).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity=".55" transform="translate(-.5 -.5)">${sym}</g>
  </g>`;

  /* 毡球：徽章边上的小毛线球，增加手工感 */
  const yarnC = (x: number, y: number, r: number) =>
    `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${th}"/>
     <path d="M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(2 * r).toFixed(1)} 0" fill="none" stroke="${thHi}" stroke-width="${(r * .42).toFixed(1)}" opacity=".55"/>
     <path d="M${(x - r * .8).toFixed(1)} ${(y + r * .45).toFixed(1)}a${(r * .85).toFixed(1)} ${(r * .85).toFixed(1)} 0 0 1 ${(r * 1.6).toFixed(1)} 0" fill="none" stroke="${thHi}" stroke-width="${(r * .32).toFixed(1)}" opacity=".38"/></g>`;
  const balls = yarnC(CX + rEnamel * .92, CY - rEnamel * .78, R * .075) + yarnC(CX - rEnamel * .95, CY + rEnamel * .5, R * .058);

  const spkS = (x: number, y: number, n: number, op: number) =>
    `<path d="M${x.toFixed(1)} ${(y - n).toFixed(1)} L${(x + n * 0.3).toFixed(1)} ${(y - n * 0.3).toFixed(1)} L${(x + n).toFixed(1)} ${y.toFixed(1)} L${(x + n * 0.3).toFixed(1)} ${(y + n * 0.3).toFixed(1)} L${x.toFixed(1)} ${(y + n).toFixed(1)} L${(x - n * 0.3).toFixed(1)} ${(y + n * 0.3).toFixed(1)} L${(x - n).toFixed(1)} ${y.toFixed(1)} L${(x - n * 0.3).toFixed(1)} ${(y - n * 0.3).toFixed(1)} Z" fill="${thHi}" opacity="${op}"/>`;
  const spk = spkS(CX + rEnamel * 0.66, CY - rEnamel * 0.6, 2.6, 0.95) + spkS(CX - rEnamel * 0.62, CY + rEnamel * 0.58, 1.7, 0.85) + spkS(CX + rEnamel * 0.5, CY + rEnamel * 0.52, 1.2, 0.7);

  const tex = opts.simple ? "" : `
    <filter id="${uid}_tex" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="3" seed="${(def.id.length * 3) % 12}" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .3 .3 .3 0 0"/>
    </filter>
    <filter id="${uid}_ruff" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="2" seed="${(def.id.length * 5) % 12}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="0.28" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-label="${def.name}">
  <defs>
    <radialGradient id="${uid}_cg" cx="32%" cy="24%" r="82%">
      <stop offset="0%" stop-color="${clothHi}"/>
      <stop offset="55%" stop-color="${cloth}"/>
      <stop offset="100%" stop-color="${clothLo}"/>
    </radialGradient>
    <pattern id="${uid}_wv" width="2.4" height="2.4" patternUnits="userSpaceOnUse">
      <path d="M0 0 V2.4" stroke="${darken(cloth, 0.34)}" stroke-width=".42" opacity=".5"/>
      <path d="M0 0 H2.4" stroke="${lighten(cloth, 0.4)}" stroke-width=".42" opacity=".35"/>
    </pattern>
    <linearGradient id="${uid}_sheen" x1=".12" y1="0" x2=".78" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity=".34"/>
      <stop offset="46%" stop-color="#fff" stop-opacity=".05"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="${uid}_clip"><path d="${outer}"/></clipPath>
    ${tex}
  </defs>

  <!-- 猫耳（二次元配件） -->
  ${ears}

  <!-- 布底 -->
  <path d="${outer}" fill="url(#${uid}_cg)" ${opts.simple ? "" : `filter="url(#${uid}_ruff)"`}/>
  <g clip-path="url(#${uid}_clip)">
    <rect x="0" y="0" width="100" height="100" fill="url(#${uid}_wv)" opacity=".62"/>
    ${opts.simple ? "" : `<rect x="0" y="0" width="100" height="100" filter="url(#${uid}_tex)" opacity=".34"/>`}
    <path d="M ${CX - R} ${CY - R * 0.18} Q ${CX} ${CY - R * 0.74} ${CX + R} ${CY - R * 0.26}" fill="none" stroke="#fff" stroke-width="${(R * 0.5).toFixed(1)}" opacity=".06"/>
    <path d="M ${CX - R} ${CY + R * 0.34} Q ${CX} ${CY + R * 0.9} ${CX + R} ${CY + R * 0.24}" fill="none" stroke="${edgeDeep}" stroke-width="${(R * 0.55).toFixed(1)}" opacity=".09"/>
  </g>

  <!-- 锁边（merrowed edge）：滚边 + 密针脚 -->
  <path d="${outer}" fill="none" stroke="${edgeDeep}" stroke-width="3.6"/>
  <path d="${outer}" fill="none" stroke="${edge}" stroke-width="3"/>
  <path d="${outer}" fill="none" stroke="${th}" stroke-width="2.6" stroke-dasharray="1.35 1.6" stroke-dashoffset="${phase}" opacity=".58"/>
  <path d="${outer}" fill="none" stroke="${edgeHi}" stroke-width=".8" opacity=".7"/>
  <path d="${outer}" fill="none" stroke="${clothHi}" stroke-width="${(R * .045).toFixed(1)}" stroke-dasharray="1.1 2.7" stroke-dashoffset="${phase}" opacity=".5"/>

  <!-- 内圈走线 -->
  <path d="${rimLine}" fill="none" stroke="${th}" stroke-width="1.8" stroke-dasharray="3.1 2.3" stroke-dashoffset="${phase}" opacity=".68"/>
  <path d="${inner}" fill="none" stroke="${thMid}" stroke-width=".9" opacity=".4"/>

  <!-- 绣制装饰 -->
  ${decoLayer(d.deco, R, th, thMid)}

  <!-- 动漫闪光 -->
  ${spk}
  ${balls}

  <!-- 贴纸式内底 -->
  <path d="${inner}" fill="${lighten(th, 0.86)}" opacity=".2"/>
  <path d="${rimLine}" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity=".62"/>

  <!-- 绣线图案 -->
  ${symG}

  <!-- 二次元表情（单层绘制） -->
  <g transform="translate(${CX} ${CY}) scale(${symScale.toFixed(3)}) translate(-12 -12)">${face}</g>

  <!-- 布面光 -->
  <path d="${outer}" fill="url(#${uid}_sheen)" opacity=".38"/>
</svg>`;
}
