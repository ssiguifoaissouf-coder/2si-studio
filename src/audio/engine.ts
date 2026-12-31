/* Lecture : beat + voix + clics du décompte. Le micro n'est JAMAIS relié à la sortie. */

export const AUDIO_TRACKS = ["instr", "lead", "comp", "double", "back", "adlib"] as const;
export type TrackId = (typeof AUDIO_TRACKS)[number];

export type Segment = { at: number; offset: number; duration: number; buffer: AudioBuffer };

type Bus = { gain: GainNode; analyser: AnalyserNode };

let ctx: AudioContext | null = null;
let dead = false;
let buses: Record<TrackId, Bus>;
let outAnalyser: AnalyserNode;
let sources: AudioBufferSourceNode[] = [];
let clicks: OscillatorNode[] = [];
let basePosition = 0;
let startedAt = 0;
let playing = false;

const volumes: Record<string, number> = {};
let interrupted: () => void = () => {};
let holdContext: () => boolean = () => false;

export function configure(options: { onInterrupted: () => void; keepContext: () => boolean }) {
  interrupted = options.onInterrupted;
  holdContext = options.keepContext;
}

export function setAudioSession(type: "playback" | "play-and-record") {
  try {
    const session = (navigator as any).audioSession;
    if (session) session.type = type;
  } catch {
    /* non disponible */
  }
}

export function getContext(): AudioContext {
  if (ctx && ctx.state !== "closed" && (!dead || holdContext())) return ctx;
  if (ctx) {
    ctx.onstatechange = null;
    if (ctx.state !== "closed") ctx.close().catch(() => {});
  }
  dead = false;
  if (!holdContext()) setAudioSession("playback");
  const Ctor: typeof AudioContext = window.AudioContext ?? (window as any).webkitAudioContext;
  const context = new Ctor();
  const master = context.createGain();
  outAnalyser = context.createAnalyser();
  master.connect(outAnalyser).connect(context.destination);
  buses = {} as Record<TrackId, Bus>;
  for (const id of AUDIO_TRACKS) {
    const gain = context.createGain();
    const analyser = context.createAnalyser();
    gain.gain.value = volumes[id] ?? 1;
    gain.connect(analyser).connect(master);
    buses[id] = { gain, analyser };
  }
  let wasRunning = false;
  context.onstatechange = () => {
    if (context.state === "running") wasRunning = true;
    else if (wasRunning) {
      wasRunning = false;
      dead = true;
      interrupted();
    }
  };
  ctx = context;
  return context;
}

/** À appeler pendant un toucher (exigence iOS). */
export function unlock() {
  const context = getContext();
  if (context.state !== "running") {
    context.resume().catch(() => {});
    const source = context.createBufferSource();
    source.buffer = context.createBuffer(1, 1, context.sampleRate);
    source.connect(context.destination);
    source.start();
  }
}

/** Force un contexte neuf au prochain toucher (après usage du micro sur iOS). */
export function renewOnNextTouch() {
  dead = true;
}

export function setVolume(id: TrackId, value: number) {
  volumes[id] = value;
  if (ctx && buses) buses[id].gain.gain.setTargetAtTime(value, ctx.currentTime, 0.015);
}

function stopSources() {
  for (const source of sources) {
    try {
      source.stop();
    } catch {
      /* déjà arrêtée */
    }
    source.disconnect();
  }
  sources = [];
}

/** Lance la lecture depuis `position` (s) ; `when` = instant du contexte (après le décompte). */
export function startPlayback(tracks: Partial<Record<TrackId, Segment[]>>, position: number, when?: number) {
  unlock();
  const context = getContext();
  stopSources();
  basePosition = position;
  startedAt = when ?? context.currentTime + 0.05;
  playing = true;
  for (const id of AUDIO_TRACKS) {
    for (const segment of tracks[id] ?? []) {
      const skipped = Math.max(0, position - segment.at);
      const length = segment.duration - skipped;
      if (length <= 0.005) continue;
      const source = context.createBufferSource();
      source.buffer = segment.buffer;
      source.connect(buses[id].gain);
      source.start(startedAt + Math.max(0, segment.at - position), segment.offset + skipped, length);
      sources.push(source);
    }
  }
}

export function getPosition() {
  return playing && ctx ? basePosition + Math.max(0, ctx.currentTime - startedAt) : basePosition;
}

export function stopPlayback() {
  basePosition = getPosition();
  playing = false;
  stopSources();
}

export function scheduleClicks(firstAt: number, beats: number, beatSeconds: number, beatsPerBar: number) {
  const context = getContext();
  for (let i = 0; i < beats; i++) {
    const at = firstAt + i * beatSeconds;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.value = i % beatsPerBar === 0 ? 1600 : 1000;
    gain.gain.setValueAtTime(0.45, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.05);
    osc.connect(gain).connect(context.destination);
    osc.start(at);
    osc.stop(at + 0.06);
    clicks.push(osc);
  }
}

export function cancelClicks() {
  for (const osc of clicks) {
    try {
      osc.stop();
    } catch {
      /* déjà arrêté */
    }
    osc.disconnect();
  }
  clicks = [];
}

export function analyserPeak(analyser: AnalyserNode): number {
  const data = new Float32Array(analyser.fftSize);
  analyser.getFloatTimeDomainData(data);
  let peak = 0;
  for (const v of data) peak = Math.max(peak, Math.abs(v));
  return peak;
}

export const toDb = (peak: number) => (peak > 0 ? 20 * Math.log10(peak) : -Infinity);

export function outputDb(id: TrackId | "out") {
  if (!ctx || !playing) return -Infinity;
  return toDb(analyserPeak(id === "out" ? outAnalyser : buses[id].analyser));
}

export async function decode(blob: Blob): Promise<AudioBuffer> {
  const data = await blob.arrayBuffer();
  const context = getContext();
  return new Promise((resolve, reject) => {
    context.decodeAudioData(data, resolve, reject);
  });
}

export function peaks(buffer: AudioBuffer, offset: number, duration: number, bins: number): number[] {
  const out = new Array<number>(bins).fill(0);
  const first = offset * buffer.sampleRate;
  const step = (duration * buffer.sampleRate) / bins;
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < bins; i++) {
      const from = Math.floor(first + i * step);
      const to = Math.min(data.length, Math.max(from + 1, Math.floor(first + (i + 1) * step)));
      let max = out[i];
      for (let k = from; k < to; k++) {
        const value = Math.abs(data[k]);
        if (value > max) max = value;
      }
      out[i] = Math.min(1, max);
    }
  }
  return out;
}
