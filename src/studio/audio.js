import { useEffect } from "react";
import { useStudio } from "./store.js";
import { BAR_PX, TL_START, da } from "./data.js";

export let ra = null;

export let J0 = [
  34,
  {
    reverb: 12,
    delay: 8,
    source: "Son direct",
  },
];

export function i2() {
  const i = new AudioContext(),
    o = i.createGain(),
    h = i.createGain(),
    r = i.createGain(),
    m = i.createGain(),
    b = i.createConvolver(),
    d = i.createBuffer(2, i.sampleRate * 1.4, i.sampleRate);
  for (let y = 0; y < 2; y++) {
    const E = d.getChannelData(y);
    for (let A = 0; A < E.length; A++) E[A] = (Math.random() * 2 - 1) * (1 - A / E.length) ** 3;
  }
  b.buffer = d;
  const v = i.createDelay(1);
  v.delayTime.value = 0.28;
  const j = i.createGain();
  return (
    (j.gain.value = 0.35),
    o.connect(h),
    o.connect(b).connect(r).connect(h),
    o.connect(v).connect(m).connect(h),
    v.connect(j).connect(v),
    h.connect(i.destination),
    {
      ctx: i,
      input: o,
      volume: h,
      reverb: r,
      delay: m,
    }
  );
}

export function nf(i, o) {
  if (((J0 = [i, o]), !ra)) return;
  const h = o.source === "Avec effets" ? 1 : 0;
  ((ra.volume.gain.value = i / 100),
    (ra.reverb.gain.value = (h * o.reverb) / 100),
    (ra.delay.gain.value = (h * o.delay) / 100));
}

export function c2(i) {
  ra || ((ra = i2()), nf(...J0));
  const { ctx: o, input: h } = ra;
  o.resume();
  const r = o.createOscillator(),
    m = o.createGain();
  ((r.frequency.value = i ? 1600 : 1e3),
    m.gain.setValueAtTime(0.45, o.currentTime),
    m.gain.exponentialRampToValueAtTime(0.001, o.currentTime + 0.05),
    r.connect(m).connect(h),
    r.start(),
    r.stop(o.currentTime + 0.06));
}

export function useStudioEngine() {
  const i = useStudio((m) => m.playing),
    o = useStudio((m) => m.metronome || m.countIn > 0),
    h = useStudio((m) => m.countIn > 0),
    r = useStudio((m) =>
      m.countIn > 0 ? Math.ceil(m.countIn) : Math.floor((m.head - TL_START) / (BAR_PX / da)),
    );
  (useEffect(() => {
    const m = setInterval(() => useStudio.getState().tickMeters(0.08), 80);
    return () => clearInterval(m);
  }, []),
    useEffect(() => {
      if (!i) return;
      let m = performance.now();
      const b = setInterval(() => {
        const d = performance.now();
        (useStudio.getState().advance((d - m) / 1e3), (m = d));
      }, 50);
      return () => clearInterval(b);
    }, [i]),
    useEffect(() => useStudio.subscribe((m) => nf(m.listen ? m.monitorVolume : 0, m.monitoring)), []),
    useEffect(() => {
      if (!i || !o) return;
      const m = useStudio.getState();
      nf(m.listen ? m.monitorVolume : 0, m.monitoring);
      const b = r % da === 0;
      c2(b);
    }, [r, i, o, h]),
    useEffect(() => {
      const m = (b) => {
        const d = b.target;
        b.code !== "Space" ||
          d.closest("input,select,button,textarea") ||
          (b.preventDefault(), useStudio.getState().play());
      };
      return (window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m));
    }, []));
}
