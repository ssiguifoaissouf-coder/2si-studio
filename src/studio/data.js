
export const BPM = 105;

export const da = 4;

export const Vm = 4;

export const TL_START = 428;

export const TL_END = 1600;

export const ln = 892;

export const BAR_PX = 29;

export const sf = (60 / BPM) * da;

export const Zm = BAR_PX / sf;

export const km = 2;

export const SECTIONS = [
  {
    name: "Intro",
    x1: 424,
    x2: 598,
    color: "#6b6b70",
  },
  {
    name: "Couplet",
    x1: 601,
    x2: 889,
    color: "#1a4cae",
  },
  {
    name: "Refrain",
    x1: 892,
    x2: 1119,
    color: "#b3222c",
  },
  {
    name: "Pont",
    x1: 1123,
    x2: 1362,
    color: "#0b6e7a",
  },
  {
    name: "Refrain",
    x1: 1365,
    x2: 1600,
    color: "#b3222c",
  },
];

export const Ia = (i, o, h, r, m, b, d, v, j) => ({
  id: i,
  name: o,
  kind: h,
  icon: r,
  region: m,
  clip: b,
  wave: d,
  x1: v,
  x2: j,
});

export const TRACKS = [
  Ia("lead", "VOX Lead", "mic", "#2e9bff", "#0d52c4", "VOX Lead_01", "#6db8ff", 487, 1424),
  Ia("comp", "VOX Comp", "mic", "#a855f7", "#432478", "VOX Comp_01", "#a57cf0", 487, 1394),
  Ia("double", "VOX Double", "mic", "#ff9419", "#8f4a06", "VOX Double_01", "#ff9f2e", 487, 1394),
  Ia("back", "Back Refrain", "note", "#b05cf7", "#35278a", "Back Refrain_01", "#9d8cf5", 711, 1391),
  Ia("adlib", "Ad-libs", "note", "#22d36b", "#036b43", "Ad-libs_01", "#2ee89a", 595, 1307),
  Ia("instr", "Instrumental", "wave", "#22d36b", "#08744f", "Instrumental", "#5ef0b4", 478, 1604),
];

export let Jm = 1;

export const makeInsert = (i) => ({
  id: Jm++,
  name: i,
  bypass: !1,
});

export const SLOT_COUNT = 6;

export const OUTPUT_IDS = ["master", "stereo"];

export const makeChannel = (i, o, h, r, m, b = !1) => ({
  id: i,
  name: o,
  color: h,
  db: r,
  pan: 0,
  mute: !1,
  solo: !1,
  arm: b,
  input: !1,
  inserts: Array.from({ length: SLOT_COUNT }, (_, k) => (m[k] ? makeInsert(m[k]) : null)),
  send: i === "lead" ? "bus1" : i === "back" ? "bus2" : "none",
  output: "stereo",
  auto: "Read",
});

export const CHANNELS = [
  makeChannel(
    "lead",
    "Voix principale",
    "#1158d6",
    -1.2,
    ["Correction tonale", "Égaliseur de canal", "Compresseur", "Delay écho", "Dé-esseur"],
    !0,
  ),
  makeChannel("comp", "Voix comp", "#4c1d95", -2, ["Égaliseur de canal", "Dé-esseur", "Compresseur"], !0),
  makeChannel(
    "double",
    "Doubles voix",
    "#c2660a",
    -3.1,
    ["Dé-esseur", "Égaliseur de canal", "Élargisseur stéréo"],
    !0,
  ),
  makeChannel("back", "Back Voc", "#0e6b7d", -4, ["Dé-esseur", "Saturation", "Delay écho"], !0),
  makeChannel("instr", "Instrumental", "#0a6b22", -1, ["Égaliseur de canal", "Dé-esseur", "Réverbération"]),
  makeChannel("fx", "Effets", "#4a1a94", -8, ["Finalisation", "Maximiseur"]),
  makeChannel("delay", "Delay", "#0d6f80", -7.2, ["Delay écho"]),
  makeChannel("reverb", "Réverb", "#12a3ad", -8, ["Chorus"]),
  makeChannel("master", "Master", "#3a3a3e", -0.3, ["Delay stéréo"]),
  makeChannel("adlib", "Ad-libs", "#036b43", -3.5, ["Compresseur"], !0),
  makeChannel("stereo", "Stereo Out", "#5b5d66", 0, []),
];

export const _i = {
  device: "Interface audio — Entrée 1",
  microphone: "Micro à condensateur",
  gain: 46,
  phantom: !0,
  lowCut: !0,
  antiNoise: !1,
  polarityLink: !0,
  phaseInvert: !1,
};

export const Wm = {
  enabled: !0,
  reverb: 12,
  delay: 8,
  source: "Son direct",
};

export const iu = [
  {
    id: "fet",
    name: "Compresseur FET",
    sub: "Amplificateur à transistor",
    swLabel: ["Normal", "Tous ratios"],
    face: "repeating-linear-gradient(0deg,#ffffff07 0 1px,transparent 1px 3px),linear-gradient(#2e2d2b,#141413)",
    ink: "#e7e5e4",
    knob: "silver",
    h: 60,
    ranges: {
      thr: [-48, 0],
      ratio: [4, 20],
      att: [0.02, 0.8],
      rel: [50, 1100],
      gain: [-12, 24],
    },
    init: {
      thr: -18,
      ratio: 4,
      att: 0.2,
      rel: 250,
      gain: 6,
      on: !0,
      sw: !1,
    },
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
    ranges: {
      thr: [-40, 0],
      ratio: [2, 10],
      att: [5, 60],
      rel: [100, 3e3],
      gain: [0, 30],
    },
    init: {
      thr: -22,
      ratio: 3,
      att: 10,
      rel: 600,
      gain: 8,
      on: !0,
      sw: !1,
    },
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
    ranges: {
      thr: [-30, 10],
      ratio: [1.5, 10],
      att: [0.1, 30],
      rel: [100, 1200],
      gain: [-6, 18],
    },
    init: {
      thr: -12,
      ratio: 2,
      att: 10,
      rel: 300,
      gain: 3,
      on: !0,
      sw: !0,
    },
  },
];

export const Fm = [
  ["thr", "Seuil", (i) => `${i.toFixed(0)} dB`],
  ["ratio", "Ratio", (i) => `${i.toFixed(1)}:1`],
  ["att", "Attaque", (i) => `${i < 1 ? i.toFixed(2) : i.toFixed(1)} ms`],
  ["rel", "Relâch.", (i) => (i >= 1e3 ? `${(i / 1e3).toFixed(1)} s` : `${i.toFixed(0)} ms`)],
  ["gain", "Make-up", (i) => `${i > 0 ? "+" : ""}${i.toFixed(1)} dB`],
];

export const af = () =>
  iu.map((i) => ({
    ...i.init,
  }));

export function Im(i) {
  return i >= -20 ? 0.72 + i * 0.022 : 0.28 * Math.max(0, (i + 60) / 40);
}

export const Z0 = (i) => i.some((o) => o.solo && !OUTPUT_IDS.includes(o.id));

export function k0(i, o) {
  const h = i.find((r) => r.id === o);
  return !h || h.mute
    ? !1
    : OUTPUT_IDS.includes(o)
      ? i.some((r) => !OUTPUT_IDS.includes(r.id) && k0(i, r.id))
      : !Z0(i) || h.solo;
}

export function Pm(i, o, h, r, m = 0) {
  if (!k0(i, o)) return 0;
  const b = i.find((A) => A.id === o),
    d = Im(b.db);
  if (d <= 0) return 0;
  const v = o.charCodeAt(0) + o.length * 7 + m,
    j = h ? 0.13 * Math.sin(r * 0.7 + v) + 0.08 * Math.sin(r * 1.9 + v * 3) : 0,
    y = d + (j + Math.sin(v) * 0.04) * Math.min(1, d / 0.28),
    E = 1 - Math.max(0, m === 0 ? b.pan : -b.pan) / 100;
  return Math.max(0, Math.min(1, y * E));
}

export const N0 = (i) => Math.min(TL_END, Math.max(TL_START, i));

export function oa(i) {
  const o = SECTIONS.find((h) => i >= h.x1 - 2 && i < h.x2 + 2) ?? SECTIONS[0];
  return {
    start: Math.max(TL_START, o.x1),
    end: o.x2,
  };
}

export function z0(i, o) {
  const { recording: h, recordStart: r, tracks: m, channels: b } = i;
  return (
    i.recordEnd != null && (o = Math.min(o, i.recordEnd)),
    !h || r === null || o - r < 2
      ? []
      : m
          .filter((d) => b.find((v) => v.id === d.id)?.arm)
          .map((d) => ({
            track: d.id,
            x1: r,
            x2: o,
          }))
  );
}

export const Ri = -90;

export const E0 = (...i) => 10 * Math.log10(i.reduce((o, h) => o + 10 ** (h / 10), 1e-12));

export function e2(i, o) {
  const h = i.device === "Micro intégré",
    r = !h && i.microphone === "Micro à condensateur",
    m = h ? -8 : i.microphone === "Micro dynamique" ? -10 : i.microphone === "Micro à ruban" ? -15 : 0,
    b = !r || i.phantom,
    d = Math.sin(o * 1.4) + 0.5 * Math.sin(o * 0.53) > -0.75,
    v = d ? -64 + 5 * Math.sin(o * 7.3) + 3 * Math.sin(o * 2.9) + m : -100,
    j = -65 + 2 * Math.sin(o * 3.1) - (i.lowCut ? 22 : 0) + m,
    y = -90 - (i.antiNoise ? 16 : 0) - (!d && i.antiNoise ? 8 : 0),
    E = -112 - (i.antiNoise ? 10 : 0),
    A = b ? E0(v, j, y) : -130;
  let G = E0(A + i.gain, E + i.gain);
  return (i.phaseInvert && b && (G -= 4), Math.max(Ri, Math.min(0, G)));
}

export const ff = (i) => Math.max(0, Math.min(1, (i + 60) / 60));

export function t2(i, o, h, r) {
  let m = o;
  return {
    gr: i.map((d, v) => {
      const j = v === 1 && d.sw ? d.ratio * 4 : d.ratio,
        y = d.on ? Math.max(0, m - d.thr) * (1 - 1 / j) : 0,
        E = h[v] ?? 0,
        A = y > E ? d.att * 4 : d.rel,
        G = d.on ? E + (y - E) * (1 - Math.exp(-r / A)) : 0;
      return (d.on && (m = m - G + d.gain), G);
    }),
    out: Math.min(0, m),
  };
}

export function l2(i, o, h, r) {
  return o.reduce((m, b) => {
    const d = (j) => j.track === b.track && j.x1 < b.x2 && j.x2 > b.x1;
    if (h === "Fusionner") {
      const j = m.filter(d);
      return [
        ...m.filter((y) => !d(y)),
        {
          track: b.track,
          x1: Math.min(b.x1, ...j.map((y) => y.x1)),
          x2: Math.max(b.x2, ...j.map((y) => y.x2)),
        },
      ];
    }
    return h === "Superposer" && r
      ? [...m, b]
      : [
          ...m.flatMap((j) =>
            d(j)
              ? [
                  {
                    ...j,
                    x2: b.x1,
                  },
                  {
                    ...j,
                    x1: b.x2,
                  },
                ].filter((y) => y.x2 - y.x1 >= 2)
              : [j],
          ),
          b,
        ];
  }, i);
}

export function a2(i) {
  const o = /^\s*(\d+)(?:[.\s](\d+))?(?:[.\s](\d+))?\s*$/.exec(i);
  if (!o) return null;
  const [h, r, m] = [o[1], o[2] ?? "1", o[3] ?? "1"].map(Number);
  if (h < 1 || r < 1 || r > 4 || m < 1 || m > 4) return null;
  const b = TL_START + (h - 1 + (r - 1) / 4 + (m - 1) / 16) * BAR_PX;
  return b <= TL_END ? b : null;
}

export function Ci(i) {
  const o = Math.round(((i - TL_START) / BAR_PX) * 16);
  return `${Math.floor(o / 16) + 1}.${Math.floor((o % 16) / 4) + 1}.${(o % 4) + 1}`;
}

export function n2(i, o) {
  const h = BAR_PX / (o === "1 4" ? 4 : o === "1 2" ? 2 : 1);
  return TL_START + Math.round((i - TL_START) / h) * h;
}

