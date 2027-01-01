/** Lecture, boucle sans coupure et métronome, calés sur l'horloge audio. */
import { BEATS_PER_BAR } from "./timing";
import { cutSegment, type Segment } from "./punch";

const LOOP_LOOKAHEAD = 1.5;
const CLICK_LOOKAHEAD = 0.15;
const TICK_MS = 25;

export interface ClickSettings {
  enabled: boolean;
  /** 0–100 */
  volume: number;
  bpm: number;
  gridOffset: number;
}

/** Clic synthétique, envoyé directement aux haut-parleurs (jamais enregistré ni exporté). */
export function playClick(ctx: BaseAudioContext, when: number, accent: boolean, volume: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const level = Math.max(0.0001, (volume / 100) * (accent ? 0.7 : 0.5));
  osc.frequency.value = accent ? 1600 : 1000;
  gain.gain.setValueAtTime(level, when);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  osc.connect(gain).connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.06);
  return osc;
}

/**
 * Programme la partie [from, to[ d'un segment. `when` est l'instant audio de `from`.
 * Utilisé par la lecture, la pré-écoute et l'export WAV (mêmes fondus partout).
 */
export function scheduleSource(
  ctx: BaseAudioContext,
  seg: Segment,
  dest: AudioNode,
  when = 0,
  from = 0,
  to = Infinity,
): AudioBufferSourceNode | null {
  const end = seg.at + seg.duration;
  const s = Math.max(seg.at, from);
  const e = Math.min(end, to);
  if (e - s <= 0.005) return null;
  const source = ctx.createBufferSource();
  source.buffer = seg.buffer;
  const startAt = when + (s - from);
  const fadeIn = seg.fadeIn ?? 0;
  const fadeOut = seg.fadeOut ?? 0;
  if (fadeIn || fadeOut) {
    const gain = ctx.createGain();
    const value = (t: number) =>
      Math.max(
        0,
        Math.min(1, fadeIn ? (t - seg.at) / fadeIn : 1, fadeOut ? (end - t) / fadeOut : 1),
      );
    const points = [s, seg.at + fadeIn, end - fadeOut, e].filter((t) => t >= s && t <= e).sort((a, b) => a - b);
    gain.gain.setValueAtTime(value(s), startAt);
    for (const t of points.slice(1)) gain.gain.linearRampToValueAtTime(value(t), startAt + (t - s));
    source.connect(gain).connect(dest);
  } else {
    source.connect(dest);
  }
  source.start(startAt, seg.offset + (s - seg.at), e - s);
  return source;
}

export interface StartOptions {
  ctx: AudioContext;
  tracks: Partial<Record<string, Segment[]>>;
  order: readonly string[];
  dest: (track: string) => AudioNode;
  from: number;
  at: number;
  loop?: { a: number; b: number } | null;
  /** Pendant un punch : la voix existante se tait entre les deux points. */
  punch?: { track: string; inT: number; outT: number } | null;
}

interface Window {
  ctxAt: number;
  from: number;
  to: number;
}

export function createTransport(click: () => ClickSettings) {
  let options: StartOptions | null = null;
  let windows: Window[] = [];
  let sources = new Set<AudioScheduledSourceNode>();
  let timer: ReturnType<typeof setInterval> | undefined;
  let clickCursor = 0;
  let held = 0;
  let looping = false;

  const keep = (node: AudioScheduledSourceNode) => {
    sources.add(node);
    node.onended = () => {
      sources.delete(node);
      node.disconnect();
    };
  };

  function addWindow(w: Window) {
    const o = options!;
    windows.push(w);
    for (const track of o.order) {
      let list = o.tracks[track] ?? [];
      const punch = o.punch;
      if (punch && punch.track === track) list = list.flatMap((s) => cutSegment(s, punch.inT, punch.outT));
      for (const seg of list) {
        const node = scheduleSource(o.ctx, seg, o.dest(track), w.ctxAt, w.from, w.to);
        if (node) keep(node);
      }
    }
  }

  function scheduleClicks() {
    const o = options!;
    const horizon = o.ctx.currentTime + CLICK_LOOKAHEAD;
    if (horizon <= clickCursor) return;
    const c = click();
    if (c.enabled && c.volume > 0) {
      const beat = 60 / c.bpm;
      for (const w of windows) {
        const lo = w.from + Math.max(0, clickCursor - w.ctxAt);
        const hi = Math.min(w.to, w.from + (horizon - w.ctxAt));
        for (let k = Math.ceil((lo - c.gridOffset) / beat - 1e-6); ; k++) {
          const t = c.gridOffset + k * beat;
          if (t >= hi - 1e-6) break;
          const accent = ((k % BEATS_PER_BAR) + BEATS_PER_BAR) % BEATS_PER_BAR === 0;
          keep(playClick(o.ctx, w.ctxAt + (t - w.from), accent, c.volume));
        }
      }
    }
    clickCursor = horizon;
  }

  function tick() {
    const o = options;
    if (!o) return;
    const now = o.ctx.currentTime;
    if (looping && o.loop) {
      let last = windows[windows.length - 1];
      while (last.ctxAt + (last.to - last.from) - now < LOOP_LOOKAHEAD) {
        addWindow({ ctxAt: last.ctxAt + (last.to - last.from), from: o.loop.a, to: o.loop.b });
        last = windows[windows.length - 1];
      }
    }
    scheduleClicks();
    while (windows.length > 1 && windows[1].ctxAt <= now - 0.5) windows.shift();
  }

  function position(): number {
    if (!options || !windows.length) return held;
    const now = options.ctx.currentTime;
    let current = windows[0];
    for (const w of windows) if (w.ctxAt <= now) current = w;
    return current.from + Math.max(0, now - current.ctxAt);
  }

  function stop() {
    held = position();
    clearInterval(timer);
    for (const node of sources) {
      node.onended = null;
      try {
        node.stop();
      } catch {
        /* déjà arrêté */
      }
      node.disconnect();
    }
    sources = new Set();
    windows = [];
    options = null;
    looping = false;
  }

  function start(o: StartOptions) {
    stop();
    options = o;
    held = o.from;
    const loop = o.loop && o.loop.b - o.loop.a > 0.1 && o.from < o.loop.b - 0.005 ? o.loop : null;
    looping = !!loop;
    clickCursor = o.at - 0.001;
    addWindow({ ctxAt: o.at, from: o.from, to: loop ? loop.b : Infinity });
    tick();
    timer = setInterval(tick, TICK_MS);
  }

  return {
    start,
    stop,
    position,
    get running() {
      return options !== null;
    },
    get looping() {
      return looping;
    },
  };
}
