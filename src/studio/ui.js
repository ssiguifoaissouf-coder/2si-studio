/* Interface d'origine 2SI Studio (Bloc 1), reprise à l'identique.
   La logique audio vit dans controller.ts et src/audio/. */
import * as P from "react";
import * as c from "react/jsx-runtime";
import * as Gm from "react-dom";
import { openBpm, openLatency, openSheet } from "./overlayStore";
const Ru = P,
  I0 = (u) => {
    let s;
    const f = new Set(),
      o = (m, v) => {
        const b = typeof m == "function" ? m(s) : m;
        if (!Object.is(b, s)) {
          const _ = s;
          ((s = (v ?? (typeof b != "object" || b === null)) ? b : Object.assign({}, s, b)), f.forEach((k) => k(s, _)));
        }
      },
      p = () => s,
      g = { setState: o, getState: p, getInitialState: () => h, subscribe: (m) => (f.add(m), () => f.delete(m)) },
      h = (s = u(o, p, g));
    return g;
  },
  Xm = (u) => (u ? I0(u) : I0),
  Lm = (u) => u;
function Vm(u, s = Lm) {
  const f = Ru.useSyncExternalStore(
    u.subscribe,
    Ru.useCallback(() => s(u.getState()), [u, s]),
    () => s(u.getInitialState()),
  );
  return (Ru.useDebugValue(f), f);
}
const P0 = (u) => {
    const s = Xm(u),
      f = (o) => Vm(s, o);
    return (Object.assign(f, s), f);
  },
  Qm = (u) => (u ? P0(u) : P0),
  N1 = 105,
  ga = 4,
  Zm = 4,
  Ne = 428,
  Pt = 1600,
  rn = 892,
  dt = 29,
  yl = (60 / N1) * ga,
  Km = dt / yl,
  Jm = 2,
  wo = [
    { name: "Intro", x1: 424, x2: 598, color: "#6b6b70" },
    { name: "Couplet", x1: 601, x2: 889, color: "#1a4cae" },
    { name: "Refrain", x1: 892, x2: 1119, color: "#b3222c" },
    { name: "Pont", x1: 1123, x2: 1362, color: "#0b6e7a" },
    { name: "Refrain", x1: 1365, x2: 1600, color: "#b3222c" },
  ],
  an = (u, s, f, o, p, g, h, m, v) => ({ id: u, name: s, kind: f, icon: o, region: p, clip: g, wave: h, x1: m, x2: v }),
  $m = [
    an("lead", "VOX Lead", "mic", "#2e9bff", "#0d52c4", "VOX Lead_01", "#6db8ff", 487, 1424),
    an("comp", "VOX Comp", "mic", "#a855f7", "#432478", "VOX Comp_01", "#a57cf0", 487, 1394),
    an("double", "VOX Double", "mic", "#ff9419", "#8f4a06", "VOX Double_01", "#ff9f2e", 487, 1394),
    an("back", "Back Refrain", "note", "#b05cf7", "#35278a", "Back Refrain_01", "#9d8cf5", 711, 1391),
    an("adlib", "Ad-libs", "note", "#22d36b", "#036b43", "Ad-libs_01", "#2ee89a", 595, 1307),
    an("instr", "Instrumental", "wave", "#22d36b", "#08744f", "Instrumental", "#5ef0b4", 478, 1604),
  ];
let Wm = 1;
const E1 = (u) => ({ id: Wm++, name: u, bypass: !1 }),
  Fm = 6,
  Yu = ["master", "stereo"],
  Xt = (u, s, f, o, p, g = !1) => ({
    id: u,
    name: s,
    color: f,
    db: o,
    pan: 0,
    mute: !1,
    solo: !1,
    arm: g,
    input: !1,
    inserts: Array.from({ length: Fm }, (h, m) => (p[m] ? E1(p[m]) : null)),
    send: u === "lead" ? "bus1" : u === "back" ? "bus2" : "none",
    output: "stereo",
    auto: "Read",
  }),
  Im = [
    Xt(
      "lead",
      "Voix principale",
      "#1158d6",
      -1.2,
      ["Correction tonale", "Égaliseur de canal", "Compresseur", "Delay écho", "Dé-esseur"],
      !0,
    ),
    Xt("comp", "Voix comp", "#4c1d95", -2, ["Égaliseur de canal", "Dé-esseur", "Compresseur"], !0),
    Xt("double", "Doubles voix", "#c2660a", -3.1, ["Dé-esseur", "Égaliseur de canal", "Élargisseur stéréo"], !0),
    Xt("back", "Back Voc", "#0e6b7d", -4, ["Dé-esseur", "Saturation", "Delay écho"], !0),
    Xt("instr", "Instrumental", "#0a6b22", -1, ["Égaliseur de canal", "Dé-esseur", "Réverbération"]),
    Xt("fx", "Effets", "#4a1a94", -8, ["Finalisation", "Maximiseur"]),
    Xt("delay", "Delay", "#0d6f80", -7.2, ["Delay écho"]),
    Xt("reverb", "Réverb", "#12a3ad", -8, ["Chorus"]),
    Xt("master", "Master", "#3a3a3e", -0.3, ["Delay stéréo"]),
    Xt("adlib", "Ad-libs", "#036b43", -3.5, ["Compresseur"], !0),
    Xt("stereo", "Stereo Out", "#5b5d66", 0, []),
  ],
  Uu = {
    device: "Interface audio — Entrée 1",
    microphone: "Micro à condensateur",
    gain: 46,
    phantom: !0,
    lowCut: !0,
    antiNoise: !1,
    polarityLink: !0,
    phaseInvert: !1,
  },
  Pm = { enabled: !0, reverb: 12, delay: 8, source: "Son direct" },
  ri = [
    {
      id: "fet",
      name: "Compresseur FET",
      sub: "Amplificateur à transistor",
      swLabel: ["Normal", "Tous ratios"],
      face: "repeating-linear-gradient(0deg,#ffffff07 0 1px,transparent 1px 3px),linear-gradient(#2e2d2b,#141413)",
      ink: "#e7e5e4",
      knob: "silver",
      h: 60,
      ranges: { thr: [-48, 0], ratio: [4, 20], att: [0.02, 0.8], rel: [50, 1100], gain: [-12, 24] },
      init: { thr: -18, ratio: 4, att: 0.2, rel: 250, gain: 6, on: !0, sw: !1 },
    },
    {
      id: "opto",
      name: "Compresseur Optique",
      sub: "Cellule photo-électrique",
      swLabel: ["Compr.", "Limiteur"],
      face: "linear-gradient(#1d5590,#0e3560)",
      ink: "#e0f2fe",
      knob: "black",
      h: 88,
      ranges: { thr: [-40, 0], ratio: [2, 10], att: [5, 60], rel: [100, 3e3], gain: [0, 30] },
      init: { thr: -22, ratio: 3, att: 10, rel: 600, gain: 8, on: !0, sw: !1 },
    },
    {
      id: "bus",
      name: "Compresseur Bus / lampe",
      sub: "Étage à lampes stéréo",
      swLabel: ["Libre", "Liaison"],
      face: "linear-gradient(#34343a,#1b1b1f)",
      ink: "#f4f4f5",
      knob: "silver",
      h: 58,
      ranges: { thr: [-30, 10], ratio: [1.5, 10], att: [0.1, 30], rel: [100, 1200], gain: [-6, 18] },
      init: { thr: -12, ratio: 2, att: 10, rel: 300, gain: 3, on: !0, sw: !0 },
    },
  ],
  eg = [
    ["thr", "Seuil", (u) => `${u.toFixed(0)} dB`],
    ["ratio", "Ratio", (u) => `${u.toFixed(1)}:1`],
    ["att", "Attaque", (u) => `${u < 1 ? u.toFixed(2) : u.toFixed(1)} ms`],
    ["rel", "Relâch.", (u) => (u >= 1e3 ? `${(u / 1e3).toFixed(1)} s` : `${u.toFixed(0)} ms`)],
    ["gain", "Make-up", (u) => `${u > 0 ? "+" : ""}${u.toFixed(1)} dB`],
  ],
  So = () => ri.map((u) => ({ ...u.init }));
function tg(u) {
  return u >= -20 ? 0.72 + u * 0.022 : 0.28 * Math.max(0, (u + 60) / 40);
}
const A1 = (u) => u.some((s) => s.solo && !Yu.includes(s.id));
function Do(u, s) {
  const f = u.find((o) => o.id === s);
  return !f || f.mute ? !1 : Yu.includes(s) ? u.some((o) => !Yu.includes(o.id) && Do(u, o.id)) : !A1(u) || f.solo;
}
function lg(u, s, f, o, p = 0) {
  if (!Do(u, s)) return 0;
  const g = u.find((k) => k.id === s),
    h = tg(g.db);
  if (h <= 0) return 0;
  const m = s.charCodeAt(0) + s.length * 7 + p,
    v = f ? 0.13 * Math.sin(o * 0.7 + m) + 0.08 * Math.sin(o * 1.9 + m * 3) : 0,
    b = h + (v + Math.sin(m) * 0.04) * Math.min(1, h / 0.28),
    _ = 1 - Math.max(0, p === 0 ? g.pan : -g.pan) / 100;
  return Math.max(0, Math.min(1, b * _));
}
const e1 = (u) => Math.min(Pt, Math.max(Ne, u));
function pa(u) {
  const s = wo.find((f) => u >= f.x1 - 2 && u < f.x2 + 2) ?? wo[0];
  return { start: Math.max(Ne, s.x1), end: s.x2 };
}
function t1(u, s) {
  const { recording: f, recordStart: o, tracks: p, channels: g } = u;
  return (
    u.recordEnd != null && (s = Math.min(s, u.recordEnd)),
    !f || o === null || s - o < 2
      ? []
      : p.filter((h) => g.find((m) => m.id === h.id)?.arm).map((h) => ({ track: h.id, x1: o, x2: s }))
  );
}
const Gu = -90,
  l1 = (...u) => 10 * Math.log10(u.reduce((s, f) => s + 10 ** (f / 10), 1e-12));
function ag(u, s) {
  const f = u.device === "Micro intégré",
    o = !f && u.microphone === "Micro à condensateur",
    p = f ? -8 : u.microphone === "Micro dynamique" ? -10 : u.microphone === "Micro à ruban" ? -15 : 0,
    g = !o || u.phantom,
    h = Math.sin(s * 1.4) + 0.5 * Math.sin(s * 0.53) > -0.75,
    m = h ? -64 + 5 * Math.sin(s * 7.3) + 3 * Math.sin(s * 2.9) + p : -100,
    v = -65 + 2 * Math.sin(s * 3.1) - (u.lowCut ? 22 : 0) + p,
    b = -90 - (u.antiNoise ? 16 : 0) - (!h && u.antiNoise ? 8 : 0),
    _ = -112 - (u.antiNoise ? 10 : 0),
    k = g ? l1(m, v, b) : -130;
  let D = l1(k + u.gain, _ + u.gain);
  return (u.phaseInvert && g && (D -= 4), Math.max(Gu, Math.min(0, D)));
}
const _o = (u) => Math.max(0, Math.min(1, (u + 60) / 60));
function ng(u, s, f, o) {
  let p = s;
  return {
    gr: u.map((g, h) => {
      const m = h === 1 && g.sw ? g.ratio * 4 : g.ratio,
        v = g.on ? Math.max(0, p - g.thr) * (1 - 1 / m) : 0,
        b = f[h] ?? 0,
        _ = v > b ? g.att * 4 : g.rel,
        k = g.on ? b + (v - b) * (1 - Math.exp(-o / _)) : 0;
      return (g.on && (p = p - k + g.gain), k);
    }),
    out: Math.min(0, p),
  };
}
function ig(u, s, f, o) {
  return s.reduce((p, g) => {
    const h = (m) => m.track === g.track && m.x1 < g.x2 && m.x2 > g.x1;
    if (f === "Fusionner") {
      const m = p.filter(h);
      return [
        ...p.filter((v) => !h(v)),
        { track: g.track, x1: Math.min(g.x1, ...m.map((v) => v.x1)), x2: Math.max(g.x2, ...m.map((v) => v.x2)) },
      ];
    }
    return f === "Superposer" && o
      ? [...p, g]
      : [
          ...p.flatMap((m) =>
            h(m)
              ? [
                  { ...m, x2: g.x1 },
                  { ...m, x1: g.x2 },
                ].filter((v) => v.x2 - v.x1 >= 2)
              : [m],
          ),
          g,
        ];
  }, u);
}
function ug(u) {
  const s = /^\s*(\d+)(?:[.\s](\d+))?(?:[.\s](\d+))?\s*$/.exec(u);
  if (!s) return null;
  const [f, o, p] = [s[1], s[2] ?? "1", s[3] ?? "1"].map(Number);
  if (f < 1 || o < 1 || o > 4 || p < 1 || p > 4) return null;
  const g = Ne + (f - 1 + (o - 1) / 4 + (p - 1) / 16) * dt;
  return g <= Pt ? g : null;
}
function Hu(u) {
  const s = Math.round(((u - Ne) / dt) * 16);
  return `${Math.floor(s / 16) + 1}.${Math.floor((s % 16) / 4) + 1}.${(s % 4) + 1}`;
}
function cg(u, s) {
  const f = dt / (s === "1 4" ? 4 : s === "1 2" ? 2 : 1);
  return Ne + Math.round((u - Ne) / f) * f;
}
const T1 = { source: "Originale", quant: "Désactivé", swing: 0, transpose: 0, velocity: 0 },
  O1 = ["Originale", "Alternative A", "Alternative B"],
  rg = ["Désactivé", "1/4", "1/8", "1/16"],
  fi = ["Read", "Touch", "Latch", "Write", "Off"],
  k1 = [
    ["none", "Aucun"],
    ["bus1", "Bus 1"],
    ["bus2", "Bus 2"],
  ],
  C1 = [
    ["stereo", "Stereo Out"],
    ["bus1", "Bus 1"],
  ],
  a1 = { bus1: "delay", bus2: "reverb" },
  D1 = (u, s) => `${u}:${s}`,
  di = (u, s, f) => u[D1(s, f)] ?? T1;
function _1({ selectedRegion: u, selectedTrack: s, tracks: f }) {
  if (u) return u;
  const o = f.find((p) => p.id === s);
  return o?.clip ? { track: o.id, name: o.clip } : null;
}
function n1(u, { quant: s, swing: f }) {
  if (s === "Désactivé") return u;
  const o = dt / Number(s.split("/")[1]);
  return Ne + Math.round((u - Ne) / o) * o + (f / 100) * (o / 2);
}
const R1 = (u) => Math.max(0.15, 1 + u / 140);
function jo(u) {
  return [
    u.source !== "Originale" && u.source.replace("Alternative", "Alt."),
    u.quant !== "Désactivé" && `Q ${u.quant}${u.swing ? ` · sw ${u.swing}%` : ""}`,
    u.transpose !== 0 && `${u.transpose > 0 ? "+" : ""}${u.transpose} st`,
    u.velocity !== 0 && `Vél ${u.velocity > 0 ? "+" : ""}${u.velocity}`,
  ].filter(Boolean);
}
const og = (u) => Math.max(0, u?.inserts.findIndex((s) => !s) ?? 0);
function Mo(u, s) {
  const f = u.find((p) => p.id === "master").db + (s.on ? s.gain : 0),
    o = s.on ? Math.min(f, s.ceiling) : f;
  return { pre: f, out: o, reduction: f - o };
}
function sg(u, s, f = 0) {
  const { channels: o, tracks: p, regions: g, limiter: h, playing: m, tick: v } = u,
    b = o.find((Q) => Q.id === s);
  if (!b) return 0;
  const _ = (Q) => Do(o, Q.id),
    k = Object.keys(a1).find((Q) => a1[Q] === s);
  if (
    (k && !o.some((Q) => Q.id !== s && (Q.send === k || Q.output === k) && _(Q))) ||
    (b.output === "bus1" && s !== "delay" && !_(o.find((Q) => Q.id === "delay"))) ||
    (s === "stereo" && !_(o.find((Q) => Q.id === "master")))
  )
    return 0;
  let D = b.db;
  const L = p.find((Q) => Q.id === s);
  (L && (D += di(g, s, L.clip).velocity / 10), s === "master" && (D = Mo(o, h).out), s === "stereo" && (D = b.db + Mo(o, h).out));
  const ee = o.map((Q) => (Q.id === s ? { ...Q, db: Math.min(6, D) } : Q)),
    Y = lg(ee, s, m, v, f);
  if (h.on && Yu.includes(s)) {
    const Q = 0.72 + Math.min(0, h.ceiling + Math.min(0, s === "stereo" ? b.db : 0)) * 0.022;
    return Math.min(Y, Q + 0.02);
  }
  return Y;
}
const i1 = (u) => Symbol.iterator in u,
  u1 = (u) => "entries" in u,
  c1 = (u, s) => {
    const f = u instanceof Map ? u : new Map(u.entries()),
      o = s instanceof Map ? s : new Map(s.entries());
    if (f.size !== o.size) return !1;
    for (const [p, g] of f) if (!o.has(p) || !Object.is(g, o.get(p))) return !1;
    return !0;
  },
  fg = (u, s) => {
    const f = u[Symbol.iterator](),
      o = s[Symbol.iterator]();
    let p = f.next(),
      g = o.next();
    for (; !p.done && !g.done;) {
      if (!Object.is(p.value, g.value)) return !1;
      ((p = f.next()), (g = o.next()));
    }
    return !!p.done && !!g.done;
  };
function dg(u, s) {
  return Object.is(u, s)
    ? !0
    : typeof u != "object" ||
        u === null ||
        typeof s != "object" ||
        s === null ||
        Object.getPrototypeOf(u) !== Object.getPrototypeOf(s)
      ? !1
      : i1(u) && i1(s)
        ? u1(u) && u1(s)
          ? c1(u, s)
          : fg(u, s)
        : c1({ entries: () => Object.entries(u) }, { entries: () => Object.entries(s) });
}
function hg(u) {
  const s = Ru.useRef(void 0);
  return (f) => {
    const o = u(f);
    return dg(s.current, o) ? s.current : (s.current = o);
  };
}
let r1;
const U1 = "2si-notes";
function pg() {
  try {
    return JSON.parse(localStorage.getItem(U1) ?? "{}");
  } catch {
    return {};
  }
}
const be = Qm((u, s) => {
  const f = (h, m) => ig(h.takes, t1(h, m), h.recMode, h.takeFolder),
    o = () => {
      const h = s(),
        m = t1(h, h.head);
      (u({ playing: !1, recording: !1, recordStart: null, recordEnd: null, countIn: 0, takes: f(h, h.head) }),
        m.length && s().notify("Prise ajoutée (simulation)"));
    },
    p = () => (s().head >= Pt ? Ne : s().head),
    g = (h) => (s().preroll ? e1(h - dt * Jm) : h);
  return {
    mode: "rec",
    playing: !1,
    recording: !1,
    cycle: !1,
    repeat: !1,
    preroll: !1,
    metronome: !1,
    head: rn,
    tick: 0,
    bpm: N1,
    signature: [ga, Zm],
    loopRange: pa(rn),
    recordStart: null,
    takes: [],
    tracks: $m,
    channels: Im,
    selected: "lead",
    selectedTrack: "lead",
    selectedRegion: null,
    selectedSlot: 0,
    regions: {},
    limiter: { on: !0, ceiling: -0.3, gain: 0, release: "200 ms" },
    inputs: {},
    compression: {},
    monitoring: Pm,
    listen: !0,
    monitorVolume: 34,
    toast: "",
    punchInOn: !0,
    punchIn: rn,
    punchOutOn: !0,
    punchOut: rn + 8 * dt,
    punchGrid: "1 1",
    autoPunch: !1,
    recMode: "Remplacer",
    takeFolder: !0,
    countInBars: 2,
    countIn: 0,
    recordEnd: null,
    notes: pg(),
    meters: { time: 0, input: Gu, out: Gu, gr: [0, 0, 0], history: [] },
    setRecord: (h) => u(h),
    setNote: (h) => {
      const m = { ...s().notes, [s().selectedTrack]: h };
      try {
        localStorage.setItem(U1, JSON.stringify(m));
      } catch {}
      u({ notes: m });
    },
    tickMeters: (h) => {
      const m = s(),
        v = m.meters.time + h,
        b = ag({ ...Uu, ...m.inputs[m.selectedTrack] }, v),
        _ = ng(m.compression[m.selectedTrack] ?? So(), b, m.meters.gr, h * 1e3),
        k = _o(m.monitoring.source === "Son direct" ? b : _.out),
        D = [k, ...m.meters.history].slice(0, 12);
      u({ meters: { time: v, input: b, out: _.out, gr: _.gr, history: D } });
    },
    setMode: (h) => u({ mode: h }),
    play: () => {
      if (s().playing) return o();
      const h = p();
      u({ playing: !0, head: g(h), loopRange: pa(h) });
    },
    stop: () => {
      if (s().playing) return o();
      u({ head: Ne, loopRange: pa(Ne) });
    },
    record: () => {
      const h = s();
      if (h.recording) return o();
      if (!h.tracks.some((ee) => h.channels.find((Y) => Y.id === ee.id)?.arm)) {
        h.notify("Armez au moins une piste (bouton R)");
        return;
      }
      const m = h.autoPunch,
        v = m || h.punchInOn,
        b = m || h.punchOutOn;
      if ((m || (h.punchInOn && h.punchOutOn)) && h.punchOut <= h.punchIn) {
        h.notify("Le punch out doit être après le punch in");
        return;
      }
      const _ = m && !h.playing ? h.punchIn : p(),
        k = v ? Math.max(_, h.punchIn) : _,
        D = b && h.punchOut > k ? h.punchOut : null,
        L = h.cycle || h.repeat;
      u({
        playing: !0,
        recording: !0,
        recordStart: k,
        recordEnd: D,
        countIn: h.playing ? 0 : h.countInBars * ga,
        head: h.playing ? h.head : g(_),
        loopRange: L && m ? { start: h.punchIn, end: h.punchOut } : h.playing ? h.loopRange : pa(_),
      });
    },
    seek: (h) => {
      const m = s(),
        v = e1(h);
      u({
        head: v,
        countIn: 0,
        loopRange: pa(v),
        takes: f(m, m.head),
        recordStart: m.recording ? v : null,
        recordEnd: m.recording && m.recordEnd > v ? m.recordEnd : null,
      });
    },
    advance: (h) => {
      const m = s();
      if (!m.playing) return;
      if (m.countIn > 0) {
        const k = m.countIn - (h * m.bpm) / 60;
        u({ countIn: Math.max(0, k), tick: m.tick + 1 });
        return;
      }
      const { loopRange: v } = m;
      let b = m.head + h * Km;
      const _ = m.cycle || m.repeat;
      if (_ && m.head < v.end && b >= v.end) {
        const k = m.autoPunch || m.punchInOn,
          D = m.autoPunch || m.punchOutOn;
        u({
          head: v.start + Math.min(b - v.end, 1),
          tick: m.tick + 1,
          takes: f(m, v.end),
          recordStart: m.recording ? (k && m.punchIn < v.end ? Math.max(v.start, m.punchIn) : v.start) : null,
          recordEnd: m.recording && D && m.punchOut > v.start ? m.punchOut : null,
        });
        return;
      }
      if (!_ && m.recording && m.recordEnd !== null && b >= m.recordEnd) {
        (u({ head: b, tick: m.tick + 1, takes: f(m, m.recordEnd), recording: !1, recordStart: null, recordEnd: null }),
          m.notify("Punch out — prise terminée"));
        return;
      }
      if (b >= Pt) {
        (u({ head: Pt }), o());
        return;
      }
      u({ head: b, tick: m.tick + 1 });
    },
    setCycle: (h) => u({ cycle: h, ...(h && { loopRange: pa(s().head) }) }),
    setRepeat: (h) => u({ repeat: h, ...(h && { loopRange: pa(s().head) }) }),
    setPreroll: (h) => u({ preroll: h }),
    setMetronome: (h) => u({ metronome: h }),
    setListen: (h) => u({ listen: h }),
    setMonitorVolume: (h) => u({ monitorVolume: h }),
    setMonitoring: (h) => u((m) => ({ monitoring: { ...m.monitoring, ...h } })),
    setInput: (h) =>
      u((m) => {
        const v = (_) => ({ ...Uu, ...m.inputs[_], ...h }),
          b = { ...m.inputs, [m.selectedTrack]: v(m.selectedTrack) };
        return (
          "phaseInvert" in h &&
            b[m.selectedTrack].polarityLink &&
            m.channels
              .filter((_) => _.arm)
              .forEach((_) => {
                b[_.id] = { ...Uu, ...m.inputs[_.id], phaseInvert: h.phaseInvert };
              }),
          { inputs: b }
        );
      }),
    setCompressor: (h, m) =>
      u((v) => {
        const b = v.compression[v.selectedTrack] ?? So();
        return { compression: { ...v.compression, [v.selectedTrack]: b.map((_, k) => (k === h ? { ..._, ...m } : _)) } };
      }),
    setSelected: (h) =>
      u((m) => ({
        selected: h,
        selectedSlot: m.selected === h ? m.selectedSlot : og(m.channels.find((v) => v.id === h)),
        selectedTrack: m.tracks.some((v) => v.id === h) ? h : m.selectedTrack,
        selectedRegion: m.selectedRegion?.track === h ? m.selectedRegion : null,
      })),
    selectSlot: (h, m) => {
      (s().setSelected(h), u({ selectedSlot: m }));
    },
    selectRegion: (h) => {
      (s().setSelected(h.track), u({ selectedRegion: h }));
    },
    channel: (h) => s().channels.find((m) => m.id === h),
    level: (h, m = 0) => sg(s(), h, m),
    update: (h, m) => u((v) => ({ channels: v.channels.map((b) => (b.id === h ? { ...b, ...m } : b)) })),
    assignPlugin: (h) => {
      const m = s().channel(s().selected),
        v = s().selectedSlot;
      (s().update(m.id, { inserts: m.inserts.map((b, _) => (_ === v ? E1(h) : b)) }),
        s().notify(`${h} → « ${m.name} », insert ${v + 1}`));
    },
    toggleBypass: (h, m) =>
      s().update(h, {
        inserts: s()
          .channel(h)
          .inserts.map((v, b) => (b === m && v ? { ...v, bypass: !v.bypass } : v)),
      }),
    removeInsert: (h, m) =>
      s().update(h, {
        inserts: s()
          .channel(h)
          .inserts.map((v, b) => (b === m ? null : v)),
      }),
    setRegion: (h, m) => u((v) => ({ regions: { ...v.regions, [h]: { ...T1, ...v.regions[h], ...m } } })),
    setLimiter: (h) => u((m) => ({ limiter: { ...m.limiter, ...h } })),
    addTrack: (h) => {
      const m = s().tracks.length + 1,
        v = `t${Date.now()}`,
        b = h === "mic" ? `Voix ${m}` : `Piste audio ${m}`;
      (u((_) => ({
        tracks: [
          ..._.tracks,
          { id: v, name: b, kind: h, icon: "#38bdf8", region: "#0e5a73", clip: "", wave: "#7dd3fc", x1: 0, x2: 0 },
        ],
        channels: [..._.channels, Xt(v, b, "#0e5a73", 0, [])],
      })),
        s().setSelected(v));
    },
    notify: (h) => {
      (clearTimeout(r1), u({ toast: h }), (r1 = setTimeout(() => u({ toast: "" }), 2200)));
    },
  };
});
function $e(...u) {
  return be(
    hg((s) => {
      const f = {};
      for (const o of u) f[o] = s[o];
      return f;
    }),
  );
}
function bg() {
  const u = be((p) => p.playing);
  (P.useEffect(() => {
    const p = setInterval(() => be.getState().tickMeters(0.08), 80);
    return () => clearInterval(p);
  }, []),
    P.useEffect(() => {
      if (!u) return;
      const g = setInterval(() => be.getState().advance(0.05), 50);
      return () => clearInterval(g);
    }, [u]),
    P.useEffect(() => {
      const p = (g) => {
        const h = g.target;
        g.code !== "Space" || h.closest("input,select,button,textarea") || (g.preventDefault(), be.getState().play());
      };
      return (window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p));
    }, []));
}
const re = (u, s) =>
    function ({ size: f = 24, strokeWidth: o = 2, className: p = void 0, ...g }) {
      return c.jsx("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: f,
        height: f,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: o,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: ["lucide", `lucide-${u}`, p].filter(Boolean).join(" "),
        ...g,
        children: s.map(([h, m], v) => P.createElement(h, { key: v, ...m })),
      });
    },
  xg = re("audio-lines", [
    ["path", { d: "M2 10v3" }],
    ["path", { d: "M6 6v11" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M14 8v7" }],
    ["path", { d: "M18 5v13" }],
    ["path", { d: "M22 10v3" }],
  ]),
  vg = re("blend", [
    ["circle", { cx: "15", cy: "9", r: "7" }],
    ["circle", { cx: "9", cy: "15", r: "7" }],
  ]),
  yg = re("cable", [
    ["path", { d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" }],
    ["path", { d: "M17 21v-2" }],
    ["path", { d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" }],
    ["path", { d: "M21 21v-2" }],
    ["path", { d: "M3 5V3" }],
    ["path", { d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" }],
    ["path", { d: "M7 5V3" }],
  ]),
  wg = re("chart-column", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
    ["path", { d: "M18 17V9" }],
    ["path", { d: "M13 17V5" }],
    ["path", { d: "M8 17v-3" }],
  ]),
  B1 = re("chevron-down", [["path", { d: "m6 9 6 6 6-6" }]]),
  Sg = re("circle", [["circle", { cx: "12", cy: "12", r: "10" }]]),
  jg = re("clipboard-paste", [
    ["path", { d: "M12 14h8" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2.37" }],
    ["path", { d: "m17 17 3-3-3-3" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }],
  ]),
  Mg = re("crop", [
    ["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }],
    ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }],
  ]),
  zg = re("diamond", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z",
      },
    ],
  ]),
  Ng = re("eighth-note", [
    ["path", { d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" }],
    ["circle", { cx: "9", cy: "18", r: "4" }],
  ]),
  Eg = re("eraser", [
    [
      "path",
      {
        d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
      },
    ],
    ["path", { d: "m5.082 11.09 8.828 8.828" }],
  ]),
  No = re("headphones", [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      },
    ],
  ]),
  Ro = re("link-horizontal", [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }],
  ]),
  Ag = re("lock", [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }],
  ]),
  Tg = re("maximize-2", [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "m21 3-7 7" }],
    ["path", { d: "m3 21 7-7" }],
    ["path", { d: "M9 21H3v-6" }],
  ]),
  Uo = re("mic", [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }],
  ]),
  o1 = re("mouse-pointer-2", [
    ["path", { d: "M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" }],
  ]),
  Og = re("panel-top", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M3 9h18" }],
  ]),
  kg = re("pause", [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }],
  ]),
  Cg = re("pin", [
    ["path", { d: "M12 17v5" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      },
    ],
  ]),
  Dg = re("play", [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]]),
  _g = re("plus", [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }],
  ]),
  Rg = re("refresh-cw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
    ["path", { d: "M8 16H3v5" }],
  ]),
  Ug = re("repeat", [
    ["path", { d: "m17 2 4 4-4 4" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }],
    ["path", { d: "m7 22-4-4 4-4" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }],
  ]),
  Hg = re("rewind", [
    ["path", { d: "M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" }],
    ["path", { d: "M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" }],
  ]),
  Bg = re("scan-line", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M7 12h10" }],
  ]),
  s1 = re("scissors", [
    ["circle", { cx: "6", cy: "6", r: "3" }],
    ["path", { d: "M8.12 8.12 12 12" }],
    ["path", { d: "M20 4 8.12 15.88" }],
    ["circle", { cx: "6", cy: "18", r: "3" }],
    ["path", { d: "M14.8 14.8 20 20" }],
  ]),
  q1 = re("search", [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }],
  ]),
  qg = re("sliders-horizontal", [
    ["path", { d: "M10 5H3" }],
    ["path", { d: "M12 19H3" }],
    ["path", { d: "M14 3v4" }],
    ["path", { d: "M16 17v4" }],
    ["path", { d: "M21 12h-9" }],
    ["path", { d: "M21 19h-5" }],
    ["path", { d: "M21 5h-7" }],
    ["path", { d: "M8 10v4" }],
    ["path", { d: "M8 12H3" }],
  ]),
  Y1 = re("sliders-vertical", [
    ["path", { d: "M10 8h4" }],
    ["path", { d: "M12 21v-9" }],
    ["path", { d: "M12 8V3" }],
    ["path", { d: "M17 16h4" }],
    ["path", { d: "M19 12V3" }],
    ["path", { d: "M19 21v-5" }],
    ["path", { d: "M3 14h4" }],
    ["path", { d: "M5 10V3" }],
    ["path", { d: "M5 21v-7" }],
  ]),
  Yg = re("split", [
    ["path", { d: "M16 3h5v5" }],
    ["path", { d: "M8 3H3v5" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }],
    ["path", { d: "m15 9 6-6" }],
  ]),
  Gg = re("square", [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]),
  Xg = re("triangle", [["path", { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }]]),
  G1 = re("volume-2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
  ]),
  X1 = re("volume-x", [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "m16.5 14.5 5-5" }],
    ["path", { d: "m16.5 9.5 5 5" }],
  ]),
  Lg = re("waves-horizontal", [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0" }],
  ]),
  Vg = re("x", [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }],
  ]),
  U = (u, s, f, o) => ({ position: "absolute", left: u, top: s, width: f, height: o }),
  Bu = (u, s, f) => Math.min(f, Math.max(s, u)),
  L1 = { current: 1 },
  V1 = "linear-gradient(90deg,#16a34a 0%,#4ade36 65%,#e5d21a 80%,#f59e0b 90%,#ef4444 100%)";
function oi({ level: u, className: s = "" }) {
  return c.jsxs("div", {
    className: `${s.includes("absolute") ? "" : "relative"} overflow-hidden bg-[#0b0c0e] ${s}`,
    children: [
      c.jsx("div", { className: "absolute inset-0", style: { background: V1, clipPath: `inset(0 ${100 - u * 100}% 0 0)` } }),
      c.jsx("div", {
        className: "absolute inset-0",
        style: { background: "repeating-linear-gradient(90deg,transparent 0 3px,#0b0c0e 3px 4px)" },
      }),
    ],
  });
}
function Eo({ level: u, className: s = "" }) {
  return c.jsx("div", {
    className: `relative overflow-hidden bg-[#0b0c0e] ${s}`,
    children: c.jsx("div", {
      className: "absolute inset-0",
      style: { background: V1.replace("90deg", "0deg"), clipPath: `inset(${100 - u * 100}% 0 0 0)` },
    }),
  });
}
const Qu = (u) => `${u.toFixed(1).replace(".", ",")} dB`;
function hi({ value: u, onChange: s, className: f = "", label: o, color: p = "#1e90ff" }) {
  return c.jsx("input", {
    type: "range",
    min: 0,
    max: 100,
    value: u,
    "aria-label": o,
    onChange: (g) => s(+g.target.value),
    className: `hslider touch-none ${f}`,
    style: { "--v": `${u}%`, "--c": p },
  });
}
const f1 = ({ on: u, onChange: s, label: f }) =>
    c.jsx("button", {
      role: "switch",
      "aria-checked": u,
      "aria-label": f,
      onClick: () => s(!u),
      className: `relative h-[20px] w-[36px] shrink-0 rounded-full transition ${u ? "bg-[#1683ff]" : "bg-[#3b3b40]"}`,
      children: c.jsx("span", {
        className: `absolute top-[2px] size-4 rounded-full bg-white transition-all ${u ? "left-[18px]" : "left-[2px]"}`,
      }),
    }),
  nn = ({ on: u, onChange: s, children: f }) =>
    c.jsxs("label", {
      className: "flex cursor-pointer items-center gap-4",
      children: [
        c.jsx("input", {
          type: "checkbox",
          checked: u,
          onChange: (o) => s(o.target.checked),
          className: "size-[16px] accent-[#1683ff]",
        }),
        c.jsx("span", { children: f }),
      ],
    });
function It({ options: u, value: s, onChange: f, className: o = "", label: p }) {
  const [g, h] = P.useState(u[0]);
  return c.jsxs("span", {
    className: `relative inline-flex items-center rounded-md border border-white/10 bg-[#1b1c20] ${o}`,
    children: [
      c.jsx("select", {
        "aria-label": p,
        value: s ?? g,
        onChange: (m) => {
          if (p !== "Zoom" && p !== "Compteur avant") return be.getState().soon();
          (h(m.target.value), f?.(m.target.value));
        },
        className: "h-full w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-6 outline-none [&>option]:bg-[#222]",
        children: u.map((m) => c.jsx("option", { children: m }, m)),
      }),
      c.jsx(B1, { size: 14, className: "pointer-events-none absolute right-1.5" }),
    ],
  });
}
function Lt({ label: u, items: s, className: f = "", children: o = void 0, onOpen: q = void 0 }) {
  const { notify: p } = $e("notify"),
    [g, h] = P.useState(!1),
    m = P.useRef(null);
  return (
    P.useEffect(() => {
      if (!g) return;
      const v = (b) => !m.current?.contains(b.target) && h(!1);
      return (window.addEventListener("pointerdown", v), () => window.removeEventListener("pointerdown", v));
    }, [g]),
    c.jsxs("div", {
      ref: m,
      className: "relative inline-block",
      children: [
        c.jsxs("button", {
          onClick: () => (q ? q() : h(!g)),
          "aria-expanded": g,
          className: `flex items-center gap-1.5 whitespace-nowrap ${f}`,
          children: [o ?? u, " ", c.jsx(B1, { size: 14 })],
        }),
        g &&
          c.jsx("div", {
            className:
              "absolute left-0 top-full z-40 mt-1 min-w-48 rounded-lg border border-white/15 bg-[#26272b] p-1 text-[15px] shadow-2xl",
            children: s.map(([v, b]) =>
              c.jsx(
                "button",
                {
                  onClick: () => {
                    (h(!1), b ? b() : p("Bientôt"));
                  },
                  className: "block w-full whitespace-nowrap rounded px-3 py-1.5 text-left hover:bg-[#1668d9]",
                  children: v,
                },
                v,
              ),
            ),
          }),
      ],
    })
  );
}
function Qg(u, s, f, o, p) {
  const g = L1,
    h = P.useRef(null);
  return {
    role: "slider",
    tabIndex: 0,
    "aria-valuemin": s,
    "aria-valuemax": f,
    "aria-valuenow": Math.round(u * 10) / 10,
    onPointerDown: (m) => {
      (be.getState().soon(), m.currentTarget.setPointerCapture(m.pointerId), (h.current = { y: m.clientY, v: u }));
    },
    onPointerMove: (m) => {
      if (!h.current) return;
      const v = (h.current.y - m.clientY) / g.current;
      o(Bu(h.current.v + (v / 140) * (f - s), s, f));
    },
    onPointerUp: () => (h.current = null),
    onPointerCancel: () => (h.current = null),
    onDoubleClick: () => p !== void 0 && o(p),
    onKeyDown: (m) => {
      const v = (f - s) / 50;
      ((m.key === "ArrowUp" || m.key === "ArrowRight") && (m.preventDefault(), o(Bu(u + v, s, f))),
        (m.key === "ArrowDown" || m.key === "ArrowLeft") && (m.preventDefault(), o(Bu(u - v, s, f))));
    },
  };
}
function xa({ value: u, min: s = -100, max: f = 100, onChange: o, size: p = 32, label: g, def: h, variant: m = "grey" }) {
  const v = Qg(u, s, f, o, h),
    b = -135 + ((u - s) / (f - s)) * 270,
    _ = {
      grey: ["radial-gradient(circle at 40% 30%,#a5a5aa,#5d5d63 70%)", "#fff"],
      black: ["radial-gradient(circle at 38% 30%,#55555c,#0c0c0e 70%)", "#fff"],
      silver: ["conic-gradient(from 20deg,#eee,#888,#ddd,#777,#eee,#999,#eee)", "#111"],
      cream: ["radial-gradient(circle at 40% 30%,#fff6dc,#b9a77e 75%)", "#222"],
    }[m];
  return c.jsx("div", {
    ...v,
    "aria-label": g,
    title: `${g} — glisser verticalement, double-clic : réinitialiser`,
    className:
      "relative shrink-0 cursor-ns-resize touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
    style: { width: p, height: p, background: _[0], boxShadow: "0 3px 5px #0009, inset 0 0 0 1px #0006" },
    children: c.jsx("div", {
      className: "absolute inset-0",
      style: { transform: `rotate(${b}deg)` },
      children: c.jsx("div", {
        className: "absolute left-1/2 -translate-x-1/2 rounded-full",
        style: { top: 2, width: Math.max(2, p / 14), height: p * 0.38, background: _[1] },
      }),
    }),
  });
}
const vl = ({ x: u, y: s, w: f, h: o, children: p = void 0, className: g = "" }) =>
    c.jsx("div", { style: U(u, s, f, o), className: `rounded-lg border border-white/10 bg-[#222327] ${g}`, children: p }),
  Zg = 3612.618,
  Kg = 240;
function Jg(u) {
  const { live: s, pps: f } = be.getState(),
    o = s ? Math.max(0, (u - Ne) / f) : Math.max(0, Zg + ((u - rn) / dt) * yl),
    p = (g) => String(Math.floor(g)).padStart(2, "0");
  return `${p(o / 3600)}:${p((o / 60) % 60)}:${p(o % 60)}:${p((o * 25) % 25)}.${p((o * 2500) % 100)}`;
}
function $g(u) {
  const { live: s, pps: f } = be.getState(),
    o = Math.max(0, s ? (u - Ne) / f / (240 / be.getState().bpm) : (u - Ne) / dt),
    p = o * ga,
    g = p * 4;
  return {
    bar: Math.floor(o) + 1,
    beat: Math.floor(p % ga) + 1,
    division: Math.floor(g % 4) + 1,
    tick: Math.floor((g % 1) * Kg) + 1,
  };
}
function Wg(u) {
  const { bar: s, beat: f, division: o, tick: p } = $g(u);
  return [s, f, o, p].join("  ");
}
function Fg() {
  const u = $e(
      "listen",
      "monitorVolume",
      "selectedTrack",
      "bpm",
      "signature",
      "preroll",
      "setPreroll",
      "cycle",
      "setCycle",
      "repeat",
      "setRepeat",
      "seek",
      "playing",
      "play",
      "recording",
      "stop",
      "record",
      "head",
      "metronome",
      "setMetronome",
      "setListen",
      "tick",
      "level",
      "channels",
      "limiter",
      "regions",
      "meters",
      "monitoring",
    ),
    s = (k, D, L, ee, Y, Q) =>
      c.jsxs("button", {
        style: U(k, 36, D, 66),
        onClick: Q,
        "aria-pressed": Y,
        className: `flex flex-col items-center justify-center gap-2 rounded-lg text-[16px] hover:bg-white/5 ${Y ? "bg-white/10 text-sky-400" : "text-zinc-200"}`,
        children: [ee, L],
      }),
    f = (k, D, L, ee) =>
      c.jsx("button", {
        "aria-label": k,
        title: k,
        onClick: D,
        className: `flex h-[46px] w-[56px] items-center justify-center rounded-full shadow-inner transition hover:brightness-125 ${L}`,
        children: ee,
      }),
    o = (k, D, L, ee) =>
      c.jsxs("div", {
        style: U(k, 36, D, 64),
        className: "flex flex-col items-center justify-center border-l border-white/10",
        children: [
          c.jsx("div", { className: "text-[21px] leading-7", children: L }),
          c.jsx("div", { className: "text-[15px] text-zinc-300", children: ee }),
        ],
      }),
    p = u.listen ? (u.monitorVolume / 100) * 2 : 0,
    g = _o(u.meters.input),
    h = u.channels.some((k) => k.arm),
    { history: m } = u.meters,
    v = u.monitoring.source === "Avec effets" ? 1 : 0,
    b =
      u.monitoring.enabled && h
        ? (m[0] ?? 0) +
          v * (u.monitoring.delay / 100) * (m[4] ?? 0) +
          v * (u.monitoring.reverb / 100) * Math.max(0, ...m.map((k, D) => k * 0.85 ** D))
        : 0,
    _ = u.playing ? u.level("stereo") : Math.min(1, b * 0.85 * p);
  return c.jsxs(c.Fragment, {
    children: [
      c.jsxs("div", {
        style: U(0, 0, 2048, 28),
        className: "border-b border-black bg-[#2b2c30] text-center text-[17px] leading-[26px] text-zinc-300",
        children: [
          "2SI Studio - Enregistrement Vocal",
          c.jsx("div", {
            className: "absolute left-3 top-[5px] flex gap-3",
            children: ["#ff5f57", "#febc2e", "#28c840"].map((k) =>
              c.jsx("span", { className: "size-4 rounded-full", style: { background: k } }, k),
            ),
          }),
        ],
      }),
      c.jsx("div", {
        style: U(0, 28, 2048, 81),
        className: "border-b border-black bg-gradient-to-b from-[#303135] to-[#28292d]",
      }),
      s(22, 90, "Pré-roll", c.jsx(Og, { size: 24 }), u.preroll, () => u.setPreroll(!u.preroll)),
      s(116, 90, "Cycle", c.jsx(Rg, { size: 24 }), u.cycle, () => u.setCycle(!u.cycle)),
      s(208, 96, "Répétition", c.jsx(Bg, { size: 24 }), u.repeat, () => u.setRepeat(!u.repeat)),
      c.jsxs("div", {
        style: U(370, 40, 332, 54),
        className: "flex items-center justify-between rounded-full border border-white/10 bg-[#1c1d20] px-1",
        children: [
          f("Retour au début", () => u.seek(Ne), "bg-[#3a3b40]", c.jsx(Hg, { fill: "currentColor", size: 22 })),
          f(
            u.playing ? "Pause" : "Lecture",
            u.play,
            "bg-[#178a2b]",
            u.playing && !u.recording
              ? c.jsx(kg, { fill: "currentColor", size: 22 })
              : c.jsx(Dg, { fill: "currentColor", size: 24 }),
          ),
          f("Arrêt", u.stop, "bg-[#3a3b40]", c.jsx(Gg, { fill: "currentColor", size: 20 })),
          f(
            "Enregistrer",
            u.record,
            `bg-[#6b1d20] ${u.recording ? "animate-pulse ring-2 ring-red-400" : ""}`,
            c.jsx(Sg, { className: "text-[#ff2d35]", fill: "currentColor", size: 24 }),
          ),
          f("Boucle", () => u.setCycle(!u.cycle), u.cycle ? "bg-[#1668d9]" : "bg-[#3a3b40]", c.jsx(Ug, { size: 24 })),
        ],
      }),
      c.jsx("div", { style: U(712, 34, 625, 68), className: "rounded-xl border border-white/10 bg-[#141518]" }),
      c.jsxs("div", {
        style: U(720, 36, 190, 64),
        className: "flex flex-col items-center justify-center tabular-nums",
        children: [
          c.jsx("div", { className: `text-[21px] leading-7 ${u.recording ? "text-red-400" : ""}`, children: Jg(u.head) }),
          c.jsx("div", { className: "whitespace-pre text-[15px] text-zinc-300", children: Wg(u.head) }),
        ],
      }),
      o(918, 86, String(u.bpm), "BPM"),
      c.jsx("button", { "aria-label": "Régler le BPM", onClick: openBpm, style: U(918, 36, 86, 64) }),
      o(1005, 88, u.signature.join("/"), "Métrique"),
      o(1094, 132, "La mineur", "Tonalité"),
      o(1227, 108, "48 kHz", "24 bit"),
      s(1352, 118, "Métronome", c.jsx(Xg, { size: 24 }), u.metronome, () => u.setMetronome(!u.metronome)),
      c.jsx("div", { style: U(1472, 42, 1, 54), className: "bg-white/10" }),
      s(1480, 104, "Écoute", u.listen ? c.jsx(G1, { size: 26 }) : c.jsx(X1, { size: 26 }), !u.listen, () =>
        u.setListen(!u.listen),
      ),
      c.jsxs("div", {
        style: U(1614, 38, 182, 60),
        className: "rounded-lg border border-white/10 bg-[#1c1d20] px-3 py-1.5 text-[16px]",
        children: [
          c.jsx("div", { children: "CPU" }),
          c.jsxs("div", { className: "mt-1", children: [12, "%"] }),
          c.jsx(oi, { level: 0.6, className: "absolute left-[58px] top-[13px] h-[17px] w-[112px]" }),
          c.jsx(oi, { level: 0.28, className: "absolute left-[58px] top-[37px] h-[10px] w-[112px] opacity-60" }),
        ],
      }),
      c.jsxs("div", {
        style: U(1810, 40, 70, 56),
        className: "text-[16px] leading-7",
        children: ["Entrée", c.jsx("br", {}), "Sortie"],
      }),
      c.jsxs("div", {
        style: U(1882, 38, 154, 60),
        className: "rounded-lg border border-white/10 bg-[#1c1d20]",
        children: [
          c.jsx(oi, { level: g, className: "absolute left-4 top-[13px] h-[17px] w-[124px]" }),
          c.jsx(oi, { level: _, className: "absolute left-4 top-[37px] h-[10px] w-[124px] opacity-70" }),
        ],
      }),
    ],
  });
}
function Q1({ x: u, y: s, w: f }) {
  const { mode: o, setMode: p } = $e("mode", "setMode"),
    g = (h, m, v) =>
      c.jsxs("button", {
        onClick: () => p(h),
        "aria-pressed": o === h,
        className: `flex flex-1 items-center justify-center gap-3 rounded-lg text-[17px] font-medium transition ${o === h ? "bg-[#1673f0] text-white shadow-lg shadow-blue-900/40" : "text-zinc-400 hover:text-white"}`,
        children: [v, m],
      });
  return c.jsxs("div", {
    style: U(u, s, f, o === "rec" ? 36 : 46),
    className: "z-20 flex gap-1 rounded-xl border border-white/5 bg-[#141518] p-[2px]",
    children: [g("rec", "Enregistrement", c.jsx(Uo, { size: 18 })), g("mix", "Mixage", c.jsx(qg, { size: 18 }))],
  });
}
const Z1 = (u, s) => {
    const { pps: f, bpm: o } = be.getState(),
      p = 240 / o;
    return Math.abs(f * p - dt) < 0.01 ? s : String(Math.floor(Math.max(0, u - Ne) / f / p + 1.02));
  },
  Ig = {
    rec: {
      left: 10,
      width: 410,
      tlX: 424,
      tlW: 1188,
      k: 1,
      ruler: 163,
      marker: 198,
      top: 219,
      bottom: 708,
      rowTop: 219,
      rowH: 79,
      clipTop: 240,
      clipH: 69,
      clipStep: 74.4,
    },
    mix: {
      left: 268,
      width: 368,
      tlX: 640,
      tlW: 1018,
      k: 0.857,
      ruler: 125,
      marker: 159,
      top: 180,
      bottom: 652,
      rowTop: 180,
      rowH: 76.6,
      clipTop: 200,
      clipH: 66,
      clipStep: 71.6,
    },
  },
  Pg = [
    [428, "1"],
    [603, "9"],
    [835, "17"],
    [1127, "25"],
    [1369, "33"],
    [1590, "41"],
  ],
  e2 = (u) => Math.max(0, Math.min(100, ((u + 30) / 36) * 100));
function t2({ t: u, i: s, g: f }) {
  const o = $e(
      "channel",
      "mode",
      "selected",
      "setSelected",
      "recording",
      "update",
      "level",
      "channels",
      "limiter",
      "regions",
      "playing",
      "tick",
    ),
    p = o.channel(u.id),
    g = o.mode === "mix",
    h = u.kind === "mic" ? Uo : u.kind === "note" ? Ng : xg,
    m = (_, k, D, L, ee) =>
      c.jsx("button", {
        title: ee,
        "aria-pressed": k,
        onClick: (Y) => {
          (Y.stopPropagation(), L());
        },
        className: `flex h-[24px] w-[25px] items-center justify-center rounded text-[15px] ${k ? D : "bg-[#3d3e43] hover:bg-[#505157]"}`,
        children: _,
      }),
    v = o.selected === u.id,
    b = g ? { num: 26, icon: 59, name: 111, slider: 236, knob: 328 } : { num: 27, icon: 59, name: 123, slider: 262, knob: 367 };
  return c.jsxs("div", {
    onClick: () => o.setSelected(u.id),
    style: U(0, s * f.rowH, f.width, f.rowH - 2),
    className: `border-b border-black/60 ${v ? "bg-[#34363c]" : "bg-[#2a2b2f]"}`,
    children: [
      c.jsx("div", { className: "absolute inset-y-0 left-0 w-[15px] opacity-70", style: { background: u.icon } }),
      c.jsx("span", { style: U(b.num, 27, 20, 20), className: "text-[16px]", children: s + 1 }),
      c.jsx(h, { style: { ...U(b.icon, 18, 42, 42), color: u.icon }, strokeWidth: 2.4 }),
      c.jsx("div", { style: U(b.name, 10, 130, 22), className: "whitespace-nowrap text-[16px] font-semibold", children: u.name }),
      s === 0 &&
        c.jsx("span", {
          style: U(b.name + 112, 16, 10, 10),
          className: `${g ? "rounded-[2px]" : "rounded-full"} bg-red-500 ${o.recording && p.arm ? "animate-ping" : ""}`,
        }),
      c.jsxs("div", {
        style: { position: "absolute", left: b.name, top: 37 },
        className: "flex gap-[5px]",
        children: [
          u.kind !== "wave" &&
            m("R", p.arm, "bg-[#d5242b]", () => o.update(u.id, { arm: !p.arm }), "Armer pour l'enregistrement"),
          u.kind !== "wave" && m("1", p.input, "bg-[#e58a0b]", () => o.update(u.id, { input: !p.input }), "Écoute de l'entrée"),
          m("M", p.mute, "bg-[#1683ff]", () => o.update(u.id, { mute: !p.mute }), "Muet"),
          m("S", p.solo, "bg-[#d8b10c] text-black", () => o.update(u.id, { solo: !p.solo }), "Solo"),
        ],
      }),
      c.jsxs("div", {
        style: U(b.slider, 26, g ? 84 : 98, 22),
        className: "rounded bg-[#131416]",
        children: [
          c.jsx("div", {
            className: "absolute left-1.5 top-[8px] h-[6px] rounded-sm bg-gradient-to-r from-green-500 to-yellow-400",
            style: { width: `${o.level(u.id) * 86}%` },
          }),
          c.jsx(hi, {
            label: `Volume ${u.name}`,
            value: e2(p.db),
            color: "transparent",
            onChange: (_) => o.update(u.id, { db: Math.round(((_ / 100) * 36 - 30) * 10) / 10 }),
            className: "faint absolute inset-0 w-full",
          }),
        ],
      }),
      c.jsx("div", {
        style: { position: "absolute", left: b.knob - (g ? 3 : 0), top: 21 },
        children: c.jsx(xa, {
          label: `Panoramique ${u.name}`,
          value: p.pan,
          def: 0,
          size: g ? 30 : 32,
          onChange: (_) => o.update(u.id, { pan: _ }),
        }),
      }),
    ],
  });
}
const l2 = P.memo(function ({ seed: u, color: s, points: f = 420 }) {
  let o = u * 9301 + 49297;
  const p = () => (o = (o * 9301 + 49297) % 233280) / 233280,
    g = Array.from({ length: f }, (v, b) => {
      const _ = 0.45 + 0.4 * Math.abs(Math.sin(b / 9 + u)) + 0.15 * Math.sin(b / 3.3);
      return Bu(_ * (0.25 + p() * 0.85), 0.04, 1) * 48;
    }),
    h = g.map((v, b) => `${b},${50 - v}`).join(" "),
    m = g
      .map((v, b) => `${b},${50 + v * 0.85}`)
      .reverse()
      .join(" ");
  return c.jsx("svg", {
    viewBox: `0 0 ${f - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: c.jsx("polygon", { points: `${h} ${m}`, fill: s }),
  });
});
function a2({ peaks: u, color: s }) {
  const f = u.map((p, g) => `${g},${50 - p * 48}`).join(" "),
    o = u
      .map((p, g) => `${g},${50 + p * 48 * 0.85}`)
      .reverse()
      .join(" ");
  return c.jsx("svg", {
    viewBox: `0 0 ${u.length - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: c.jsx("polygon", { points: `${f} ${o}`, fill: s }),
  });
}
function K1() {
  const { files: u, pps: s } = $e("files", "pps"),
    f = $e(
      "mode",
      "seek",
      "tracks",
      "head",
      "channel",
      "recording",
      "recordStart",
      "selectRegion",
      "setSelected",
      "selected",
      "takes",
      "channels",
      "regions",
      "selectedRegion",
      "recordEnd",
      "autoPunch",
      "punchIn",
      "punchOut",
      "livePeaks",
      "bpm",
    ),
    o = Ig[f.mode],
    p = (D) => (D - 424) * o.k,
    g = P.useRef(null),
    h = P.useRef(null),
    m = (D, L) => {
      D && L && Math.abs(L.scrollTop - D.scrollTop) > 1 && (L.scrollTop = D.scrollTop);
    },
    v = (D) => {
      const L = D.currentTarget.getBoundingClientRect();
      f.seek(424 + ((D.clientX - L.left) / L.width) * (o.tlW / o.k));
    },
    b = A1(f.channels),
    _ = Math.max(f.tracks.length, 6),
    k = p(f.head);
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx("div", {
        ref: g,
        onScroll: () => m(g.current, h.current),
        style: U(o.left, o.top, o.width, o.bottom - o.top),
        className: "no-scrollbar overflow-y-auto rounded-b-lg bg-[#222327]",
        children: c.jsx("div", {
          style: { height: _ * o.rowH, position: "relative" },
          children: f.tracks.map((D, L) => c.jsx(t2, { t: D, i: L, g: o }, D.id)),
        }),
      }),
      c.jsxs("div", {
        style: U(o.tlX, o.ruler, o.tlW, o.bottom - o.ruler),
        className: "overflow-hidden bg-[#1c1d20]",
        children: [
          c.jsx("div", {
            onPointerDown: v,
            className: "absolute inset-x-0 top-0 cursor-pointer border-b border-white/15",
            style: {
              height: o.marker - o.ruler,
              background: "repeating-linear-gradient(90deg,#ffffff30 0 1px,transparent 1px 29px) bottom/100% 7px no-repeat",
            },
            children: Pg.map(([D, L]) =>
              c.jsx(
                "span",
                {
                  className: "absolute top-0 h-full border-l border-white/30 pl-1 text-[15px] leading-5",
                  style: { left: p(D) },
                  children: Z1(D, L),
                },
                L,
              ),
            ),
          }),
          f.autoPunch &&
            [f.punchIn, f.punchOut].map((D, L) =>
              c.jsx(
                "span",
                {
                  title: L ? "Punch out" : "Punch in",
                  className: "pointer-events-none absolute top-0 z-10 h-[16px] w-[3px] bg-red-500",
                  style: { left: p(D) - (L ? 3 : 0) },
                },
                L,
              ),
            ),
          wo.map((D, L) =>
            c.jsx(
              "button",
              {
                onClick: () => f.seek(Math.max(428, D.x1)),
                className: "absolute rounded-[3px] pl-2 text-left text-[16px] font-semibold hover:brightness-125",
                style: { left: p(D.x1), width: (D.x2 - D.x1) * o.k, top: o.marker - o.ruler, height: 33, background: D.color },
                children: D.name,
              },
              L,
            ),
          ),
        ],
      }),
      c.jsx("div", {
        ref: h,
        onScroll: () => m(h.current, g.current),
        onPointerDown: v,
        style: {
          ...U(o.tlX, o.marker + 35, o.tlW, o.bottom - o.marker - 35),
          background: `repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px ${29 * o.k}px)`,
        },
        className: "no-scrollbar overflow-y-auto overflow-x-hidden",
        children: c.jsx("div", {
          className: "relative",
          style: { height: _ * o.clipStep + 6 },
          children: f.tracks.map((D, L) => {
            const ee = f.channel(D.id),
              Y = ee.mute || (b && !ee.solo),
              Q = o.clipTop - o.marker - 35 + L * o.clipStep,
              We =
                f.recording && ee.arm && f.recordStart !== null && f.head > f.recordStart
                  ? [{ track: D.id, x1: f.recordStart, x2: Math.min(f.head, f.recordEnd ?? f.head), live: !0 }]
                  : [],
              Ie = di(f.regions, D.id, D.clip),
              ie = _1(f),
              Ae = u[D.id],
              Xe = Ae ? Ne : n1(D.x1, Ie),
              Ce = jo(Ie);
            return c.jsxs(
              "div",
              {
                children: [
                  D.clip &&
                    (Ae?.clips ?? [{ id: 0, x: Xe, w: Ae ? Ae.duration * s : D.x2 - D.x1, peaks: Ae?.clip }]).map((K, J) =>
                      c.jsxs(
                        "div",
                        {
                          onPointerDown: () => f.selectRegion({ track: D.id, name: D.clip }),
                          onClick: () => !f.recording && openSheet({ type: "clip", track: D.id, takeId: K.id }),
                          "data-region": D.id,
                          className: `absolute overflow-hidden rounded-md border ${ie?.track === D.id && ie.name === D.clip ? "outline outline-2 outline-amber-300" : ""}`,
                          style: {
                            left: p(Ae?.clips ? Ne + K.start * s : K.x),
                            width: (Ae?.clips ? K.duration * s : K.w) * o.k,
                            top: Q,
                            height: o.clipH,
                            background: D.region,
                            borderColor: f.selected === D.id ? "#fff9" : D.wave + "66",
                            opacity: Y ? 0.35 : 1,
                          },
                          children: [
                            Ae &&
                              c.jsx("div", {
                                className: "absolute inset-x-0 bottom-1 top-[20px]",
                                children: c.jsx(a2, { peaks: K.peaks, color: D.wave }),
                              }),
                            c.jsx("span", {
                              className: "absolute left-1.5 top-0.5 whitespace-nowrap text-[16px] font-semibold",
                              children: D.clip.replace(/01$/, String(J + 1).padStart(2, "0")),
                            }),
                            Ce.length > 0 &&
                              c.jsx("span", {
                                className:
                                  "absolute right-1 top-0.5 z-10 whitespace-nowrap rounded bg-black/70 px-1 text-[12px] text-amber-200",
                                children: Ce.join(" · "),
                              }),
                            D.id === "instr" &&
                              c.jsxs("svg", {
                                className: "absolute inset-0 h-full w-full",
                                viewBox: "0 0 100 100",
                                preserveAspectRatio: "none",
                                children: [
                                  c.jsx("path", {
                                    d: "M0 34 H93 L100 92",
                                    fill: "none",
                                    stroke: "#d1fae5",
                                    strokeWidth: "1.5",
                                    vectorEffect: "non-scaling-stroke",
                                  }),
                                  c.jsx("path", { d: "M93 34 H100 V92 Z", fill: "#0006" }),
                                ],
                              }),
                          ],
                        },
                        K.id,
                      ),
                    ),
                  [...f.takes.filter(($) => $.track === D.id), ...We].map(($, Te) => {
                    const Le = `Prise ${Te + 1}`,
                      xe = di(f.regions, D.id, Le),
                      B = jo(xe);
                    return c.jsxs(
                      "div",
                      {
                        onPointerDown: () => f.selectRegion({ track: D.id, name: Le }),
                        className: `absolute overflow-hidden rounded-md border border-red-300 bg-red-700/90 ${ie?.track === D.id && ie.name === Le ? "outline outline-2 outline-amber-300" : ""}`,
                        style: { left: p(n1($.x1, xe)), width: ($.x2 - $.x1) * o.k, top: Q, height: o.clipH },
                        children: [
                          c.jsx("span", {
                            className: "absolute left-1 top-0.5 whitespace-nowrap text-[13px]",
                            children: [Le, ...B].join(" · "),
                          }),
                          c.jsx("div", {
                            className: "absolute inset-x-0 bottom-1 top-5",
                            style: { transform: `scaleY(${R1(xe.velocity)})` },
                            children:
                              $.live && f.livePeaks.length > 1 ? c.jsx(a2, { peaks: f.livePeaks, color: "#fecaca" }) : null,
                          }),
                        ],
                      },
                      Te,
                    );
                  }),
                ],
              },
              D.id,
            );
          }),
        }),
      }),
      c.jsx("div", {
        style: U(o.tlX + 8, o.bottom + 3, o.tlW - 16, 9),
        className: "rounded-full bg-[#2b2c30]",
        children: c.jsx("div", {
          className: "h-full rounded-full bg-[#55565c]",
          style: { width: f.mode === "rec" ? "94%" : "64%" },
        }),
      }),
      c.jsxs("div", {
        className: "pointer-events-none z-10",
        style: U(o.tlX + k - 1, o.ruler + 20, 2, o.bottom - o.ruler - 20),
        children: [
          c.jsx("div", { className: "absolute inset-0 bg-white" }),
          c.jsx("div", {
            className: "absolute -left-[5px] top-0 h-[16px] w-[12px] bg-zinc-200",
            style: { clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)" },
          }),
        ],
      }),
    ],
  });
}
const d1 = 183,
  Be = 1427,
  cn = 225,
  ci = Be - 50,
  un = 50,
  Cu = 249,
  J1 = 760,
  Ao = Be / (J1 - 1);
function n2(u, s) {
  return u.reduce((f, o) => {
    if (s < o.from || s > o.to) return f;
    const p = (s - o.from) / (o.to - o.from);
    return f * (o.type === "in" ? p : 1 - p);
  }, 1);
}
function i2(u) {
  const s = [];
  let f = -1;
  for (let o = 0; o <= u.length; o++)
    u[o] === 0 && f < 0 ? (f = o) : u[o] !== 0 && f >= 0 && (s.push([f * Ao, Math.min(Be, o * Ao)]), (f = -1));
  return s;
}
const u2 = (u) => `${((u / cn) * yl).toFixed(2).replace(".", ",")} s`;
function c2() {
  const u = $e("tracks", "selectedTrack", "selectedRegion", "head", "notify", "regions", "files"),
    [s, f] = P.useState("Sélection"),
    [o, p] = P.useState("Piste"),
    [g, h] = P.useState([479, 826]),
    [m, v] = P.useState({}),
    [b, _] = P.useState({}),
    [k, D] = P.useState(null),
    [L, ee] = P.useState("Intelligent"),
    [Y, Q] = P.useState("Zoom"),
    [We, Ie] = P.useState(un),
    [ie, Ae] = P.useState([479, 826]),
    Xe = P.useRef(null),
    Ce = P.useRef(null),
    $ = u.selectedTrack,
    Te = u.tracks.find((R) => R.id === $);
  u.tracks.indexOf(Te) * 7 + 2;
  const { files: Le, duration: xe } = be.getState(),
    B = { samples: Le[$]?.editor ?? [], splits: [], fades: [], crop: null },
    de = b[$],
    at = de ?? ($ === "lead" ? "#4aa8ff" : Te.wave),
    Pe = o === "Région",
    qe = Pe ? Math.min(8, Math.max(1, (ci * 0.86) / (ie[1] - ie[0]))) : Y === "×2" ? 2 : Y === "×4" ? 4 : 1,
    E = Be * qe - ci,
    q = (R) => Math.max(Math.min(un, E), Math.min(E, R)),
    K = q(Pe ? ((ie[0] + ie[1]) / 2) * qe - ci / 2 : We),
    te = (R) => R * qe,
    ve = xe ? Math.min(Be, ((u.head - Ne) / be.getState().pps / xe) * Be) : (((689 + (u.head - rn) * (cn / dt)) % Be) + Be) % Be;
  P.useEffect(() => p("Piste"), [$]);
  const w = (R) => {
      const F = R === "×2" ? 2 : R === "×4" ? 4 : 1,
        ye = (g[0] + g[1]) / 2;
      (p("Piste"), Q(R), Ie(F === 1 ? un : ye * F - ci / 2));
    },
    C = () => be.getState().soon(),
    H = (R) => (R === "Sélection" ? f(R) : be.getState().soon()),
    G = (R) => {
      if (L === "Désactivé") return R;
      const F = L === "Mesure" ? cn : cn / 4,
        ye = Cu + Math.round((R - Cu) / F) * F;
      if (L !== "Intelligent") return Math.max(0, Math.min(Be, ye));
      const Ve = [ye, ve, ...B.splits, ...i2(B.samples).flat()].reduce((el, st) =>
        Math.abs(st - R) < Math.abs(el - R) ? st : el,
      );
      return Math.abs(Ve - R) * qe <= 10 ? Math.max(0, Math.min(Be, Ve)) : R;
    },
    W = (R) => {
      const F = R.currentTarget.getBoundingClientRect();
      return Math.max(0, Math.min(Be, ((R.clientX - F.left) / F.width) * Be));
    },
    ne = (R) => {
      R.currentTarget.setPointerCapture(R.pointerId);
      const F = W(R);
      if (Math.abs(F - g[0]) * qe < 12) Xe.current = "a";
      else if (Math.abs(F - g[1]) * qe < 12) Xe.current = "b";
      else {
        const ye = G(F);
        ((Xe.current = ye), h([ye, ye]));
      }
    },
    he = (R) => {
      const F = Xe.current;
      if (F === null) return;
      const ye = G(W(R));
      h(([Ve, el]) =>
        F === "a" ? [Math.min(ye, el), el] : F === "b" ? [Ve, Math.max(ye, Ve)] : [Math.min(F, ye), Math.max(F, ye)],
      );
    },
    nt = (R) => {
      const F = W(R),
        ye = [0, ...B.splits, Be],
        Ve = ye.findIndex((el) => el > F);
      Ve > 0 && h([ye[Ve - 1], ye[Ve]]);
    },
    De = B.samples.map((R, F) => R * n2(B.fades, F * Ao)),
    wl = di(u.regions, $, Te.clip),
    $l = R1(wl.velocity),
    sn = [...De.map((R, F) => `${F},${50 - R * $l}`), ...De.map((R, F) => `${F},${50 + R * 0.85 * $l}`).reverse()].join(" "),
    pi =
      L === "Temps" || (L !== "Désactivé" && qe >= 2)
        ? Array.from({ length: 26 }, (R, F) => Cu + (F - 4) * (cn / 4)).filter((R) => R > 0 && R < Be)
        : [],
    Kt = 84 / qe,
    fn = E > un ? ((K - un) / (E - un)) * (100 - Kt) : 0,
    dn = [
      ["Sélection", o1],
      ["Couper", s1],
      ["Coller", jg],
      ["Fondre", vg],
      ["Scinder", Yg],
      ["Rogner", Mg],
    ],
    Ju = [
      [190, 36, o1, "Sélection"],
      [238, 36, s1, "Couper"],
      [285, 30, Eg, "Effacer les modifications"],
      [319, 32, Lg, "Forme d'onde"],
      [357, 34, Y1, "Réglages"],
      [402, 36, Ro, "Lier"],
      [447, 26, zg, "Marqueur"],
    ],
    Sl = () => () => be.getState().soon();
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx(vl, { x: 12, y: 731, w: 1602, h: 329 }),
      c.jsxs("div", {
        style: U(25, 740, 600, 30),
        className: "flex items-center gap-3 text-[16px]",
        children: [
          c.jsx(Lt, {
            label: "Édition",
            className: "btn",
            items: [
              ["Annuler les modifications", () => openSheet({ type: "edit" })],
              ["Couper la sélection", () => H("Couper")],
              ["Coller", () => H("Coller")],
            ],
          }),
          c.jsx(Lt, {
            label: "Fonctions",
            className: "btn",
            items: [["Fondu sur la sélection", () => H("Fondre")], ["Normaliser"], ["Inverser la phase"]],
          }),
          c.jsx(Lt, {
            label: "Présentation",
            className: "btn",
            items: [
              ["Zoom ×1", () => w("Zoom")],
              ["Zoom ×2", () => w("×2")],
              ["Zoom ×4", () => w("×4")],
            ],
          }),
        ],
      }),
      c.jsxs("div", {
        style: U(705, 741, 260, 28),
        className: "flex gap-1 text-[16px]",
        children: [
          ["Piste", "Région"].map((R) =>
            c.jsx(
              "button",
              {
                "aria-pressed": o === R,
                onClick: () => {
                  if (R === "Région") {
                    if (g[1] - g[0] < 4) return u.notify("Sélectionnez d'abord une région");
                    Ae(g);
                  }
                  p(R);
                },
                className: `w-[72px] rounded-md ${o === R ? "bg-[#1673f0]" : "hover:bg-white/10"}`,
                children: R,
              },
              R,
            ),
          ),
          c.jsx(Lt, {
            label: "Couleur",
            className: `btn h-full ${de ? "!border-[#1673f0]" : ""}`,
            items: [
              ["Couleur de piste", Sl()],
              ["Turquoise", Sl()],
              ["Rose", Sl()],
              ["Orange", Sl()],
              ["Vert", Sl()],
            ],
          }),
        ],
      }),
      Pe &&
        c.jsxs("div", {
          style: U(980, 745, 420, 22),
          className: "truncate text-[14px] text-sky-300",
          children: [
            u.selectedRegion?.name ?? Te.clip ?? Te.name,
            " · mesure",
            " ",
            (xe ? ((ie[0] / Be) * xe) / yl + 1 : 15 + (ie[0] - Cu) / cn).toFixed(2).replace(".", ","),
            " · durée",
            " ",
            xe ? `${(((ie[1] - ie[0]) / Be) * xe).toFixed(2).replace(".", ",")} s` : u2(ie[1] - ie[0]),
            jo(wl).map((R) => ` · ${R}`),
          ],
        }),
      c.jsxs("div", {
        style: U(1418, 741, 190, 28),
        className: "flex items-center gap-2 text-[16px]",
        children: [
          "Aimant : ",
          c.jsx(It, {
            label: "Aimant",
            options: ["Intelligent", "Mesure", "Temps", "Désactivé"],
            value: L,
            onChange: ee,
            className: "h-[28px] flex-1",
          }),
        ],
      }),
      c.jsx("div", {
        style: U(14, 776, 160, 282),
        className: "border-r border-t border-white/10 pt-2",
        children: dn.map(([R, F]) =>
          c.jsxs(
            "button",
            {
              onClick: () => H(R),
              className: `mx-2 flex h-[34.5px] w-[142px] items-center gap-4 rounded-md px-2 text-[16px] ${s === R ? "bg-white/10" : "hover:bg-white/5"}`,
              children: [c.jsx(F, { size: 20 }), " ", R],
            },
            R,
          ),
        ),
      }),
      c.jsx("div", { style: U(d1, 780, Be, 36), className: "border-y border-white/10 bg-[#26272b]" }),
      Ju.map(([R, F, ye, Ve]) =>
        c.jsx(
          "button",
          {
            title: Ve,
            "aria-label": Ve,
            style: U(R, 785, F, 26),
            onClick: () =>
              Ve === "Effacer les modifications" ? C() : Ve === "Couper" || Ve === "Sélection" ? H(Ve) : u.notify("Bientôt"),
            className: `flex items-center justify-center rounded border border-white/10 ${s === Ve ? "bg-white/15" : "bg-[#1d1e22] hover:bg-white/10"}`,
            children: c.jsx(ye, { size: 17 }),
          },
          Ve,
        ),
      ),
      c.jsx("div", {
        style: U(486, 785, 80, 26),
        children: c.jsx(It, {
          label: "Zoom",
          options: ["Zoom", "×2", "×4"],
          value: Y,
          onChange: w,
          className: "h-full w-full text-[15px]",
        }),
      }),
      c.jsx("div", {
        style: U(d1, 817, 50, 224),
        className: "bg-[#232428] text-right text-[13px] text-zinc-400",
        children: [
          ["0 dB", 26],
          ["-6", 70],
          ["0", 104],
          ["-6", 146],
          ["-∞", 186],
        ].map(([R, F], ye) => c.jsx("span", { className: "absolute right-1", style: { top: F }, children: R }, ye)),
      }),
      c.jsx("div", {
        style: U(233, 817, ci, 224),
        className: "overflow-hidden",
        onWheel: (R) => !Pe && Ie(q(K + R.deltaX + R.deltaY)),
        children: c.jsxs("div", {
          "data-testid": "wave",
          onPointerDown: ne,
          onPointerMove: he,
          onPointerUp: () => (Xe.current = null),
          onDoubleClick: nt,
          className: "absolute top-0 h-full cursor-crosshair touch-none",
          style: { left: -K, width: te(Be) },
          children: [
            c.jsx("div", {
              className: "absolute inset-x-0 bottom-0 top-[32px] bg-[#0b3a7a]",
              style: de ? { background: `color-mix(in srgb, ${de} 28%, #101216)` } : void 0,
            }),
            c.jsx("div", {
              className: "absolute inset-x-0 bottom-1 top-[36px]",
              children: c.jsx("svg", {
                viewBox: `0 0 ${J1 - 1} 100`,
                preserveAspectRatio: "none",
                className: "h-full w-full",
                children: c.jsx("polygon", { points: sn, fill: at }),
              }),
            }),
            pi.map((R) =>
              c.jsx(
                "div",
                { className: "absolute bottom-0 top-[32px] border-l border-dashed border-white/10", style: { left: te(R) } },
                R,
              ),
            ),
            [0, 1, 2, 3, 4, 5].map((R) =>
              c.jsx(
                "div",
                {
                  className: "absolute inset-y-0 border-l border-white/20 pl-1 text-[15px]",
                  style: { left: te([249, 479, 704, 929, 1152, 1374][R]) },
                  children: xe ? Math.floor((([249, 479, 704, 929, 1152, 1374][R] / Be) * xe) / yl) + 1 : 15 + R,
                },
                R,
              ),
            ),
            [].map(([R, F]) =>
              c.jsx(
                "div",
                {
                  "data-testid": "silence",
                  className: "absolute bottom-0 top-[32px] flex items-center justify-center bg-[#10192b]",
                  style: { left: te(R), width: te(F - R) },
                  children: c.jsx("div", { className: "h-px w-full bg-blue-300/60" }),
                },
                R,
              ),
            ),
            B.fades.map((R) =>
              c.jsxs(
                "svg",
                {
                  "data-testid": "fade",
                  viewBox: "0 0 100 100",
                  preserveAspectRatio: "none",
                  className: "pointer-events-none absolute top-[32px] h-[calc(100%-32px)]",
                  style: { left: te(R.from), width: te(R.to - R.from) },
                  children: [
                    c.jsx("polygon", {
                      points: R.type === "in" ? "0,0 100,0 0,100" : "0,0 100,0 100,100",
                      fill: "#1c1d20",
                      opacity: "0.75",
                    }),
                    c.jsx("line", {
                      x1: "0",
                      y1: R.type === "in" ? 100 : 0,
                      x2: "100",
                      y2: R.type === "in" ? 0 : 100,
                      stroke: "#fff",
                      strokeWidth: "1.5",
                      vectorEffect: "non-scaling-stroke",
                    }),
                  ],
                },
                `${R.from}-${R.to}`,
              ),
            ),
            B.crop,
            Pe &&
              [
                [0, ie[0]],
                [ie[1], Be],
              ].map(([R, F], ye) =>
                c.jsx(
                  "div",
                  {
                    className: "pointer-events-none absolute bottom-0 top-[32px] bg-black/50",
                    style: { left: te(R), width: te(F - R) },
                  },
                  ye,
                ),
              ),
            B.splits.map((R) =>
              c.jsx(
                "div",
                {
                  "data-testid": "split",
                  className: "absolute bottom-0 top-[32px] w-[2px] bg-yellow-300",
                  style: { left: te(R) },
                },
                R,
              ),
            ),
            c.jsx("div", {
              className: "pointer-events-none absolute bottom-[6px] top-[32px] border-2 border-white/80 bg-sky-200/25",
              style: { left: te(g[0]), width: te(g[1] - g[0]) },
              children: [
                "-left-[5px] -top-[1px]",
                "-right-[5px] -top-[1px]",
                "-left-[5px] -bottom-[1px]",
                "-right-[5px] -bottom-[1px]",
              ].map((R) => c.jsx("span", { className: `absolute size-[9px] rounded-[2px] bg-white ${R}` }, R)),
            }),
            c.jsx("div", {
              className: "pointer-events-none absolute inset-y-0 w-[2px] bg-white",
              style: { left: te(ve) },
              children: c.jsx("span", {
                className: "absolute -left-[6px] top-0 h-[17px] w-[14px] bg-zinc-200",
                style: { clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)" },
              }),
            }),
          ],
        }),
      }),
      c.jsx("div", {
        style: U(226, 1044, 1375, 10),
        className: "rounded-full bg-[#2e2f33]",
        children: c.jsx("div", {
          className: "absolute h-full cursor-grab touch-none rounded-full bg-[#56575d]",
          style: { width: `${Kt}%`, left: `${fn}%` },
          onPointerDown: (R) => {
            (R.currentTarget.setPointerCapture(R.pointerId), (Ce.current = { x: R.clientX, pan: K }));
          },
          onPointerMove: (R) => {
            const F = Ce.current,
              ye = R.currentTarget.parentElement.getBoundingClientRect().width;
            F && !Pe && Ie(q(F.pan + ((R.clientX - F.x) / ye) * Be * qe));
          },
          onPointerUp: () => (Ce.current = null),
        }),
      }),
    ],
  });
}
function on({ label: u, value: s, options: f, onChange: o, disabled: p, className: g = "" }) {
  return c.jsx("select", {
    "aria-label": u,
    title: u,
    value: s,
    disabled: p,
    onChange: (h) => o(h.target.value),
    className: `min-w-0 cursor-pointer rounded border border-white/10 bg-[#1b1c20] px-1 outline-none disabled:cursor-default disabled:opacity-40 ${g}`,
    children: f.map((h) => {
      const [m, v] = Array.isArray(h) ? h : [h, h];
      return c.jsx("option", { value: m, children: v }, m);
    }),
  });
}
function Ho(u) {
  const s = u.id;
  return {
    sendLocked: ["master", "stereo"].includes(s),
    sends: k1.filter(([f]) => !(f === "bus1" && s === "delay") && !(f === "bus2" && s === "reverb")),
    outputLocked: ["master", "stereo"].includes(s),
    outputs: s === "stereo" ? [["stereo", "Matérielle"]] : C1.filter(([f]) => !(f === "bus1" && s === "delay")),
  };
}
const $1 = (u) => (u === "Off" ? "bg-[#48494f]" : u === "Read" ? "bg-green-700" : u === "Write" ? "bg-red-700" : "bg-amber-700");
function W1({ channel: u }) {
  const { update: s } = $e("update"),
    f = Ho(u);
  return [
    ["Envoi", "send", f.sends, f.sendLocked],
    ["Sortie", "output", f.outputs, f.outputLocked],
    ["Automation", "auto", fi, !1],
  ].map(([o, p, g, h]) =>
    c.jsxs(
      "label",
      {
        className: "flex h-[24px] items-center justify-between gap-2 text-[14px]",
        children: [
          c.jsx("span", { className: "text-zinc-300", children: o }),
          c.jsx(on, {
            label: `${o} ${u.name}`,
            value: u[p],
            options: g,
            disabled: h,
            onChange: (m) => s(u.id, { [p]: m }),
            className: "h-[22px] w-[122px]",
          }),
        ],
      },
      p,
    ),
  );
}
function po({ label: u, value: s, min: f, max: o, unit: p, onChange: g }) {
  const h = (m) => Math.max(f, Math.min(o, Math.round(m) || 0));
  return c.jsxs("div", {
    className: "flex items-center gap-1",
    children: [
      c.jsx("input", {
        "aria-label": u,
        type: "range",
        min: f,
        max: o,
        value: s,
        onChange: (m) => g(+m.target.value),
        onDoubleClick: () => g(0),
        className: "h-[16px] w-[66px] accent-[#1683ff]",
      }),
      c.jsx("input", {
        "aria-label": `${u} (valeur)`,
        type: "number",
        min: f,
        max: o,
        value: s,
        onChange: (m) => g(h(+m.target.value)),
        className: "h-[22px] w-[46px] rounded border border-white/10 bg-[#1b1c20] px-1 text-right",
      }),
      c.jsx("span", { className: "w-[14px] text-[11px] text-zinc-500", children: p }),
    ],
  });
}
function F1() {
  const u = $e("selectedRegion", "selectedTrack", "tracks", "regions", "setRegion"),
    s = _1(u),
    f = u.tracks.find((h) => h.id === s?.track);
  if (!s)
    return c.jsx("p", {
      className: "text-[13px] text-zinc-400",
      children: "Aucune région sur cette piste. Enregistrez une prise.",
    });
  const o = di(u.regions, s.track, s.name),
    p = (h) => u.setRegion(D1(s.track, s.name), h),
    g = (h, m) =>
      c.jsxs("div", {
        className: "flex h-[27px] items-center justify-between text-[14px]",
        children: [c.jsx("span", { className: "text-zinc-300", children: h }), m],
      });
  return c.jsxs("section", {
    "aria-label": "Paramètres de région",
    children: [
      c.jsxs("h3", {
        className: "mb-1 truncate text-[15px] font-semibold",
        title: `${s.name} — ${f?.name}`,
        children: ["Région : ", s.name],
      }),
      g(
        "Source",
        c.jsx(on, {
          label: "Source",
          value: o.source,
          options: O1,
          onChange: (h) => p({ source: h }),
          className: "h-[22px] w-[130px]",
        }),
      ),
      g(
        "Quantification",
        c.jsx(on, {
          label: "Quantification",
          value: o.quant,
          options: rg,
          onChange: (h) => p({ quant: h }),
          className: "h-[22px] w-[110px]",
        }),
      ),
      c.jsx("div", {
        className: o.quant === "Désactivé" ? "opacity-50" : "",
        title: "Actif avec une quantification",
        children: g(
          "Q-Swing",
          c.jsx(po, { label: "Q-Swing", value: o.swing, min: 0, max: 100, unit: "%", onChange: (h) => p({ swing: h }) }),
        ),
      }),
      g(
        "Transposition",
        c.jsx(po, {
          label: "Transposition",
          value: o.transpose,
          min: -24,
          max: 24,
          unit: "st",
          onChange: (h) => p({ transpose: h }),
        }),
      ),
      g(
        "Vélocité",
        c.jsx(po, { label: "Vélocité", value: o.velocity, min: -99, max: 99, unit: "", onChange: (h) => p({ velocity: h }) }),
      ),
    ],
  });
}
function I1({ channel: u, rowClass: s = "h-[19px] text-[12.5px]", showNumbers: f = !1 }) {
  const o = $e("selected", "selectedSlot", "selectSlot", "toggleBypass", "removeInsert");
  return c.jsx("div", {
    className: "flex w-full flex-col gap-[2px]",
    children: u.inserts.map((p, g) => {
      const h = o.selected === u.id && o.selectedSlot === g,
        m = p
          ? p.bypass
            ? "bg-[#3a3b40] text-zinc-500 line-through"
            : "bg-[#1561bd] hover:bg-[#1c74dd]"
          : "border border-dashed border-white/15 text-zinc-500 hover:bg-white/10";
      return c.jsxs(
        "div",
        {
          className: `group flex w-full shrink-0 items-center gap-[2px] rounded-[4px] ${s} ${h ? "outline outline-2 outline-amber-400" : ""}`,
          children: [
            p &&
              c.jsx("button", {
                "aria-label": `Bypass ${p.name} (${u.name})`,
                "aria-pressed": p.bypass,
                title: p.bypass ? "Réactiver" : "Contourner (bypass)",
                onClick: () => o.toggleBypass(u.id, g),
                className: `h-full w-[17px] shrink-0 rounded-l-[4px] text-[11px] ${p.bypass ? "bg-[#2b2c30] text-zinc-500" : "bg-[#0e4a94] text-sky-200"}`,
                children: "⏻",
              }),
            c.jsxs("button", {
              "aria-label": `${u.name}, insert ${g + 1} : ${p?.name ?? "libre"}`,
              "aria-pressed": h,
              title: p?.name ?? "Emplacement libre — choisir un plug-in dans la bibliothèque",
              onClick: () => {
                (o.selectSlot(u.id, g),
                  be.getState().mode !== "mix" &&
                    be.getState().notify(`Insert ${g + 1} ciblé — bibliothèque disponible en Mixage`));
              },
              onContextMenu: (v) => {
                (v.preventDefault(), o.removeInsert(u.id, g));
              },
              className: `h-full min-w-0 flex-1 truncate px-1 ${p ? "rounded-r-[4px]" : "rounded-[4px]"} ${m}`,
              children: [f && c.jsx("span", { className: "mr-1 opacity-60", children: g + 1 }), p?.name ?? "Insert libre"],
            }),
            p &&
              c.jsx("button", {
                "aria-label": `Retirer ${p.name} (${u.name})`,
                title: "Retirer",
                onClick: () => o.removeInsert(u.id, g),
                className:
                  "hidden h-full w-[15px] shrink-0 rounded bg-black/40 group-focus-within:block group-hover:block hover:bg-red-700",
                children: "×",
              }),
          ],
        },
        g,
      );
    }),
  });
}
function P1() {
  const u = $e("channel", "selected", "channels", "level", "update", "playing", "tick", "limiter", "regions"),
    s = u.channel(u.selected),
    f = s.send === "bus1" || s.output === "bus1";
  return c.jsxs("section", {
    "aria-label": "Piste",
    children: [
      c.jsxs("h3", { className: "mb-1.5 truncate text-[15px] font-semibold", children: ["Piste : ", s.name] }),
      c.jsx(I1, { channel: s, rowClass: "h-[22px] text-[13px]", showNumbers: !0 }),
      c.jsx("div", { className: "mt-2 flex flex-col gap-[3px]", children: c.jsx(W1, { channel: s }) }),
      c.jsxs("div", {
        className: "mt-1.5 flex items-center justify-center gap-1.5 text-[12.5px]",
        "aria-label": "Chemin du signal",
        children: [
          c.jsx("span", {
            className: `rounded px-2 py-0.5 ${f ? "bg-[#1668d9]" : "bg-[#3a3b40] text-zinc-500"}`,
            children: "Bus 1",
          }),
          c.jsx(Ro, { size: 14, className: f ? "text-sky-400" : "text-zinc-600" }),
          c.jsx("span", { className: "rounded bg-[#47484e] px-2 py-0.5", children: "Stereo Out" }),
        ],
      }),
      c.jsxs("div", {
        className: "mt-2 flex items-center justify-center gap-4",
        children: [
          c.jsx(xa, {
            label: `Panoramique ${s.name}`,
            value: s.pan,
            def: 0,
            size: 36,
            onChange: (o) => u.update(s.id, { pan: o }),
          }),
          c.jsxs("div", {
            className: "flex h-[24px] w-[92px] items-center justify-between rounded bg-[#121316] px-2 text-[14px]",
            children: [Qu(s.db), c.jsx(Eo, { level: u.level(s.id), className: "h-[18px] w-[8px]" })],
          }),
        ],
      }),
    ],
  });
}
function r2() {
  return c.jsxs("div", {
    style: U(14, 109, 250, 572),
    className: "no-scrollbar overflow-y-auto rounded-lg border border-white/10 bg-[#27282c] px-2.5 py-2",
    children: [c.jsx(F1, {}), c.jsx("div", { className: "my-2 h-px bg-black/60" }), c.jsx(P1, {})],
  });
}
function o2() {
  const u = $e("channel", "selectedTrack", "selected", "channels", "update"),
    s = u.channel(u.selected),
    f = (o, p, g) =>
      c.jsx("button", {
        "aria-label": `${o} ${s.name} (inspecteur)`,
        "aria-pressed": s[p],
        onClick: () => u.update(s.id, { [p]: !s[p] }),
        className: `h-[26px] w-[44px] rounded ${s[p] ? g : "bg-[#48494f]"}`,
        children: o,
      });
  return c.jsxs(vl, {
    x: 1627,
    y: 155,
    w: 411,
    h: 903,
    className: "no-scrollbar overflow-y-auto p-4",
    children: [
      c.jsx(F1, {}),
      c.jsx("div", { className: "my-3 h-px bg-white/10" }),
      c.jsx(P1, {}),
      c.jsxs("div", {
        className: "mt-3 flex items-center gap-3 text-[14px]",
        children: [
          c.jsx("span", { children: "Volume" }),
          c.jsx(hi, {
            label: `Volume ${s.name} (inspecteur)`,
            value: ((Math.max(-60, Math.min(6, s.db)) + 60) / 66) * 100,
            onChange: (o) => u.update(s.id, { db: Math.round(((o / 100) * 66 - 60) * 10) / 10 }),
            className: "flex-1",
          }),
        ],
      }),
      c.jsxs("div", {
        className: "mt-3 flex justify-center gap-4",
        children: [f("M", "mute", "bg-[#1683ff]"), f("S", "solo", "bg-[#d8b10c] text-black"), f("R", "arm", "bg-[#d5242b]")],
      }),
    ],
  });
}
function s2({ gr: u, w: s, h: f }) {
  const o = 42 - Math.min(20, u) * 4.2;
  return c.jsx("div", {
    title: `Réduction de gain : -${u.toFixed(1)} dB`,
    className: "relative shrink-0 overflow-hidden rounded-[3px] border-2 border-[#111]",
    style: {
      width: s,
      height: f,
      background: "radial-gradient(ellipse at 50% 100%,#ffe7a3,#f5b841 80%,#c98a1c)",
      boxShadow: "inset 0 1px 4px #0008",
    },
    children: c.jsxs("svg", {
      viewBox: "0 0 100 60",
      className: "h-full w-full",
      children: [
        c.jsx("path", { d: "M14 32 Q50 6 86 32", fill: "none", stroke: "#3b2a08", strokeWidth: "1" }),
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((p) =>
          c.jsx(
            "line",
            {
              x1: "50",
              y1: "10",
              x2: "50",
              y2: "17",
              stroke: p < 3 ? "#b91c1c" : "#3b2a08",
              strokeWidth: "1.2",
              transform: `rotate(${-42 + p * 10.5} 50 60)`,
            },
            p,
          ),
        ),
        c.jsx("text", { x: "10", y: "24", fontSize: "8", fill: "#3b2a08", children: "20" }),
        c.jsx("text", { x: "84", y: "24", fontSize: "8", fill: "#3b2a08", children: "0" }),
        c.jsx("text", {
          x: "50",
          y: "43",
          fontSize: "8",
          textAnchor: "middle",
          fill: "#3b2a08",
          fontWeight: "700",
          children: "RÉD. dB",
        }),
        c.jsx("line", {
          x1: "50",
          y1: "60",
          x2: "50",
          y2: "12",
          stroke: "#111",
          strokeWidth: "1.6",
          style: { transform: `rotate(${o}deg)`, transformOrigin: "50px 60px", transition: "transform .12s" },
        }),
        c.jsx("circle", { cx: "50", cy: "60", r: "7", fill: "#1c1917" }),
      ],
    }),
  });
}
const h1 = ({ s: u = 8 }) =>
  c.jsx("span", {
    className: "block rounded-full",
    style: {
      width: u,
      height: u,
      background:
        "linear-gradient(135deg,transparent 42%,#222 45% 55%,transparent 58%),radial-gradient(circle at 35% 30%,#fff,#777)",
    },
  });
function p1({ m: u, p: s, set: f, gr: o, large: p, onExpand: g }) {
  const h = u.id === "opto",
    m = p ? 64 : h ? 30 : u.id === "bus" ? 24 : 23,
    v = eg.map(([b, _, k]) =>
      c.jsxs(
        "div",
        {
          className: "flex flex-col items-center leading-none",
          style: { width: p ? 108 : 38, gap: p ? 8 : 1 },
          children: [
            c.jsx("span", { className: "uppercase tracking-tighter", style: { fontSize: p ? 14 : 8 }, children: _ }),
            c.jsx(xa, {
              variant: u.knob,
              size: m,
              label: `${u.name} — ${_}`,
              value: s[b],
              min: u.ranges[b][0],
              max: u.ranges[b][1],
              def: u.init[b],
              onChange: (D) => f({ [b]: D }),
            }),
            c.jsx("span", {
              className: "whitespace-nowrap tabular-nums opacity-80",
              style: { fontSize: p ? 15 : 9 },
              children: k(s[b]),
            }),
          ],
        },
        b,
      ),
    );
  return c.jsxs("div", {
    onClick: (b) => {
      g && !b.target.closest("button,[role=slider],[role=switch]") && g();
    },
    title: g ? `Ouvrir les réglages : ${u.name}` : void 0,
    className: `flex items-stretch overflow-hidden rounded-[5px] border border-black ${g ? "cursor-pointer hover:brightness-110" : ""}`,
    style: { height: p ? 220 : u.h, color: u.ink, background: u.face, boxShadow: "inset 0 1px 0 #fff3,0 2px 4px #0008" },
    children: [
      c.jsx(mo, { s: p ? 16 : void 0 }),
      c.jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col justify-center",
        children: [
          (h || p) &&
            c.jsxs("div", {
              className: "flex items-center justify-between px-2 leading-none",
              style: { fontSize: p ? 18 : 11 },
              children: [
                c.jsx("b", { className: "uppercase tracking-wide", children: u.name }),
                c.jsx("span", { className: "opacity-70", style: { fontSize: p ? 13 : 9 }, children: u.sub }),
              ],
            }),
          c.jsxs("div", {
            className: "flex items-center justify-between px-1.5",
            style: { marginTop: p ? 16 : h ? 6 : 0 },
            children: [
              c.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  c.jsx(m1, { on: s.on, color: "#4ade80", size: p ? 12 : 7 }),
                  c.jsx(g1, { big: p, on: s.on, label: `${u.name} : en service`, onClick: () => f({ on: !s.on }) }),
                  c.jsx("span", {
                    className: "uppercase",
                    style: { fontSize: p ? 12 : 7 },
                    children: s.on ? "Actif" : "Contourné",
                  }),
                ],
              }),
              c.jsx("div", { className: "flex items-center", children: v }),
              c.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  c.jsx(m1, { on: s.on && o > 6, size: p ? 12 : 7 }),
                  c.jsx(g1, { big: p, on: s.sw, label: `${u.swLabel[0]} / ${u.swLabel[1]}`, onClick: () => f({ sw: !s.sw }) }),
                  c.jsx("span", {
                    className: "whitespace-nowrap uppercase",
                    style: { fontSize: p ? 12 : 7 },
                    children: u.swLabel[s.sw ? 1 : 0],
                  }),
                ],
              }),
              c.jsx(s2, { gr: o, w: p ? 190 : h ? 76 : 68, h: p ? 118 : h ? 52 : 40 }),
            ],
          }),
          !h &&
            !p &&
            c.jsx("div", {
              className: "px-9 text-center text-[8px] font-bold uppercase leading-[9px] tracking-widest opacity-75",
              children: u.name,
            }),
          p &&
            c.jsxs("div", {
              className: "mt-2 text-center text-[14px] tabular-nums opacity-80",
              children: ["Réduction de gain : −", o.toFixed(1), " dB"],
            }),
        ],
      }),
      g &&
        c.jsx("button", {
          onClick: g,
          "aria-label": `Agrandir ${u.name}`,
          title: "Agrandir la façade",
          className: "flex shrink-0 text-black",
          children: c.jsx(mo, { children: c.jsx(Tg, { size: 11 }) }),
        }),
      p && c.jsx(mo, { s: 16 }),
    ],
  });
}
const f2 = So();
function d2() {
  const u = be((s) => s.toast);
  return (
    u &&
    c.jsx("div", {
      role: "status",
      style: { bottom: 24 },
      className:
        "fixed left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
      children: u,
    })
  );
}
function h2() {
  const u = $e("selectedTrack", "compression", "setCompressor", "meters"),
    s = u.compression[u.selectedTrack] ?? f2,
    [f, o] = P.useState(null),
    p = (h) => (m) => u.setCompressor(h, { ...(m.sw !== void 0 && ri[h].id === "fet" ? { ratio: m.sw ? 20 : 4 } : {}), ...m }),
    g = u.meters.gr.map((h) => Math.min(20, h));
  return (
    P.useEffect(() => {
      if (f === null) return;
      const h = (m) => m.key === "Escape" && o(null);
      return (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h));
    }, [f]),
    c.jsxs(c.Fragment, {
      children: [
        c.jsx("div", {
          className: "flex flex-col gap-[5px]",
          children: ri.map((h, m) => c.jsx(p1, { m: h, p: s[m], set: p(m), gr: g[m], onExpand: () => o(m) }, h.id)),
        }),
        f !== null &&
          Gm.createPortal(
            c.jsx("div", {
              className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3",
              onPointerDown: (h) => h.target === h.currentTarget && o(null),
              children: c.jsx("div", {
                className: "max-w-full overflow-auto",
                children: c.jsxs("div", {
                  style: { width: 1e3 },
                  children: [
                    c.jsxs("div", {
                      className: "mb-2 flex justify-between text-sm text-zinc-300",
                      children: [
                        c.jsx("span", {
                          children: "Glissez les boutons verticalement · double-clic pour réinitialiser · Échap pour fermer",
                        }),
                        c.jsx("button", { onClick: () => o(null), "aria-label": "Fermer", children: c.jsx(Vg, {}) }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "mb-2 flex justify-end gap-2 text-sm",
                      children: [
                        c.jsx("button", {
                          "aria-pressed": !s[f].on,
                          onClick: () => p(f)({ on: !s[f].on }),
                          className: `rounded-md border border-white/15 px-4 py-1.5 font-semibold ${s[f].on ? "bg-[#26272b] text-zinc-200" : "bg-amber-500 text-black"}`,
                          children: s[f].on ? "Bypass" : "Bypass activé",
                        }),
                        c.jsx("button", {
                          onClick: () => p(f)(ri[f].init),
                          className: "rounded-md border border-white/15 bg-[#26272b] px-4 py-1.5 text-zinc-200",
                          children: "Réinitialiser",
                        }),
                      ],
                    }),
                    c.jsx(p1, { large: !0, m: ri[f], p: s[f], set: p(f), gr: g[f] }),
                    c.jsx(d2, {}),
                  ],
                }),
              }),
            }),
            document.body,
          ),
      ],
    })
  );
}
const mo = ({ s: u, children: s }) =>
    c.jsxs("div", {
      className: "flex shrink-0 flex-col items-center justify-between rounded-[3px] py-1.5",
      style: { width: u ? 30 : 17, background: "linear-gradient(90deg,#8d8d93,#d4d4d8 45%,#77777d)" },
      children: [c.jsx(h1, { s: u }), s, c.jsx(h1, { s: u })],
    }),
  m1 = ({ on: u, color: s = "#ef4444", size: f = 7 }) =>
    c.jsx("span", {
      className: "block shrink-0 rounded-full",
      style: { width: f, height: f, background: u ? s : "#3f1d1d", boxShadow: u ? `0 0 6px 1px ${s}` : "none" },
    }),
  g1 = ({ on: u, onClick: s, label: f, big: o }) =>
    c.jsx("button", {
      role: "switch",
      "aria-checked": u,
      "aria-label": f,
      title: f,
      onClick: s,
      className: "relative shrink-0 rounded-full border border-black bg-[#0a0a0a]",
      style: { width: o ? 24 : 13, height: o ? 40 : 24 },
      children: c.jsx("span", {
        className: "absolute left-1/2 -translate-x-1/2 rounded-full transition-all",
        style: { width: o ? 18 : 9, height: o ? 20 : 12, top: u ? 1 : o ? 17 : 10, background: "linear-gradient(#fff,#8a8a90)" },
      }),
    });
function p2() {
  const u = $e(
      "meters",
      "seek",
      "setRecord",
      "setNote",
      "notes",
      "punchInOn",
      "punchIn",
      "punchOutOn",
      "punchOut",
      "punchGrid",
      "autoPunch",
      "recMode",
      "takeFolder",
      "countInBars",
      "setCycle",
      "cycle",
      "selectedTrack",
      "inputs",
      "setInput",
      "monitoring",
      "setMonitoring",
      "record",
      "recording",
    ),
    [s, f] = P.useState("insp"),
    o = { ...Uu, ...u.inputs[u.selectedTrack] },
    p = o.gain,
    g = (B) => u.setInput({ gain: B }),
    h = o.phantom,
    m = (B) => u.setInput({ phantom: B }),
    v = o.lowCut,
    b = (B) => u.setInput({ lowCut: B }),
    _ = o.antiNoise,
    k = (B) => u.setInput({ antiNoise: B }),
    D = o.polarityLink,
    L = (B) => u.setInput({ polarityLink: B }),
    ee = o.phaseInvert,
    Y = (B) => u.setInput({ phaseInvert: B }),
    Q = u.monitoring.enabled,
    We = (B) => u.setMonitoring({ enabled: B }),
    [Ie, ie] = P.useState(""),
    Ae = u.meters.input,
    Xe = _o(Ae),
    Ce = Pt - Ne,
    $ = Math.round(((u.punchIn - Ne) / Ce) * 100),
    Te = (B) => {
      const de = cg(Ne + (B / 100) * Ce, u.punchGrid),
        at = Math.min(de, Pt - dt);
      u.setRecord({ punchIn: at, ...(u.punchOut <= at && { punchOut: Math.min(Pt, at + dt) }) });
    },
    Le = () => {
      const B = ug(Ie);
      B === null || B <= u.punchIn ? ie(Hu(u.punchOut)) : u.setRecord({ punchOut: B });
    },
    xe = (B, de) => c.jsx("div", { style: U(1640, B, 384, 24), className: "flex items-center", children: de });
  return (
    P.useEffect(() => ie(Hu(u.punchOut)), [u.punchOut]),
    c.jsxs(c.Fragment, {
      children: [
        c.jsx("div", {
          style: U(1631, 119, 410, 27),
          className: "flex gap-1 text-[15px]",
          children: [
            ["insp", "Inspecteur Enregistrement", "w-[210px]"],
            ["mix", "Mixage", "w-[90px]"],
            ["marks", "Marqueurs", "w-[104px]"],
          ].map(([B, de, at]) =>
            c.jsx(
              "button",
              {
                "aria-pressed": s === B,
                onClick: () => f(B),
                className: `${at} rounded ${s === B ? "bg-[#14508f]" : "text-zinc-300"}`,
                children: de,
              },
              B,
            ),
          ),
        }),
        s === "mix"
          ? c.jsx(o2, {})
          : s === "marks"
            ? c.jsx(vl, {
                x: 1627,
                y: 155,
                w: 411,
                h: 903,
                className: "p-3",
                children: [
                  ["Intro", 428],
                  ["Couplet", 601],
                  ["Refrain", 892],
                  ["Pont", 1123],
                  ["Refrain final", 1365],
                ].map(([B, de]) =>
                  c.jsxs(
                    "button",
                    {
                      onClick: () => u.seek(de),
                      className: "mb-1 flex w-full justify-between rounded bg-white/5 px-3 py-2 text-[16px] hover:bg-white/10",
                      children: [
                        c.jsx("span", { children: B }),
                        c.jsxs("span", {
                          className: "text-zinc-400",
                          children: ["mesure ", Z1(de, Math.floor((de - 428) / dt) + 1)],
                        }),
                      ],
                    },
                    B,
                  ),
                ),
              })
            : c.jsxs(c.Fragment, {
                children: [
                  c.jsx(vl, { x: 1627, y: 155, w: 411, h: 318 }),
                  c.jsx(Uo, { style: U(1644, 164, 24, 26) }),
                  c.jsx("div", {
                    style: U(1685, 161, 200, 24),
                    className: "text-[16px] font-semibold",
                    children: "Entrée audio",
                  }),
                  c.jsx(yg, { style: U(1648, 197, 22, 22), className: "text-zinc-400" }),
                  c.jsx("div", {
                    style: U(1686, 190, 336, 30),
                    className: "text-[16px]",
                    children: c.jsx(It, {
                      value: o.device,
                      onChange: (B) => u.setInput({ device: B }),
                      label: "Entrée audio",
                      options: ["Interface audio — Entrée 1", "Interface audio — Entrée 2", "Micro intégré"],
                      className: "h-full w-full justify-center",
                    }),
                  }),
                  c.jsxs("div", {
                    style: U(1686, 227, 336, 27),
                    className: "flex items-center gap-2 text-[15px]",
                    children: [
                      c.jsx("span", { className: "ml-5", children: "Microphone :" }),
                      c.jsx(It, {
                        value: o.microphone,
                        onChange: (B) => u.setInput({ microphone: B }),
                        label: "Microphone",
                        options: ["Micro à condensateur", "Micro dynamique", "Micro à ruban"],
                        className: "h-full flex-1",
                      }),
                    ],
                  }),
                  c.jsx("div", { style: U(1627, 261, 411, 1), className: "bg-white/10" }),
                  c.jsxs("div", {
                    style: U(1643, 267, 96, 96),
                    className: "rounded-full",
                    children: [
                      c.jsxs("svg", {
                        viewBox: "0 0 100 100",
                        className: "absolute inset-0",
                        children: [
                          c.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#111",
                            strokeWidth: "8",
                            strokeDasharray: "212 283",
                            transform: "rotate(135 50 50)",
                          }),
                          c.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#2a8cff",
                            strokeWidth: "8",
                            strokeDasharray: `${(p / 70) * 212} 283`,
                            transform: "rotate(135 50 50)",
                          }),
                        ],
                      }),
                      c.jsx("div", {
                        className: "absolute left-[13px] top-[13px]",
                        children: c.jsx(xa, {
                          label: "Gain d'entrée",
                          min: 0,
                          max: 70,
                          def: 46,
                          value: p,
                          onChange: g,
                          size: 70,
                        }),
                      }),
                    ],
                  }),
                  c.jsxs("div", {
                    style: U(1633, 362, 116, 50),
                    className: "text-center text-[16px]",
                    children: [
                      c.jsxs("div", { className: "font-semibold", children: [p.toFixed(1), " dB"] }),
                      c.jsx("div", { className: "mt-1.5", children: "Gain d'entrée" }),
                    ],
                  }),
                  c.jsx("div", { style: U(1766, 261, 1, 162), className: "bg-white/10" }),
                  [
                    [275, "Alimentation Phantom 48V", h, m],
                    [314, "Filtre coupe-bas 80 Hz", v, b],
                    [393, "Filtre anti-bruit", _, k],
                  ].map(([B, de, at, Pe]) =>
                    c.jsxs(
                      "div",
                      {
                        style: U(1788, B, 236, 22),
                        className: "flex items-center justify-between text-[15px]",
                        children: [de, c.jsx(f1, { label: de, on: at, onChange: Pe })],
                      },
                      de,
                    ),
                  ),
                  c.jsxs("div", {
                    style: U(1788, 350, 236, 26),
                    className: "flex items-center text-[15px]",
                    children: [
                      "Polarité :",
                      c.jsx("button", {
                        "aria-pressed": D,
                        title: "Liaison",
                        onClick: () => L(!D),
                        className: `ml-4 flex h-6 w-[52px] items-center justify-center rounded-full ${D ? "bg-black/50" : "bg-white/5 text-zinc-500"}`,
                        children: c.jsx(Ro, { size: 15 }),
                      }),
                      c.jsx("button", {
                        "aria-pressed": ee,
                        title: "Inverser la phase",
                        onClick: () => Y(!ee),
                        className: `ml-auto mr-6 flex size-6 items-center justify-center rounded-full text-[18px] ${ee ? "bg-sky-600" : ""}`,
                        children: "Ø",
                      }),
                    ],
                  }),
                  c.jsx("div", { style: U(1766, 384, 272, 1), className: "bg-white/10" }),
                  c.jsx("div", { style: U(1627, 423, 411, 1), className: "bg-white/10" }),
                  c.jsx("span", {
                    style: U(1646, 442, 14, 14),
                    className: `rounded-full ${Ae > -1 ? "bg-red-500 shadow-[0_0_8px_#ef4444]" : Ae > -60 ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-zinc-600"}`,
                  }),
                  c.jsx("div", {
                    style: U(1670, 438, 296, 22),
                    className: "rounded bg-[#0b0c0e] p-1",
                    title: `Niveau d'entrée : ${Ae <= Gu ? "silence" : `${Ae.toFixed(1)} dBFS`}`,
                    children: c.jsx(oi, { level: Xe, className: "h-full w-full" }),
                  }),
                  c.jsxs("div", { style: U(1980, 439, 50, 20), className: "text-[15px]", children: [p.toFixed(0), " dB"] }),
                  c.jsx(vl, { x: 1627, y: 480, w: 411, h: 252 }),
                  c.jsxs("div", {
                    style: U(1643, 486, 385, 22),
                    className: "flex items-center gap-3 text-[16px]",
                    children: [
                      c.jsx(Y1, { size: 20 }),
                      c.jsx("b", { children: "Chaîne de compression" }),
                      c.jsx("span", { className: "ml-auto text-[14px] text-zinc-400", children: "3 modules" }),
                    ],
                  }),
                  c.jsx("div", { style: U(1628, 513, 409, 216), children: c.jsx(h2, {}) }),
                  c.jsx(vl, { x: 1627, y: 736, w: 411, h: 322 }),
                  c.jsx(No, { style: U(1640, 742, 22, 22) }),
                  c.jsx("div", { style: U(1674, 742, 200, 22), className: "text-[16px] font-semibold", children: "Monitoring" }),
                  c.jsx("div", {
                    style: U(1986, 743, 40, 20),
                    children: c.jsx(f1, { label: "Monitoring", on: Q, onChange: We }),
                  }),
                  c.jsx("div", { style: U(1627, 771, 411, 1), className: "bg-white/10" }),
                  c.jsxs("div", {
                    className: "text-[15px]",
                    children: [
                      xe(
                        775,
                        c.jsxs(nn, {
                          on: Q && u.monitoring.source === "Son direct",
                          onChange: (B) =>
                            u.setMonitoring({ source: B ? "Son direct" : "Avec effets", ...(B && { enabled: !0 }) }),
                          children: ["Écoute directe (sans effet)", Q ? "" : " — coupée"],
                        }),
                      ),
                      xe(
                        807,
                        c.jsxs(c.Fragment, {
                          children: [
                            c.jsx(nn, {
                              on: u.punchInOn,
                              onChange: (B) => u.setRecord({ punchInOn: B }),
                              children: "Punch in :",
                            }),
                            c.jsxs("div", {
                              className:
                                "ml-auto flex h-[22px] w-[206px] items-center gap-2 rounded border border-white/10 bg-[#1b1c20] px-2",
                              children: [
                                c.jsx(hi, {
                                  label: "Position punch in",
                                  value: $,
                                  onChange: Te,
                                  className: "w-[130px]",
                                  color: "#777",
                                }),
                                c.jsx("span", { className: "ml-auto whitespace-nowrap tabular-nums", children: Hu(u.punchIn) }),
                              ],
                            }),
                          ],
                        }),
                      ),
                      xe(
                        834,
                        c.jsxs(c.Fragment, {
                          children: [
                            c.jsx(nn, {
                              on: u.punchOutOn,
                              onChange: (B) => u.setRecord({ punchOutOn: B }),
                              children: "Punch out :",
                            }),
                            c.jsx("input", {
                              "aria-label": "Position punch out",
                              title: "mesure.temps.division",
                              value: Ie,
                              onChange: () => be.getState().soon(),
                              onBlur: Le,
                              onKeyDown: (B) => B.key === "Enter" && Le(),
                              className: "ml-auto h-[22px] w-[56px] rounded border border-white/10 bg-[#1b1c20] px-1.5",
                            }),
                            c.jsx(It, {
                              label: "Subdivision",
                              options: ["1 1", "1 2", "1 4"],
                              value: u.punchGrid,
                              onChange: (B) => u.setRecord({ punchGrid: B }),
                              className: "ml-1 h-[22px] w-[146px]",
                            }),
                          ],
                        }),
                      ),
                      xe(
                        861,
                        c.jsxs(c.Fragment, {
                          children: [
                            "Mode :",
                            c.jsx(It, {
                              label: "Mode",
                              options: ["Remplacer", "Superposer", "Fusionner"],
                              value: u.recMode,
                              onChange: (B) => u.setRecord({ recMode: B }),
                              className: "ml-auto h-[24px] w-[206px]",
                            }),
                          ],
                        }),
                      ),
                      xe(
                        891,
                        c.jsx(nn, { on: u.autoPunch, onChange: (B) => u.setRecord({ autoPunch: B }), children: "Auto Punch" }),
                      ),
                      xe(917, c.jsx(nn, { on: u.cycle, onChange: u.setCycle, children: "Enregistrement en boucle" })),
                      xe(
                        940,
                        c.jsx(nn, {
                          on: u.takeFolder,
                          onChange: (B) => u.setRecord({ takeFolder: B }),
                          children: "Créer un dossier de prises",
                        }),
                      ),
                      xe(
                        967,
                        c.jsxs(c.Fragment, {
                          children: [
                            c.jsx("span", { className: "whitespace-nowrap", children: "Compteur avant enregistrement :" }),
                            c.jsx(It, {
                              label: "Compteur avant",
                              options: ["2 mesures", "1 mesure", "4 mesures", "Aucun"],
                              value: u.countInBars === 0 ? "Aucun" : `${u.countInBars} mesure${u.countInBars > 1 ? "s" : ""}`,
                              onChange: (B) => u.setRecord({ countInBars: parseInt(B) || 0 }),
                              className: "ml-auto h-[23px] w-[114px]",
                            }),
                          ],
                        }),
                      ),
                      xe(
                        996,
                        c.jsxs(c.Fragment, {
                          children: [
                            "Notes :",
                            c.jsx("input", {
                              "aria-label": "Notes",
                              placeholder: "Ajouter une note…",
                              value: u.notes[u.selectedTrack] ?? "",
                              onChange: (B) => u.setNote(B.target.value),
                              className: "ml-auto h-[26px] w-[254px] rounded bg-[#1b1c20] px-2",
                            }),
                          ],
                        }),
                      ),
                    ],
                  }),
                  c.jsxs("button", {
                    onClick: u.record,
                    style: U(1767, 1033, 232, 23),
                    className: `flex items-center gap-4 rounded px-3 text-[15px] font-semibold ${u.recording ? "animate-pulse bg-red-600" : "bg-[#9c1c22] hover:bg-[#b9222a]"}`,
                    children: [
                      c.jsx("span", { className: `size-3 bg-white ${u.recording ? "" : "rounded-full"}` }),
                      u.recording ? "Arrêter" : "Enregistrer",
                    ],
                  }),
                ],
              }),
      ],
    })
  );
}
function m2() {
  const u = $e(
      "recording",
      "countIn",
      "head",
      "recordStart",
      "monitorVolume",
      "setMonitorVolume",
      "setListen",
      "listen",
      "monitoring",
      "setMonitoring",
    ),
    { enabled: s, reverb: f, delay: o, source: p } = u.monitoring,
    g = (m) => u.setMonitoring({ reverb: m }),
    h = (m) => u.setMonitoring({ delay: m });
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx(vl, { x: 12, y: 1068, w: 1422, h: 74 }),
      c.jsx(wg, { style: U(26, 1084, 36, 36), className: "text-[#2a8cff]", strokeWidth: 5 }),
      c.jsx("div", {
        style: U(78, 1090, 250, 22),
        className: `text-[16px] ${u.recording ? "text-red-400" : ""}`,
        children:
          u.countIn > 0
            ? `Décompte : ${Math.ceil(u.countIn)} temps…`
            : u.recording && u.recordStart > u.head
              ? `En attente du punch in (${Hu(u.recordStart)})`
              : u.recording
                ? "Enregistrement en cours…"
                : "Prêt pour l'enregistrement",
      }),
      c.jsx(No, { style: U(368, 1088, 30, 30) }),
      c.jsxs("div", {
        style: U(412, 1092, 220, 22),
        className: "flex items-center gap-1.5 text-[16px]",
        children: [
          s ? "Monitoring : Activé " : "Monitoring : Désactivé ",
          c.jsx("span", { className: `size-3 rounded-full ${s ? "bg-green-500" : "bg-zinc-600"}` }),
        ],
      }),
      c.jsx("div", { style: U(646, 1092, 260, 22), className: "text-[16px]", children: "Latence : 128 échantillons" }),
      c.jsx("button", { "aria-label": "Régler la latence", onClick: openLatency, style: U(636, 1074, 290, 60) }),
      c.jsx("div", {
        style: U(1122, 1093, 180, 20),
        children: c.jsx(hi, {
          label: "Volume d'écoute",
          value: u.monitorVolume,
          onChange: u.setMonitorVolume,
          className: "w-full",
        }),
      }),
      c.jsx("button", {
        "aria-label": "Couper l'écoute",
        onClick: () => u.setListen(!u.listen),
        style: U(1324, 1090, 30, 26),
        children: u.listen ? c.jsx(G1, {}) : c.jsx(X1, { className: "text-red-400" }),
      }),
      c.jsx(vl, { x: 1440, y: 1068, w: 600, h: 78 }),
      c.jsx("div", {
        style: U(1455, 1087, 48, 48),
        className: "flex items-center justify-center rounded-full bg-black/40 text-[#2a8cff]",
        children: c.jsx(No, { size: 34, strokeWidth: 2.6 }),
      }),
      c.jsx("div", {
        style: U(1522, 1074, 320, 20),
        className: "text-[15px] font-bold text-[#2a8cff]",
        children: "ÉCOUTE CASQUE — NON IMPRIMÉE",
      }),
      [
        [1099, "Réverb", f, g],
        [1122, "Delay", o, h],
      ].map(([m, v, b, _]) =>
        c.jsxs(
          "div",
          {
            style: U(1522, m, 336, 20),
            title: p === "Son direct" ? "Inactif en « Son direct »" : void 0,
            className: `flex items-center text-[15px] ${p === "Son direct" ? "opacity-50" : ""}`,
            children: [
              c.jsxs("span", { className: "w-[60px]", children: [v, " :"] }),
              c.jsxs("span", { className: "w-[40px] text-right", children: [b, " %"] }),
              c.jsx(hi, { label: v, value: b, onChange: _, className: "ml-2 flex-1" }),
            ],
          },
          v,
        ),
      ),
      c.jsx("div", {
        style: U(1880, 1112, 142, 27),
        className: "text-[15px]",
        children: c.jsx(It, {
          value: p,
          onChange: (m) => u.setMonitoring({ source: m }),
          label: "Source casque",
          options: ["Son direct", "Avec effets"],
          className: "h-full w-full",
        }),
      }),
    ],
  });
}
function g2() {
  const u = $e("channels", "update", "notify", "addTrack");
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx(vl, { x: 10, y: 111, w: 1604, h: 612, className: "!bg-[#1f2024]" }),
      c.jsx("div", {
        style: U(18, 121, 90, 28),
        className: "z-20 text-[16px]",
        children: c.jsx(Lt, {
          label: "Édition",
          className: "btn h-[28px] edit-hit",
          onOpen: () => openSheet({ type: "edit" }),
          items: [
            ["Tout désarmer", () => u.channels.forEach((s) => u.update(s.id, { arm: !1 }))],
            ["Réactiver toutes les pistes", () => u.channels.forEach((s) => u.update(s.id, { mute: !1, solo: !1 }))],
          ],
        }),
      }),
      c.jsx(Q1, { x: 120, y: 115, w: 422 }),
      c.jsxs("div", {
        style: U(1090, 121, 520, 29),
        className: "flex items-center justify-end gap-2 text-[15px]",
        children: [
          "Magnétisme : ",
          c.jsx(It, { label: "Magnétisme", options: ["Intelligent", "Absolu", "Désactivé"], className: "h-full w-[136px]" }),
          c.jsx("span", { className: "ml-2", children: "Grille :" }),
          " ",
          c.jsx(It, { label: "Grille", options: ["Mesures", "Temps", "Secondes"], className: "h-full w-[122px]" }),
          c.jsx("button", {
            "aria-label": "Rechercher une piste",
            onClick: () => u.notify("Bientôt"),
            className: "ml-1 flex h-full w-[38px] items-center justify-center rounded-md border border-white/10",
            children: c.jsx(q1, { size: 18 }),
          }),
        ],
      }),
      c.jsx("div", {
        style: U(22, 165, 260, 28),
        className: "z-20 flex items-center text-[16px]",
        children: c.jsxs(Lt, {
          label: "Ajouter une piste",
          items: [
            ["Piste vocale", () => u.addTrack("mic")],
            ["Piste audio", () => u.addTrack("note")],
            ["Importer un beat", () => be.getState().importFile("instr")],
            ["Importer une voix", () => be.getState().importFile("lead")],
          ],
          children: [c.jsx(_g, { size: 20 }), " Ajouter une piste"],
        }),
      }),
      c.jsx(K1, {}),
      c.jsx(c2, {}),
      c.jsx(p2, {}),
      c.jsx(m2, {}),
    ],
  });
}
const b2 = (u) => Math.max(0, Math.min(1, u >= -20 ? 0.2 + ((u + 20) / 26) * 0.8 : ((u + 60) / 40) * 0.2)),
  x2 = (u) => (u >= 0.2 ? ((u - 0.2) / 0.8) * 26 - 20 : (u / 0.2) * 40 - 60);
function v2({ channel: u, locked: s, onChange: f }) {
  const o = P.useRef(!1),
    p = (h) => !s && f(Math.round(Math.max(-60, Math.min(6, h)) * 10) / 10),
    g = (h) => {
      if (!o.current) return;
      const m = h.currentTarget.getBoundingClientRect();
      p(x2(Math.max(0, Math.min(1, 1 - (h.clientY - m.top) / m.height))));
    };
  return c.jsxs("div", {
    role: "slider",
    tabIndex: 0,
    "aria-label": `Volume ${u.name}`,
    "aria-valuemin": -60,
    "aria-valuemax": 6,
    "aria-valuenow": u.db,
    "aria-disabled": s,
    onPointerDown: (h) => {
      ((o.current = !0), h.currentTarget.setPointerCapture(h.pointerId), g(h));
    },
    onPointerMove: g,
    onPointerUp: () => (o.current = !1),
    onPointerCancel: () => (o.current = !1),
    onDoubleClick: () => p(0),
    onKeyDown: (h) => {
      (h.key === "ArrowUp" || h.key === "ArrowDown") && (h.preventDefault(), p(u.db + (h.key === "ArrowUp" ? 0.5 : -0.5)));
    },
    className: `relative h-full w-[30px] touch-none outline-none focus-visible:ring-1 focus-visible:ring-sky-400 ${s ? "cursor-not-allowed opacity-50" : "cursor-ns-resize"}`,
    children: [
      c.jsx("div", { className: "absolute inset-y-0 left-[13px] w-[4px] rounded bg-[#111]" }),
      c.jsx("div", {
        className: "absolute left-[2px] h-[30px] w-[26px] rounded-[4px] border border-black/50 shadow-lg",
        style: {
          bottom: `calc(${b2(u.db)} * (100% - 30px))`,
          background: "linear-gradient(#e6e6e9,#9a9aa0 45%,#222 47% 53%,#d0d0d4 55%,#8b8b91)",
        },
      }),
    ],
  });
}
const y2 = ["6", "0", "3", "6", "10", "15", "20", "30", "40", "∞"];
function w2({ channel: u, locked: s }) {
  const f = $e("selected", "level", "setSelected", "update", "channels", "playing", "tick", "limiter", "regions"),
    o = f.selected === u.id,
    p = Ho(u),
    g = (v) => f.update(u.id, v),
    h = (v, b, _) =>
      c.jsx("button", {
        "aria-label": `${v} ${u.name}`,
        "aria-pressed": u[b],
        onClick: () => g({ [b]: !u[b] }),
        className: `h-[22px] w-[36px] rounded text-[14px] ${u[b] ? _ : "bg-[#48494f] hover:bg-[#5a5b62]"}`,
        children: v,
      }),
    m = fi[(fi.indexOf(u.auto) + 1) % fi.length];
  return c.jsxs("div", {
    "data-channel": u.id,
    onPointerDownCapture: () => f.setSelected(u.id),
    className: `flex h-full w-full flex-col items-center rounded-md border pt-1 ${o ? "border-sky-500/70 bg-[#3a3c42]" : "border-black/40 bg-[#303135]"}`,
    children: [
      c.jsx("div", { className: "w-[156px]", children: c.jsx(I1, { channel: u }) }),
      c.jsxs("div", {
        className: "mt-1.5 flex w-[164px] gap-1 text-[11.5px]",
        children: [
          c.jsx(on, {
            label: `Bus ${u.name}`,
            value: u.send,
            options: p.sends,
            disabled: p.sendLocked,
            onChange: (v) => g({ send: v }),
            className: "h-[22px] w-[64px] !px-0",
          }),
          c.jsx(on, {
            label: `Sortie ${u.name}`,
            value: u.output,
            options: p.outputs,
            disabled: p.outputLocked,
            onChange: (v) => g({ output: v }),
            className: "h-[22px] flex-1 !px-0",
          }),
        ],
      }),
      c.jsx("button", {
        "aria-label": `Automation ${u.name} : ${u.auto}`,
        title: `Automation : ${u.auto} — cliquer pour passer à ${m}`,
        onClick: () => g({ auto: m }),
        className: `mt-1 h-[20px] w-[156px] shrink-0 rounded text-[12.5px] ${$1(u.auto)}`,
        children: u.auto,
      }),
      c.jsxs("div", {
        className: "mt-1 flex h-[38px] w-[156px] items-center justify-between",
        children: [
          c.jsx(xa, { label: `Panoramique ${u.name}`, value: u.pan, def: 0, size: 34, onChange: (v) => g({ pan: v }) }),
          c.jsx("div", {
            className: "h-[22px] w-[90px] rounded bg-[#141518] text-center text-[14px] leading-[22px] tabular-nums",
            children: Qu(u.db),
          }),
        ],
      }),
      c.jsxs("div", {
        className: "mt-1 flex min-h-0 flex-1 justify-center gap-3 py-0.5",
        children: [
          c.jsx(v2, { channel: u, locked: s, onChange: (v) => g({ db: v }) }),
          c.jsx("div", {
            className: "flex w-[18px] flex-col justify-between text-right text-[9px] leading-none text-zinc-400",
            children: y2.map((v, b) => c.jsx("span", { children: v }, b)),
          }),
          c.jsxs("div", {
            className: "flex gap-[2px] rounded-sm bg-black p-[1px]",
            children: [
              c.jsx(Eo, { level: f.level(u.id), className: "w-[10px]" }),
              c.jsx(Eo, { level: f.level(u.id, 2), className: "w-[10px]" }),
            ],
          }),
        ],
      }),
      c.jsxs("div", {
        className: "my-1.5 flex w-[124px] justify-between",
        children: [h("M", "mute", "bg-[#1683ff]"), h("S", "solo", "bg-[#d8b10c] text-black"), h("R", "arm", "bg-[#d5242b]")],
      }),
      c.jsx("div", {
        style: { background: u.color },
        className: "h-[32px] w-full shrink-0 truncate rounded-b-[5px] px-1 text-center text-[15px] leading-[32px]",
        children: u.name,
      }),
    ],
  });
}
function S2() {
  const u = $e("limiter", "setLimiter", "channels", "playing", "tick", "setSelected", "level"),
    { on: s, ceiling: f, gain: o, release: p } = u.limiter,
    { reduction: g } = Mo(u.channels, u.limiter),
    h = u.level("master") > 0,
    m = s && h ? Math.max(0, g) : 0,
    v = (b, _, k, D, L, ee, Y) =>
      c.jsxs("div", {
        className: "flex flex-col items-center",
        children: [
          c.jsx(xa, {
            label: b,
            value: _,
            min: k,
            max: D,
            def: L,
            size: 46,
            onChange: (Q) => u.setLimiter({ [ee]: Math.round(Q * 10) / 10 }),
          }),
          c.jsx("span", { className: "mt-0.5 text-[12px] text-zinc-400", children: Y }),
          c.jsx("span", { className: "text-[13px] tabular-nums", children: Qu(_) }),
        ],
      });
  return c.jsxs("section", {
    "aria-label": "Limiteur Master",
    style: U(1917, 725, 120, 414),
    className: "flex flex-col items-center gap-1.5 rounded-md bg-[#303135] py-2",
    children: [
      c.jsx("h3", { className: "text-[14px] font-semibold", children: "Limiteur Master" }),
      c.jsx("button", {
        "aria-pressed": s,
        "aria-label": "Activer le limiteur",
        onClick: () => u.setLimiter({ on: !s }),
        className: `w-[96px] rounded text-[13px] ${s ? "bg-[#1668d9]" : "bg-[#48494f]"}`,
        children: s ? "Actif" : "Bypass",
      }),
      c.jsxs("div", {
        className: `flex flex-col items-center gap-1.5 ${s ? "" : "opacity-45"}`,
        children: [
          v("Plafond du limiteur", f, -12, 0, -0.3, "ceiling", "Plafond"),
          v("Gain du limiteur", o, 0, 12, 0, "gain", "Gain"),
          c.jsx(on, {
            label: "Relâchement du limiteur",
            value: p,
            options: ["50 ms", "200 ms", "500 ms", "1 s"],
            onChange: (b) => u.setLimiter({ release: b }),
            className: "h-[22px] w-[96px] text-[13px]",
          }),
          c.jsx("svg", {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "h-[54px] w-[96px] rounded bg-[#0c2139]",
            children: c.jsx("path", {
              d: `M0 100 L${100 + f * 6 - o * 4} ${-f * 6} H100`,
              fill: "none",
              stroke: "#4aa8ff",
              strokeWidth: "2",
            }),
          }),
          c.jsxs("div", {
            className: "w-[96px] text-[12px]",
            children: [
              c.jsxs("div", {
                className: "flex justify-between",
                children: [
                  c.jsx("span", { children: "GR" }),
                  c.jsxs("span", {
                    "data-testid": "gr",
                    className: "tabular-nums",
                    children: [m >= 0.05 ? "-" : "", m.toFixed(1).replace(".", ","), " dB"],
                  }),
                ],
              }),
              c.jsx("div", {
                className: "h-[6px] rounded bg-black",
                children: c.jsx("div", {
                  className: "ml-auto h-full rounded bg-amber-500",
                  style: { width: `${Math.min(100, (m / 12) * 100)}%` },
                }),
              }),
            ],
          }),
        ],
      }),
      c.jsx("button", {
        onClick: () => u.setSelected("master"),
        className: "mt-auto w-[96px] rounded bg-[#48494f] text-[13px]",
        children: "Voir Master",
      }),
    ],
  });
}
const go = ["lead", "double", "adlib", "back", "instr", "fx", "delay", "reverb", "master", "stereo"],
  b1 = 173.5;
function j2() {
  const u = $e("channel", "channels", "selected", "update", "setSelected", "notify"),
    [s, f] = P.useState("Pistes"),
    [o, p] = P.useState(!1),
    [g, h] = P.useState(!1),
    m = u.channel(u.selected),
    v = u.channel("stereo"),
    b = Ho(m),
    _ = u.channels.map((Y) => Y.id).filter((Y) => !go.includes(Y) && Y !== "comp"),
    k = [...go.slice(0, 5), ..._, ...go.slice(5)],
    D =
      s === "Simple"
        ? [...new Set([u.selected, "master", "stereo"])]
        : s === "Tout"
          ? [k[0], "comp", ...k.slice(1)]
          : k.includes(u.selected)
            ? k
            : [...k.slice(0, 1), u.selected, ...k.slice(1)],
    L = (Y) => () => u.channels.forEach((Q) => u.update(Q.id, Y)),
    ee = (Y, Q) => () => u.update(m.id, { [Y]: Q });
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx("div", { style: U(14, 686, 2026, 460), className: "rounded-lg border border-white/10 bg-[#242529]" }),
      c.jsx("div", { style: U(16, 687, 2022, 32), className: "border-b border-black/50 bg-[#2c2d31]" }),
      c.jsx("button", {
        "aria-label": "Épingler les sorties",
        title: "Garder Master et Stereo Out visibles",
        "aria-pressed": o,
        onClick: () => p(!o),
        style: U(28, 691, 22, 24),
        className: o ? "text-sky-400" : "",
        children: c.jsx(Cg, { size: 16 }),
      }),
      c.jsx("button", {
        "aria-label": "Verrouiller les faders",
        title: "Verrouiller les faders",
        "aria-pressed": g,
        onClick: () => h(!g),
        style: U(55, 691, 22, 24),
        className: g ? "text-amber-400" : "",
        children: c.jsx(Ag, { size: 16 }),
      }),
      c.jsxs("div", {
        style: U(93, 689, 420, 26),
        className: "z-30 flex gap-7 text-[16px]",
        children: [
          c.jsx(Lt, {
            label: "Édition",
            items: [
              ["Réinitialiser les panoramiques", L({ pan: 0 })],
              ["Désactiver tous les solos", L({ solo: !1 })],
            ],
          }),
          c.jsx(Lt, { label: "Options", items: [["Réactiver toutes les pistes", L({ mute: !1 })], ["Créer un bus"]] }),
          c.jsx(Lt, {
            label: "Présentation",
            items: [
              ["Vue simple", () => f("Simple")],
              ["Vue pistes", () => f("Pistes")],
              ["Vue complète", () => f("Tout")],
            ],
          }),
        ],
      }),
      c.jsx("div", {
        style: U(892, 688, 270, 28),
        className: "flex rounded-md bg-[#1b1c20] text-[16px]",
        children: ["Simple", "Pistes", "Tout"].map((Y) =>
          c.jsx(
            "button",
            {
              "aria-pressed": s === Y,
              onClick: () => f(Y),
              className: `w-[90px] rounded-md ${s === Y ? "bg-[#1673f0]" : ""}`,
              children: Y,
            },
            Y,
          ),
        ),
      }),
      c.jsxs("div", {
        style: U(1190, 689, 840, 26),
        className: "z-30 flex items-center justify-end gap-3 text-[15px]",
        children: [
          c.jsx("span", { className: "min-w-0 truncate text-zinc-400", children: m.name }),
          c.jsx("span", { className: "whitespace-nowrap", children: "Assignations :" }),
          c.jsx(Lt, {
            label: `Bus : ${k1.find(([Y]) => Y === m.send)[1]}`,
            className: "btn",
            items: b.sendLocked ? [["Aucun envoi sur une sortie", () => {}]] : b.sends.map(([Y, Q]) => [Q, ee("send", Y)]),
          }),
          c.jsx(Lt, {
            label: `Sortie : ${m.id === "stereo" ? "Matérielle" : C1.find(([Y]) => Y === m.output)[1]}`,
            className: "btn",
            items: b.outputLocked ? [["Sortie fixe", () => {}]] : b.outputs.map(([Y, Q]) => [Q, ee("output", Y)]),
          }),
          c.jsx(Lt, {
            label: `Automation : ${m.auto}`,
            className: `btn ${$1(m.auto)}`,
            items: fi.map((Y) => [Y, ee("auto", Y)]),
          }),
        ],
      }),
      c.jsxs("div", {
        style: U(20, 725, 155, 414),
        className: "rounded-md bg-[#303135] p-1.5",
        children: [
          c.jsx("div", { className: "mb-1 truncate text-center text-[14px] font-semibold", children: m.name }),
          c.jsx("div", {
            className:
              "flex flex-col gap-1 [&_label]:h-auto [&_label]:flex-col [&_label]:items-stretch [&_label]:gap-0 [&_select]:w-full",
            children: c.jsx(W1, { channel: m }),
          }),
          c.jsxs("div", {
            className: "mt-6 flex flex-col items-center gap-1 text-[13px]",
            children: [
              c.jsx("span", { children: "Stereo Out" }),
              c.jsx(xa, {
                label: "Niveau de sortie stéréo",
                min: -60,
                max: 6,
                def: 0,
                value: v.db,
                size: 52,
                onChange: (Y) => u.update("stereo", { db: Math.round(Y * 10) / 10 }),
              }),
              c.jsx("span", { className: "tabular-nums", children: Qu(v.db) }),
            ],
          }),
        ],
      }),
      c.jsx("div", {
        style: U(178, 725, 1736, 414),
        className: "overflow-x-auto overflow-y-hidden [scrollbar-width:thin]",
        children: c.jsx("div", {
          className: "flex h-full w-max min-w-full",
          children: D.map((Y) => {
            const Q = o && (Y === "master" || Y === "stereo");
            return c.jsx(
              "div",
              {
                style: { width: b1, right: Q ? (Y === "stereo" ? 0 : b1) : void 0 },
                className: `h-full shrink-0 px-px ${Q ? "sticky z-10 bg-[#242529]" : ""}`,
                children: c.jsx(w2, { channel: u.channel(Y), locked: g }),
              },
              Y,
            );
          }),
        }),
      }),
      c.jsx(S2, {}),
    ],
  });
}
const lt = (u, s = "#4aa8ff", f = 2.5) => c.jsx("path", { d: u, fill: "none", stroke: s, strokeWidth: f }),
  Du = (u, s) =>
    u.map((f, o) =>
      c.jsx("rect", { x: 7 + o * 10, y: 60 - f, width: "7", height: f, fill: s, opacity: 0.55 + (o % 3) * 0.2 }, o),
    ),
  bo = (u) =>
    c.jsxs(c.Fragment, {
      children: [
        c.jsx("circle", {
          cx: "40",
          cy: "32",
          r: "20",
          fill: "#3c3f46",
          stroke: u,
          strokeWidth: "4",
          strokeDasharray: "95 126",
          transform: "rotate(135 40 32)",
        }),
        lt("M40 32V15", "#fff", 3),
      ],
    }),
  x1 = (u) =>
    [0, 1, 2, 3].map((s) => c.jsx("circle", { cx: 20 + s * 15, cy: "32", r: 15 - s * 3, fill: u, opacity: 1 - s * 0.22 }, s)),
  M2 = [
    "Tout",
    "Dynamique",
    "E/S",
    "Modulation",
    "Réverbération",
    "Delay",
    "Distorsion",
    "Filtre",
    "Imagerie stéréo",
    "Utilitaires",
    "Unités audio",
  ],
  Re = (u, s, f) => ({ name: u, cat: s, art: f }),
  z2 = [
    Re("Compresseur", "Dynamique", bo("#4aa8ff")),
    Re("Dé-esseur", "Dynamique", lt("M5 32h12l4-8 4 18 5-26 5 30 5-22 5 14 4-9 5 3h21")),
    Re("Limiteur", "Dynamique", lt("M6 58L42 20H74", "#f59e0b")),
    Re("Porte de bruit", "Dynamique", lt("M6 56H30V16H58V56H74", "#4ade80")),
    Re("Maximiseur", "Dynamique", Du([40, 48, 52, 52, 52, 48, 52], "#f59e0b")),
    Re("Gain", "E/S", bo("#a3e635")),
    Re("Module d'entrée/sortie", "E/S", lt("M8 22H58l-9-9M72 42H22l9 9", "#9fd0ff", 3)),
    Re(
      "Chorus",
      "Modulation",
      c.jsxs(c.Fragment, {
        children: [lt("M5 28q9-18 18 0t18 0 18 0 16 0", "#c084fc"), lt("M5 40q9-18 18 0t18 0 18 0 16 0", "#f0abfc", 1.5)],
      }),
    ),
    Re("Flanger", "Modulation", lt("M5 32q5-24 10 0t12 0 14 0 16 0 18 0", "#c084fc")),
    Re("Correction tonale", "Modulation", lt("M10 48H28V36H44V24H60V16H72", "#2a8cff", 4)),
    Re("Réverbération", "Réverbération", Du([30, 46, 38, 52, 26, 40, 20], "#2a8cff")),
    Re("Réverbération à plaque", "Réverbération", Du([52, 44, 37, 30, 23, 17, 12], "#22d3ee")),
    Re("Delay écho", "Delay", x1("#f472b6")),
    Re("Delay stéréo", "Delay", x1("#fb7185")),
    Re("Saturation", "Distorsion", lt("M6 56C30 56 30 12 48 12H74", "#fb923c", 3)),
    Re("Distorsion", "Distorsion", lt("M5 32L14 14H28L34 50H48L54 14H68L75 32", "#ef4444")),
    Re(
      "Égaliseur de canal",
      "Filtre",
      c.jsxs(c.Fragment, {
        children: [lt("M5 32H75M27 6V58M53 6V58", "#ffffff20", 1), lt("M5 55C20 50 22 22 40 20S60 18 75 14", "#9fd0ff")],
      }),
    ),
    Re("Filtre passe-haut", "Filtre", lt("M8 58C18 30 24 20 40 20H74", "#4ade80", 3)),
    Re("Élargisseur stéréo", "Imagerie stéréo", lt("M36 14L12 32l24 18M44 14l24 18-24 18", "#2dd4bf", 3)),
    Re("Analyseur de spectre", "Utilitaires", Du([18, 34, 50, 42, 30, 22, 14], "#4ade80")),
    Re(
      "Accordeur",
      "Utilitaires",
      c.jsxs(c.Fragment, { children: [lt("M14 48A28 28 0 0 1 66 48", "#9fd0ff"), lt("M40 50L46 20", "#4ade80", 3)] }),
    ),
    Re("Instrument audio générique", "Unités audio", lt("M12 16h56v32H12zM24 16v18M36 16v18M52 16v18", "#d4d4d8", 2)),
    Re("Finalisation", "Unités audio", bo("#f472b6")),
  ],
  v1 = (u) => u.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function N2() {
  const u = $e("assignPlugin", "toggleBypass", "removeInsert", "channel", "selected", "selectedSlot", "channels"),
    [s, f] = P.useState(""),
    [o, p] = P.useState("Tout"),
    g = u.channel(u.selected),
    h = g.inserts[u.selectedSlot],
    m = z2.filter((b) => (o === "Tout" || b.cat === o) && v1(b.name).includes(v1(s.trim()))),
    v = "h-[22px] rounded px-2 text-[13px] disabled:opacity-35";
  return c.jsxs("div", {
    style: U(1668, 109, 372, 572),
    className: "flex flex-col rounded-lg border border-white/10 bg-[#27282c] p-2",
    children: [
      c.jsx("h2", { className: "px-1 text-[16px] font-semibold", children: "Bibliothèque de plug-ins" }),
      c.jsxs("div", {
        className: "mt-1 flex items-center gap-2 rounded-md border border-amber-400/40 bg-[#1b1c20] px-2 py-1",
        children: [
          c.jsxs("div", {
            className: "min-w-0 flex-1 text-[13px] leading-4",
            children: [
              c.jsxs("div", {
                className: "truncate text-amber-300",
                children: ["Cible : ", g.name, " · insert ", u.selectedSlot + 1],
              }),
              c.jsx("div", {
                className: "truncate text-zinc-400",
                children: h ? `${h.name}${h.bypass ? " (contourné)" : ""}` : "Emplacement libre",
              }),
            ],
          }),
          c.jsx("button", {
            disabled: !h,
            "aria-pressed": !!h?.bypass,
            onClick: () => u.toggleBypass(g.id, u.selectedSlot),
            className: `${v} ${h?.bypass ? "bg-amber-600" : "bg-[#47484e]"}`,
            children: "Bypass",
          }),
          c.jsx("button", {
            disabled: !h,
            onClick: () => u.removeInsert(g.id, u.selectedSlot),
            className: `${v} bg-[#47484e]`,
            children: "Retirer",
          }),
        ],
      }),
      c.jsxs("div", {
        className: "mt-1.5 flex h-[31px] shrink-0 items-center gap-2 rounded-md bg-[#1b1c20] px-2",
        children: [
          c.jsx(q1, { size: 17, className: "text-zinc-400" }),
          c.jsx("input", {
            "aria-label": "Rechercher des plug-ins",
            placeholder: "Rechercher des plug-ins",
            value: s,
            onChange: (b) => f(b.target.value),
            className: "w-full bg-transparent text-[15px] outline-none",
          }),
          s &&
            c.jsx("button", {
              "aria-label": "Effacer la recherche",
              onClick: () => f(""),
              className: "text-zinc-400",
              children: "×",
            }),
        ],
      }),
      c.jsxs("div", {
        className: "mt-2 flex min-h-0 flex-1 gap-2",
        children: [
          c.jsx("div", {
            className: "w-[130px] shrink-0 border-r border-white/10 pr-1 text-[14px]",
            children: M2.map((b) =>
              c.jsx(
                "button",
                {
                  "aria-pressed": o === b,
                  onClick: () => p(b),
                  className: `block h-[27px] w-full truncate rounded px-2 text-left ${o === b ? "bg-[#1668d9]" : "hover:bg-white/10"}`,
                  children: b,
                },
                b,
              ),
            ),
          }),
          c.jsxs("div", {
            className: "grid flex-1 grid-cols-2 content-start gap-x-2 gap-y-2.5 overflow-y-auto [scrollbar-width:thin]",
            children: [
              m.map((b) => {
                const _ = h?.name === b.name;
                return c.jsxs(
                  "button",
                  {
                    onClick: () => u.assignPlugin(b.name),
                    title: `Assigner à « ${g.name} », insert ${u.selectedSlot + 1}`,
                    className: "group flex flex-col items-center",
                    children: [
                      c.jsx("svg", {
                        viewBox: "0 0 80 64",
                        className: `h-[62px] w-[80px] rounded-md border bg-[#15171c] group-hover:border-sky-400 ${_ ? "border-amber-400" : "border-white/15"}`,
                        children: b.art,
                      }),
                      c.jsx("span", { className: "mt-1 text-center text-[12.5px] leading-[14px]", children: b.name }),
                    ],
                  },
                  b.name,
                );
              }),
              !m.length &&
                c.jsx("div", {
                  className: "col-span-2 mt-4 text-center text-[14px] text-zinc-400",
                  children: "Aucun plug-in dans cette sélection",
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function E2() {
  return c.jsxs(c.Fragment, {
    children: [
      c.jsx("div", { style: U(268, 108, 1392, 573), className: "rounded-lg border border-white/10 bg-[#1f2024]" }),
      c.jsx(Q1, { x: 272, y: 109, w: 362 }),
      c.jsx(K1, {}),
      c.jsx(r2, {}),
      c.jsx(N2, {}),
      c.jsx(j2, {}),
    ],
  });
}
const xo = 2048,
  vo = 1152;
function A2() {
  const u = be((g) => g.mode),
    s = be((g) => g.toast),
    [f, o] = P.useState({ w: window.innerWidth, h: window.innerHeight });
  (bg(),
    P.useEffect(() => {
      const g = () => o({ w: window.innerWidth, h: window.innerHeight });
      return (window.addEventListener("resize", g), () => window.removeEventListener("resize", g));
    }, []));
  const p = Math.min(f.w / xo, f.h / vo);
  return (
    (L1.current = p),
    c.jsx("div", {
      className: "fixed inset-0 overflow-hidden bg-black",
      children: c.jsxs("main", {
        className: "absolute select-none overflow-hidden bg-[#17181b] text-zinc-100",
        style: {
          width: xo,
          height: vo,
          transformOrigin: "0 0",
          transform: `translate(${(f.w - xo * p) / 2}px, ${(f.h - vo * p) / 2}px) scale(${p})`,
        },
        children: [
          c.jsx(Fg, {}),
          c.jsx("div", { hidden: u !== "rec", children: c.jsx(g2, {}) }),
          c.jsx("div", { hidden: u !== "mix", children: c.jsx(E2, {}) }),
          s &&
            c.jsx("div", {
              role: "status",
              className:
                "absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
              children: s,
            }),
        ],
      }),
    })
  );
}
export { be as useStudio, A2 as StudioScreen };
