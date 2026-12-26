/* scene.js — 하늘, 언덕, 길, 가게 창틀과 카운터. 배경은 한 번 그려 두고 다시 쓴다 */
import { car } from "./folk.js";
export const SKY = {
  morning: { sky: ["#8fd3f0", "#e9f7f2"], hill: ["#8fcf7f", "#5fb36a"], sun: ["#fff6c9", .78, .2], road: "#8d95a3", tree: "#3f9560", wall: "#0f5a49", top: "#d9a066", side: "#b97d45" },
  day: { sky: ["#4fb4ea", "#cdeefa"], hill: ["#7cc56b", "#4aa35c"], sun: ["#fffbe0", .62, .12], road: "#8790a0", tree: "#2f8553", wall: "#0f5a49", top: "#d9a066", side: "#b97d45" },
  sunset: { sky: ["#f2694f", "#ffd08a"], hill: ["#b1637c", "#7c4a72"], sun: ["#fff0b0", .7, .42], road: "#7a6580", tree: "#5d3a63", wall: "#0c4d44", top: "#d6965e", side: "#ac6e3d" },
  night: { sky: ["#1c2356", "#4b4a8f"], hill: ["#2d3a6e", "#202b57"], sun: ["#f5f1d8", .76, .2], road: "#454a72", tree: "#19224a", wall: "#0b4038", top: "#c98b55", side: "#9c6337", dark: 1 },
  rain: { sky: ["#26324f", "#56688a"], hill: ["#34465f", "#26364f"], sun: null, road: "#434d66", tree: "#1f2d45", wall: "#0b4038", top: "#c98b55", side: "#9c6337", dark: 1, wet: 1 },
  dawn: { sky: ["#6f7fd0", "#ffc9a8"], hill: ["#7f8fb8", "#5a7a94"], sun: ["#fff3cf", .74, .4], road: "#7f84a0", tree: "#466582", wall: "#0f5a49", top: "#d9a066", side: "#b97d45" },
};
const el = (c, x, y, a, b, f) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, Math.PI * 2); c.fillStyle = f; c.fill(); };
export function back(c, w, h, V, k) {
  const s = SKY[k], g = c.createLinearGradient(0, 0, 0, V.cy2); g.addColorStop(0, s.sky[0]); g.addColorStop(1, s.sky[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const H = V.cy2, u = Math.min(w, H * 1.6) / 1000;
  if (s.sun) { const [f, x, y] = s.sun; c.globalAlpha = .25; el(c, w * x, H * y + 30, 92 * u + 30, 92 * u + 30, f); c.globalAlpha = 1; el(c, w * x, H * y + 30, 58 * u + 16, 58 * u + 16, f); }
  if (k === "night") for (let i = 0; i < 60; i++) { const x = (i * 197.3) % w, y = (i * 83.7) % (H * .5); el(c, x, y, 1 + (i % 3) * .5, 1 + (i % 3) * .5, "#fff8dc"); }
  if (!s.dark) for (const [x, y, q] of [[.12, .2, 1], [.44, .13, .7], [.9, .3, .85]]) { c.globalAlpha = k === "sunset" ? .5 : .85; for (const [a, b, r] of [[-46, 6, 26], [-14, -8, 36], [26, 0, 30], [56, 8, 20]]) el(c, w * x + a * q * (u + .4), H * y + 34 + b * q, r * q * (u + .4), r * q * (u + .4) * .8, "#fff"); c.globalAlpha = 1; }
  c.fillStyle = s.hill[0]; c.beginPath(); c.moveTo(0, H); for (let i = 0; i <= 40; i++) c.lineTo((w * i) / 40, H * .56 - Math.sin(i * .21 + .6) * H * .1 - Math.sin(i * .5) * H * .025); c.lineTo(w, H); c.fill();
  c.fillStyle = s.hill[1]; c.beginPath(); c.moveTo(0, H); for (let i = 0; i <= 40; i++) c.lineTo((w * i) / 40, H * .66 - Math.sin(i * .17 + 2.4) * H * .055); c.lineTo(w, H); c.fill();
  for (let i = 0; i < 9; i++) { const x = ((i * .137 + .03) % 1) * w, y = H * (.63 + ((i * 7) % 5) * .012), r = (24 + (i % 3) * 8) * (u + .3); c.fillStyle = s.tree; c.fillRect(x - 3, y - 4, 6, r); el(c, x, y - r * .7, r * .72, r, s.tree); }
  c.fillStyle = s.road; c.fillRect(0, H * .72, w, h); c.fillStyle = "#ffffff70"; for (let x = -20; x < w; x += 90) c.fillRect(x, H * .775, 46, 4);
}
/** 먼 길에서 기다리는 차들 */
export function queue(c, w, V, n, t) { for (let i = 0; i < 5; i++) { const on = Math.min(1, Math.max(0, n - i)); if (!on) continue; c.save(); c.translate(w * .93 - i * 96 * V.q - (1 - on) * (w + 100), V.cy2 * .755 + Math.sin(t * 9 + i) * .4); c.scale(.17 * V.q, .17 * V.q); car(c, ["mini", "van", "sedan", "pickup", "camper"][i], ["#e5574c", "#ffc233", "#5b8def", "#49b6a6", "#f08bb0"][i], [null, null], t); c.restore(); } }
export function front(c, w, h, V, k) {
  const s = SKY[k], y = V.cy2, p = V.post;
  c.fillStyle = s.wall; c.fillRect(0, 0, p, h); c.fillRect(w - p, 0, p, h); c.fillStyle = "#00000022"; c.fillRect(p, 0, 5, y); c.fillRect(w - p - 5, 0, 5, y);
  c.fillStyle = s.top; c.fillRect(0, y, w, V.ch); c.fillStyle = "#ffffff30"; c.fillRect(0, y, w, 4); c.fillStyle = s.side; c.fillRect(0, y + V.ch, w, h);
  const n = Math.max(8, Math.round(w / 74)), q = w / n, a = V.aw; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? "#fff" : "#e5392d"; c.beginPath(); c.moveTo(i * q, 0); c.lineTo((i + 1) * q, 0); c.lineTo((i + 1) * q, a); c.arc(i * q + q / 2, a, q / 2, 0, Math.PI); c.fill(); } c.fillStyle = "#00000014"; c.fillRect(0, 0, w, a * .35);
}
export function rain(c, w, V, t) { c.strokeStyle = "#cfe0f266"; c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i < 90; i++) { const x = (i * 131.7 + t * -60) % (w + 40), y = ((i * 71.3 + t * 520 * (1 + (i % 5) * .08)) % (V.cy2 + 40)) - 30; const X = x < 0 ? x + w + 40 : x; c.moveTo(X, y); c.lineTo(X - 3, y + 17); } c.stroke(); }
