/* sound.js — 재료가 떨어지는 소리, 스피커 웅얼거림, 경적, 확인하는 가락을 WebAudio로 합성한다. 음원 파일 없음.
 * 실시간 재생과 영상용 오프라인 렌더가 같은 fx()를 쓴다. */
export function build(ctx, out) {
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -16; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2; const mk = ctx.createGain(); mk.gain.value = 1.2; lim.connect(mk).connect(out);
  const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0); let a = 11; for (let i = 0; i < d.length; i++) { a = (a * 16807) % 2147483647; d[i] = (a / 2147483647) * 2 - 1; } return { ctx, lim, buf, k: 0 };
}
const SC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
export function fx(n, name, t, a = {}) {
  const { ctx, lim, buf } = n, r = () => ((n.k = (n.k * 7 + 3) % 97), n.k / 97);
  const tone = (f, at, d, v, type = "sine", to, rise = 0.005) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + d); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + at + rise); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); o.connect(g).connect(lim); o.start(t + at); o.stop(t + at + d + 0.03); };
  const hiss = (at, d, v, f, q = 1, to, rise = 0.004) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buf; s.loop = true; b.type = "bandpass"; b.frequency.setValueAtTime(f, t + at); if (to) b.frequency.exponentialRampToValueAtTime(to, t + at + d); b.Q.value = q; g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + at + rise); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); s.connect(b).connect(g).connect(lim); s.start(t + at, r() * 1.5); s.stop(t + at + d + 0.03); };
  const nt = (i, b = 392) => b * 2 ** (SC[Math.min(9, Math.max(0, i))] / 12);
  /* 재료가 닿는 순간. 단단하면 낮고 둔하게, 잎은 바스락, 치즈는 쫀득하게 */
  if (name === "land") { const k = a.k, up = nt(a.i || 0, 196); if (k === "patty" || k === "bun") { tone(150, 0, 0.16, 0.42, "sine", 70); hiss(0, 0.06, 0.12, 500, 1); } else if (k === "lettuce" || k === "bacon") { for (let i = 0; i < 4; i++) hiss(i * 0.026, 0.05, 0.16, 2600 + r() * 2400, 1.4); } else if (k === "cheese" || k === "egg") { tone(300, 0, 0.17, 0.26, "sine", 150); tone(210, 0.05, 0.16, 0.14, "sine", 330); } else { tone(260, 0, 0.1, 0.3, "sine", 130); hiss(0, 0.05, 0.13, 1500, 1.2, 700); } tone(up * 2, 0.02, 0.2, 0.09, "triangle"); }
  if (name === "take") tone(300, 0, 0.13, 0.2, "sine", 620); if (name === "tick") tone(660, 0, 0.05, 0.10, "triangle"); if (name === "no") { tone(196, 0, 0.12, 0.16, "triangle"); tone(175, 0.1, 0.16, 0.16, "triangle"); }
  if (name === "mum") { const f = 170 * (a.p || 1) * (0.88 + r() * 0.3); tone(f, 0, 0.09, 0.12, "sawtooth", f * (0.85 + r() * 0.35), 0.015); hiss(0, 0.09, 0.05, 1100 + r() * 700, 3, 900, 0.01); }
  if (name === "static") { hiss(0, 0.34, 0.16, 2400, 0.6, 3400, 0.02); for (let i = 0; i < 5; i++) hiss(r() * 0.3, 0.02, 0.2, 1200 + r() * 2500, 2); } if (name === "spk") { hiss(0, 0.07, 0.10, 1800, 1); tone(880, 0.05, 0.09, 0.08, "square"); }
  if (name === "car") { hiss(0, 0.9, 0.20, 240, 0.8, 110, 0.18); tone(74, 0, 0.85, 0.14, "sawtooth", 46, 0.1); } if (name === "go") { hiss(0, 0.8, 0.16, 120, 0.8, 300, 0.15); tone(48, 0, 0.75, 0.12, "sawtooth", 92, 0.1); }
  if (name === "horn") for (const [at, d] of [[0, 0.09], [0.14, 0.2]]) { tone(415, at, d, 0.10, "square"); tone(523, at, d, 0.08, "square"); }
  if (name === "ok") { tone(nt(a.i || 0, 440), 0, 0.32, 0.20, "triangle"); tone(nt(a.i || 0, 880), 0.01, 0.2, 0.05); } if (name === "bad") { tone(207, 0, 0.2, 0.22, "triangle", 165); tone(155, 0.08, 0.22, 0.12, "square", 131); }
  if (name === "win") { [0, 2, 3, 5, 7].forEach((h, i) => tone(nt(h, 523), i * 0.07, 0.6, 0.15, "triangle")); [0, 2, 3].forEach((h) => tone(nt(h, 262), 0.3, 0.9, 0.08)); } if (name === "soso") { tone(330, 0, 0.3, 0.16, "triangle"); tone(294, 0.18, 0.3, 0.16, "triangle"); tone(311, 0.36, 0.5, 0.16, "triangle", 262); }
  if (name === "star") tone(nt(2 + (a.i || 0) * 2, 523), 0, 0.5, 0.17, "triangle"); if (name === "wipe") hiss(0, 0.26, 0.13, 900 + r() * 500, 4, 1900, 0.06); if (name === "pop") { tone(520, 0, 0.08, 0.2, "sine", 980); tone(900, 0.07, 0.1, 0.1); }
  if (name === "end") [0, 2, 3, 5, 3, 5, 7, 8, 7].forEach((h, i) => { tone(nt(h, 392), i * 0.17, 0.9, 0.13, "triangle"); if (i % 2 === 0) tone(nt([0, 3, 4, 0, 5][i / 2] || 0, 98), i * 0.17, 0.5, 0.16); });
}
