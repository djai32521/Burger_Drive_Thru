/* orders.js — 주문 만들기, 말로 옮기기, 정답 구하기, 채점. 화면과 상관없는 순수 함수라 Node에서도 그대로 검사한다.
 * 규칙: 버거는 아래부터 위로 쌓은 재료 목록이다. 아래빵과 뚜껑빵은 넣지 않는다. */
export const ING = {
  patty: { ko: "패티", en: "patty", clue: { ko: "갈아서 둥글납작하게 구운 그거", en: "the round grilled one" } },
  cheese: { ko: "치즈", en: "cheese", clue: { ko: "네모나고 노란 그거", en: "the square yellow one" } },
  lettuce: { ko: "양상추", en: "lettuce", clue: { ko: "아삭한 초록 잎사귀", en: "the crunchy green leaf" } },
  tomato: { ko: "토마토", en: "tomato", clue: { ko: "빨갛고 동그란 그거", en: "the round red one" } },
  onion: { ko: "양파", en: "onion", clue: { ko: "썰면 눈물 나는 그거", en: "the one that makes you cry" } },
  pickle: { ko: "피클", en: "pickle", clue: { ko: "오이를 새콤하게 절인 그거", en: "the sour cucumber one" } },
  egg: { ko: "달걀", en: "egg", clue: { ko: "가운데에 노른자가 있는 그거", en: "the one with a yolk" } },
  bacon: { ko: "베이컨", en: "bacon", clue: { ko: "길고 구불구불하게 구운 그거", en: "the long wavy one" } },
  mush: { ko: "버섯", en: "mushroom", clue: { ko: "숲에서 갓을 쓰고 자라는 그거", en: "the forest one with a cap" } },
  shrimp: { ko: "새우", en: "shrimp", clue: { ko: "바다에서 온 분홍색 그거", en: "the pink one from the sea" } },
  pine: { ko: "파인애플", en: "pineapple", clue: { ko: "노랗고 달콤한 열대 과일", en: "the sweet tropical fruit" } },
  avo: { ko: "아보카도", en: "avocado", clue: { ko: "씨가 크고 속이 연두색인 그거", en: "the green one with a big pit" } },
};
export const KEYS = Object.keys(ING), MASK = "▒▒▒", MAX = 8;
/* 받침이 있으면 앞의 조사, 없으면 뒤의 조사 */
export const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? a : b); };
/* 로/으로: 받침이 없거나 ㄹ 받침이면 로 */
export const ro = (w) => { const f = (w.charCodeAt(w.length - 1) - 0xac00) % 28; return w + (f && f !== 8 ? "으로" : "로"); };
export const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (r, a) => a[Math.floor(r() * a.length)], shuf = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** 서로 다른 재료 n개. 대개 패티가 들어간다 */
const take = (r, tray, n, first) => { let a = shuf(r, tray).slice(0, n); if (tray.includes("patty") && !a.includes("patty") && r() < 0.85) a[Math.floor(r() * n)] = "patty"; if (first && a.includes("patty")) a = ["patty", ...a.filter((x) => x !== "patty")]; return a; };
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const holds = (p, [k, a, b]) => (k === "bottom" ? p[0] === a : k === "top" ? p[p.length - 1] === a : p.indexOf(b) === p.indexOf(a) + 1);
export const fits = (items, cons) => perms(items).filter((p) => cons.every((c) => holds(p, c)));

/** 주문 하나를 만든다. o: { n 층 수, op, ref … } */
export function gen(type, r, tray, o = {}) {
  const n = o.n || 3;
  if (o.items) return { type, items: o.items };
  if (type === "plain" || type === "rain" || type === "reverse") return { type, items: take(r, tray, n, type === "plain" && r() < 0.5) };
  if (type === "static") { const items = take(r, tray, n); let m; do m = Math.floor(r() * n); while (items[m] === "patty"); return { type, items, mask: m }; }
  if (type === "without") { const base = o.base; return { type, base, rm: shuf(r, base.filter((x) => x !== "patty")).slice(0, o.k || 1).sort((a, b) => base.indexOf(a) - base.indexOf(b)) }; }
  if (type === "same") return { type, ref: o.ref || "prev", add: o.add ? pick(r, tray.filter((x) => x !== "patty")) : null };
  if (type === "two") { const a = take(r, tray, n); let b; do b = take(r, tray, o.m || n); while (same(a, b)); return { type, a, b }; }
  if (type === "change") { const items = take(r, tray, n), op = o.op || pick(r, ["repl", "swap", "drop"]), [x, z] = shuf(r, items.filter((q) => op === "swap" || q !== "patty")); return { type, items, op, x, y: op === "repl" ? pick(r, tray.filter((q) => !items.includes(q))) : z }; }
  if (type === "count") { const pool = shuf(r, tray.filter((q) => !["patty", "cheese", "bacon"].includes(q))), many = shuf(r, tray.filter((q) => ["patty", "cheese", "bacon"].includes(q))); return { type, runs: shuf(r, [[many[0], 2], ...(n > 4 ? [[many[1], 2]] : []), ...pool.slice(0, n > 4 ? n - 4 : n - 2).map((q) => [q, 1])]) }; }
  if (type === "alt") { const [x, y, z] = shuf(r, tray); return { type, x, y, k: o.k || 2, top: o.top ? z : null }; }
  if (type === "back") { const items = take(r, tray, n), rest = shuf(r, tray.filter((q) => !items.includes(q))); return { type, items, shout: rest.slice(0, o.k || 1) }; }
  if (type === "relation") { const ans = take(r, tray, n); let all = [["bottom", ans[0]], ["top", ans[n - 1]], ...ans.slice(1).map((b, i) => ["above", ans[i], b])]; let cons = shuf(r, all); for (const c of [...cons]) { const q = cons.filter((e) => e !== c); if (fits(ans, q).length === 1) cons = q; } let items; do items = shuf(r, ans); while (same(items, ans)); return { type, items, cons }; }
  if (type === "allergy") { const items = take(r, tray, n); return { type, items, x: pick(r, items.filter((q) => q !== "patty")), early: r() < 0.5 }; }
  if (type === "bus") { const base = take(r, tray, 2, true), k = o.k || 3, tops = shuf(r, tray.filter((q) => !base.includes(q))).slice(0, k); tops[Math.floor(r() * k)] = null; return { type, base, tops }; }
  throw new Error("order type " + type);
}
/** 정답: 버거 목록. hist = 이 근무에서 앞서 온 차들이 주문한 버거 */
export function solve(s, hist = []) {
  switch (s.type) {
    case "reverse": return [[...s.items].reverse()];
    case "without": return [s.base.filter((x) => !s.rm.includes(x))];
    case "same": { const h = s.ref === "first" ? hist[0] : hist[hist.length - 1]; return [[...h, ...(s.add ? [s.add] : [])]]; }
    case "two": return [s.a, s.b];
    case "change": return [s.op === "drop" ? s.items.filter((q) => q !== s.x) : s.items.map((q) => (q === s.x ? s.y : q === s.y ? s.x : q))];
    case "count": return [s.runs.flatMap(([x, n]) => Array(n).fill(x))];
    case "alt": return [[...Array(s.k)].flatMap(() => [s.x, s.y]).concat(s.top ? [s.top] : [])];
    case "back": return [[...s.items, ...s.shout]];
    case "relation": return [fits(s.items, s.cons)[0]];
    case "allergy": return [s.items.filter((q) => q !== s.x)];
    case "bus": return s.tops.map((x) => [...s.base, ...(x ? [x] : [])]);
    default: return [s.items];
  }
}
/** 주문을 말로. 줄마다 { who: 0 운전석 | 1 옆·뒷자리 | "1번" …, text }. shout: 쌓는 도중에 나오는 말 */
export function say(s, lang, hist = []) {
  const o = words(s, lang, hist), up = (x) => { x.text = x.text.replace(/^[a-z]/, (c) => c.toUpperCase()); }; for (const k of ["lines", "shout", "again"]) (o[k] || []).forEach(up); return o;
}
function words(s, lang, hist) {
  const ko = lang === "ko", N = (k) => ING[k][lang], J = (a) => a.map(N).join(", "), U = (x) => (x === "bacon" ? "줄" : "장"), one = (text, who = 0) => ({ who, text });
  switch (s.type) {
    case "static": { const w = s.items.map((k, i) => (i === s.mask ? MASK : N(k))).join(", "), c = ING[s.items[s.mask]].clue[lang]; return { lines: [one(ko ? `${w} 주세요.` : `${w}, please.`), one(ko ? `안 들려요? ${c}요!` : `Can't hear me? You know, ${c}!`)] }; }
    case "without": { const rm = s.rm.map(N); return { note: ko ? `기본 버거: ${J(s.base)}` : `House burger: ${J(s.base)}`, lines: [one(ko ? `기본 버거 주세요. ${josa(rm.join("하고 "), "은", "는")} 빼고요!` : `One house burger. Hold the ${rm.join(" and the ")}!`)] }; }
    case "same": return { lines: [one(ko ? (s.ref === "first" ? "맨 처음 온 차랑 똑같은 걸로 주세요." : "바로 앞차랑 똑같은 걸로 주세요.") + (s.add ? ` 맨 위에 ${N(s.add)} 하나만 더요!` : "") : (s.ref === "first" ? "Same as the very first car, please." : "Same as the car right before me, please.") + (s.add ? ` Plus one ${N(s.add)} on the very top!` : ""))], again: [one(ko ? `그 차가 뭘 시켰냐면요… ${J(solve({ ...s, add: null }, hist)[0])}!` + (s.add ? ` 거기 맨 위에 ${N(s.add)} 하나 더요.` : "") : `That car had ${J(solve({ ...s, add: null }, hist)[0])}.` + (s.add ? ` Plus one ${N(s.add)} on the very top.` : ""))] };
    case "two": return { lines: [one(ko ? `두 개요! 첫 번째는 ${J(s.a)}.` : `Two burgers! First: ${J(s.a)}.`), one(ko ? `두 번째는 ${J(s.b)}.` : `Second: ${J(s.b)}.`)] };
    case "change": return { lines: [one(ko ? `${J(s.items)}…` : `${J(s.items)}…`), one(ko ? (s.op === "repl" ? `아니다, ${N(s.x)} 말고 ${ro(N(s.y))} 할게요!` : s.op === "drop" ? `아, ${josa(N(s.x), "은", "는")} 취소할게요!` : `아, ${josa(N(s.x), "과", "와")} ${josa(N(s.y), "은", "는")} 서로 자리를 바꿔 주세요!`) : s.op === "repl" ? `Wait, make that ${N(s.y)} instead of ${N(s.x)}!` : s.op === "drop" ? `Oh, cancel the ${N(s.x)}!` : `Oh, swap the places of the ${N(s.x)} and the ${N(s.y)}!`)] };
    case "count": return { lines: [one(s.runs.map(([x, n]) => (n > 1 ? (ko ? `${N(x)} 두 ${U(x)}` : `two layers of ${N(x)}`) : N(x))).join(", ") + (ko ? " 주세요." : ", please."))] };
    case "alt": return { lines: [one(ko ? `${josa(N(s.x), "과", "와")} ${josa(N(s.y), "을", "를")} 번갈아 ${s.k === 2 ? "두" : "세"} 번씩! ${N(s.x)}부터요.` : `Alternate ${N(s.x)} and ${N(s.y)}, ${s.k === 2 ? "twice" : "three times"} each, starting with ${N(s.x)}.`), ...(s.top ? [one(ko ? `그리고 맨 위에 ${josa(N(s.top), "이요", "요")}!` : `And ${N(s.top)} on the very top!`)] : [])] };
    case "back": return { lines: [one(ko ? `${J(s.items)} 주세요.` : `${J(s.items)}, please.`)], shout: s.shout.map((x, i) => one(ko ? (i ? `${ING[s.shout[i - 1]].ko} 위에 ${ING[x].ko}도 올려 주세요!` : `잠깐! 맨 위에 ${ING[x].ko} 하나 더요!`) : i ? `And ${N(x)} on top of the ${N(s.shout[i - 1])}!` : `Wait! One ${N(x)} on the very top!`, 1)) };
    case "relation": { const c = ([k, a, b]) => (ko ? (k === "bottom" ? `맨 아래는 ${N(a)}` : k === "top" ? `맨 위는 ${N(a)}` : `${N(a)} 바로 위에 ${N(b)}`) : k === "bottom" ? `${N(a)} at the bottom` : k === "top" ? `${N(a)} at the top` : `${N(b)} right on top of the ${N(a)}`); return { lines: [one(ko ? `재료는 ${J(s.items)}. 순서는 따로 말할게요.` : `I want ${J(s.items)}. Now the order:`), one(s.cons.map(c).join(", ") + (ko ? "!" : "!"))] }; }
    case "allergy": { const a = one(ko ? `${J(s.items)} 주세요.` : `${J(s.items)}, please.`), b = one(ko ? `저 ${N(s.x)} 알레르기 있어요! ${josa(N(s.x), "은", "는")} 빼 주세요.` : `I'm allergic to ${N(s.x)}! Leave out the ${N(s.x)}, please.`, 1); return { lines: s.early ? [b, a] : [a, b] }; }
    case "reverse": return { lines: [one(ko ? `저는 맨 위부터 말해요. 위에서부터 ${J(s.items)}!` : `I order from the top down. Top first: ${J(s.items)}!`)] };
    case "bus": return { lines: [one(ko ? `우리 모두 ${J(s.base)}! 거기에…` : `We all want ${J(s.base)}! And then…`), ...s.tops.map((x, i) => one(x ? (ko ? `맨 위에 ${josa(N(x), "이요", "요")}!` : `${N(x)} on the very top!`) : ko ? "저는 그대로요!" : "just that for me!", i + 1))] };
    default: return { lines: [one(ko ? `${J(s.items)} 주세요.` : `${J(s.items)}, please.`)] };
  }
}
/** 한 층씩 견주기: 가장 길게 순서가 맞는 짝을 찾고, 나머지를 빠짐·순서·안 시킨 것으로 나눈다. rows는 아래부터 */
export function grade(want, got, ban) {
  const a = want.length, b = got.length, L = [...Array(a + 1)].map(() => Array(b + 1).fill(0));
  for (let i = a - 1; i >= 0; i--) for (let j = b - 1; j >= 0; j--) L[i][j] = want[i] === got[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const rows = []; let i = 0, j = 0; while (i < a || j < b) { if (i < a && j < b && want[i] === got[j]) { rows.push({ k: want[i], v: "ok" }); i++; j++; } else if (j < b && (i >= a || L[i][j + 1] >= L[i + 1][j])) rows.push({ k: got[j++], v: "extra" }); else rows.push({ k: want[i++], v: "miss" }); }
  /* 빠진 재료가 다른 자리에 있으면 '순서'다: 짝을 지어 한 줄로 합친다 */
  for (const m of rows.filter((q) => q.v === "miss")) { const e = rows.find((q) => q.v === "extra" && q.k === m.k); if (e) { e.v = "order"; m.v = "gone"; } }
  for (const q of rows) if (q.v === "extra" && q.k === ban) q.v = "ban";
  const out = rows.filter((q) => q.v !== "gone"), ok = out.filter((q) => q.v === "ok").length;
  return { rows: out, ok, n: Math.max(a, b), perfect: ok === a && ok === b, ban: out.some((q) => q.v === "ban") };
}

/* 열네 단계. cars: [주문 종류, 옵션] */
const B = ["patty", "cheese", "lettuce", "tomato"], T6 = [...B, "onion", "pickle"], T8 = [...T6, "egg", "bacon"], T10 = [...T8, "mush", "shrimp"], BASE = ["patty", "cheese", "pickle", "tomato", "lettuce"];
export const STAGES = [
  { id: "first", tray: B, sky: "morning", cars: [["plain", { items: ["patty", "cheese"] }], ["plain", { n: 3 }], ["plain", { n: 3 }]] },
  { id: "tall", tray: T6, sky: "morning", cars: [["plain", { n: 4 }], ["plain", { n: 4 }], ["plain", { n: 5 }]] },
  { id: "static", tray: T8, sky: "day", cars: [["static", { n: 3 }], ["static", { n: 4 }], ["static", { n: 4 }]] },
  { id: "without", tray: T6, sky: "day", cars: [["without", { base: BASE }], ["without", { base: BASE, k: 2 }], ["without", { base: BASE, k: 2 }]] },
  { id: "same", tray: T6, sky: "day", cars: [["plain", { n: 3 }], ["plain", { n: 3 }], ["same", { ref: "first" }], ["plain", { n: 3 }], ["same", { ref: "prev", add: 1 }]] },
  { id: "two", tray: T8, sky: "day", cars: [["two", { n: 2, m: 2 }], ["two", { n: 2, m: 3 }], ["two", { n: 3, m: 3 }]] },
  { id: "change", tray: T8, sky: "sunset", cars: [["change", { n: 3, op: "repl" }], ["change", { n: 4, op: "swap" }], ["change", { n: 5, op: "drop" }]] },
  { id: "count", tray: T8, sky: "sunset", cars: [["count", { n: 4 }], ["alt", { k: 2 }], ["alt", { k: 3, top: 1 }]] },
  { id: "back", tray: T10, sky: "sunset", cars: [["back", { n: 3 }], ["back", { n: 3 }], ["back", { n: 3, k: 2 }]] },
  { id: "relation", tray: T10, sky: "sunset", cars: [["relation", { n: 3 }], ["relation", { n: 4 }], ["relation", { n: 4 }]] },
  { id: "allergy", tray: T10, sky: "night", cars: [["allergy", { n: 4 }], ["allergy", { n: 4 }], ["allergy", { n: 5 }]] },
  { id: "reverse", tray: KEYS, sky: "night", cars: [["reverse", { n: 3 }], ["reverse", { n: 4 }], ["reverse", { n: 5 }]] },
  { id: "rain", tray: KEYS, sky: "rain", cars: [["rain", { n: 4 }], ["rain", { n: 4 }], ["rain", { n: 5 }]] },
  { id: "bus", tray: KEYS, sky: "dawn", cars: [["bus", { k: 3 }], ["bus", { k: 4 }]] },
];
/** 한 단계의 주문을 한꺼번에 만든다. 같은 버거가 연달아 나오지 않게 다시 뽑는다('앞차랑 같은 걸로'는 빼고) */
export function makeRun(i, r) { const st = STAGES[i], hist = [], out = []; for (const [t, o] of st.cars) { let spec, a, g = 0; do { spec = gen(t, r, st.tray, o); a = solve(spec, hist)[0]; } while (t !== "same" && g++ < 30 && hist.some((h) => same(h, a))); hist.push(a); out.push(spec); } return out; }
/** 끝없는 영업: 갈수록 새 종류가 섞이고 층이 늘어난다 */
export function endless(i, r) {
  const lv = Math.min(1 + Math.floor(i / 3), 9), pool = ["plain", "plain", "static", "without", "change", "count", "back", "allergy", "relation", "reverse", "two", "alt"].slice(0, 2 + lv), type = i < 2 ? "plain" : pool[Math.floor(r() * pool.length)], n = Math.min(3 + Math.floor(i / 5), type === "relation" ? 4 : 5), tray = i < 3 ? T6 : i < 8 ? T8 : KEYS;
  return { tray, spec: gen(type, r, tray, { n: type === "two" ? Math.min(3, n) : type === "allergy" || type === "change" ? n + (n < 5) : n, base: BASE, k: type === "without" ? 2 : type === "alt" ? 2 : 1 }) };
}
export const daily = (seed) => { const r = rng(seed * 7919), t = shuf(r, ["static", "change", "back", "relation", "allergy", "reverse", "count", "without"]).slice(0, 4); return ["plain", ...t].map((k) => ({ tray: KEYS, spec: gen(k, r, KEYS, { n: k === "plain" ? 4 : k === "allergy" ? 5 : 4, base: BASE, k: k === "without" ? 2 : 1 }) })); };
