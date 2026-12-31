/* Branche l'audio réel sur les contrôles existants (aucun changement d'interface). */
import * as engine from "../audio/engine";
import type { Segment, TrackId } from "../audio/engine";
import { recordingSupported, releaseStream, requestStream, Take } from "../audio/microphone";
import { useStudio } from "./ui";
import { openDialog } from "./overlayStore";

// Géométrie de la timeline d'origine
const X0 = 428;
const X1 = 1600;
const BAR_PX = 29;
const DEFAULT_PPS = BAR_PX / ((60 / 105) * 4);
const EDITOR_BINS = 760;
const MAX_TAKE_SECONDS = 600;
const VOCALS = ["lead", "comp", "double", "back", "adlib"] as const;

type Clip = { id: number; buffer: AudioBuffer; offset: number; start: number; duration: number; recorded: boolean };

type Session = {
  phase: "requesting" | "running";
  track: TrackId;
  start: number;
  beats: number;
  beatSeconds: number;
  beatStart: number;
  take: Take | null;
  live: number[];
};

const store = useStudio;
const get = () => store.getState();
const set = (partial: Record<string, unknown>) => store.setState(partial);

let beat: AudioBuffer | null = null;
const vocals: Partial<Record<TrackId, Clip[]>> = {};
let nextClipId = 1;
let session: Session | null = null;
let micBusy = false;
let latencyMs = readNumber("2si-latency", 0, -500, 500);
const peakCache = new Map<string, number[]>();

function readNumber(key: string, fallback: number, min: number, max: number) {
  try {
    const raw = localStorage.getItem(key);
    const value = raw === null ? NaN : Number(raw);
    return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    /* stockage indisponible */
  }
}

const isVocal = (id: string): id is TrackId => (VOCALS as readonly string[]).includes(id);
const isAudio = (id: string): id is TrackId => (engine.AUDIO_TRACKS as readonly string[]).includes(id);
const trackName = (id: string) => get().tracks.find((t: any) => t.id === id)?.name ?? id;

/* ---------- Clips, durée, formes d'onde ---------- */

/** Position audible d'un clip : la latence ne décale que les voix enregistrées. */
function placed(clip: Clip): Segment & { id: number } {
  const at = clip.start + (clip.recorded ? latencyMs / 1000 : 0);
  const cut = Math.max(0, -at);
  return {
    id: clip.id,
    buffer: clip.buffer,
    at: at + cut,
    offset: clip.offset + cut,
    duration: Math.max(0, clip.duration - cut),
  };
}

function contentEnd() {
  let end = beat?.duration ?? 0;
  for (const id of VOCALS) {
    for (const clip of vocals[id] ?? []) {
      const p = placed(clip);
      end = Math.max(end, p.at + p.duration);
    }
  }
  return end;
}

const ppsFor = (duration: number) => (duration > 0 ? Math.min(DEFAULT_PPS, (X1 - X0) / duration) : DEFAULT_PPS);
const timelineEnd = () => contentEnd() || (X1 - X0) / get().pps;
const headSeconds = () => (get().head - X0) / get().pps;
const headAt = (seconds: number) => Math.min(X1, X0 + seconds * get().pps);

function cachedPeaks(key: string, buffer: AudioBuffer, offset: number, duration: number, bins: number) {
  let value = peakCache.get(key);
  if (!value) {
    value = engine.peaks(buffer, offset, duration, bins);
    peakCache.set(key, value);
  }
  return value;
}

/** Reconstruit ce que l'interface affiche (arrangement et éditeur du bas). */
function refreshFiles() {
  const seconds = headSeconds();
  const duration = contentEnd();
  const pps = ppsFor(duration);
  const files: Record<string, unknown> = {};

  const editorTrack = (segments: (Segment & { key: string })[]) => {
    const out = new Array<number>(EDITOR_BINS).fill(0);
    const binSeconds = duration / EDITOR_BINS;
    for (const s of segments) {
      const first = Math.min(EDITOR_BINS - 1, Math.floor(s.at / binSeconds));
      const bins = Math.max(1, Math.min(EDITOR_BINS - first, Math.round(s.duration / binSeconds)));
      cachedPeaks(`${s.key}:e:${s.offset}:${s.duration}:${bins}`, s.buffer, s.offset, s.duration, bins).forEach((v, i) => {
        out[first + i] = Math.max(out[first + i], v * 48);
      });
    }
    return out;
  };

  if (beat) {
    const whole = { key: `beat${beat.length}`, buffer: beat, at: 0, offset: 0, duration: beat.duration };
    files.instr = {
      duration: beat.duration,
      clip: cachedPeaks(`${whole.key}:c`, beat, 0, beat.duration, 420),
      editor: editorTrack([whole]),
    };
  }

  for (const id of VOCALS) {
    const segments = (vocals[id] ?? []).map(placed).filter((s) => s.duration > 0.01);
    if (!segments.length) continue;
    files[id] = {
      duration,
      editor: editorTrack(segments.map((s) => ({ ...s, key: `v${s.id}` }))),
      clips: segments.map((s) => {
        const bins = Math.max(8, Math.min(420, Math.round(s.duration * pps * 1.5)));
        return {
          id: s.id,
          start: s.at,
          duration: s.duration,
          peaks: cachedPeaks(`v${s.id}:c:${s.offset}:${s.duration}:${bins}`, s.buffer, s.offset, s.duration, bins),
        };
      }),
    };
  }

  if (peakCache.size > 400) peakCache.clear();
  set({ files, pps, duration, head: Math.min(X1, X0 + seconds * pps), live: true });
}

/* ---------- Mixage ---------- */

function applyMix() {
  const channels = get().channels;
  const anySolo = channels.some((c: any) => c.solo && c.id !== "master" && c.id !== "stereo");
  for (const id of engine.AUDIO_TRACKS) {
    const channel = channels.find((c: any) => c.id === id);
    const audible = !channel.mute && (!anySolo || channel.solo) && channel.db > -60;
    engine.setVolume(id, audible ? 10 ** (channel.db / 20) : 0);
  }
}

/* ---------- Transport ---------- */

function segmentsToPlay(exclude?: TrackId) {
  const tracks: Partial<Record<TrackId, Segment[]>> = {};
  if (beat) tracks.instr = [{ buffer: beat, at: 0, offset: 0, duration: beat.duration }];
  for (const id of VOCALS) if (id !== exclude) tracks[id] = (vocals[id] ?? []).map(placed);
  return tracks;
}

function playFrom(seconds: number) {
  engine.startPlayback(segmentsToPlay(), seconds);
  set({ playing: true, live: true, head: headAt(seconds), tick: get().tick + 1 });
}

function pause() {
  engine.stopPlayback();
  set({ playing: false, head: headAt(Math.min(engine.getPosition(), timelineEnd())), tick: get().tick + 1 });
}

/* ---------- Enregistrement ---------- */

function showError(title: string, message: string) {
  openDialog({ title, message, cancel: "OK" });
}

function resetTransport(extra: Record<string, unknown> = {}) {
  set({ playing: false, recording: false, countIn: 0, recordStart: null, livePeaks: [], ...extra });
}

function record() {
  if (session) return stopRecording();
  const state = get();
  const armed = state.channels.find((c: any) => c.arm && isVocal(c.id));
  if (!armed) return state.notify("Armez au moins une piste (bouton R)");
  if (micBusy) return state.notify("Finalisation de la prise…");
  if (!recordingSupported()) {
    return showError("Micro indisponible", "Ouvrez l'application dans Safari à jour, avec une adresse en https://.");
  }
  if (state.playing) pause();

  const track = armed.id as TrackId;
  let start = Math.max(0, headSeconds());
  if (beat && start >= beat.duration - 0.05) start = 0;

  const overlaps = (vocals[track] ?? []).some((clip) => {
    const p = placed(clip);
    return p.at + p.duration > start + 0.05;
  });
  if (!overlaps) return void begin(track, start);
  openDialog({
    title: "Remplacer l'enregistrement ?",
    message: `« ${trackName(track)} » contient déjà un enregistrement à partir de cet endroit. La partie que vous allez recouvrir sera remplacée.`,
    confirm: "Remplacer",
    cancel: "Annuler",
    onConfirm: () => void begin(track, start),
  });
}

/** Appelée directement depuis un toucher : getUserMedia et l'audio doivent partir d'un geste. */
async function begin(track: TrackId, start: number) {
  if (session || micBusy) return;
  const state = get();
  const beats = state.countInBars * state.signature[0];
  const current: Session = {
    phase: "requesting",
    track,
    start,
    beats,
    beatSeconds: 60 / state.bpm,
    beatStart: 0,
    take: null,
    live: [],
  };
  session = current;
  micBusy = true;

  const abandon = (stream?: MediaStream) => {
    if (stream) releaseStream(stream);
    else engine.setAudioSession("playback");
    micBusy = false;
    if (session === current) {
      session = null;
      resetTransport();
    }
  };

  const request = requestStream(); // avant tout await
  engine.unlock();
  resetTransport({ recording: true, countIn: beats, recordStart: headAt(start), head: headAt(start), live: true });

  let stream: MediaStream;
  try {
    stream = await request;
  } catch (error) {
    const wasActive = session === current;
    abandon();
    if (!wasActive) return;
    const name = (error as DOMException).name;
    if (name === "NotAllowedError" || name === "SecurityError") {
      showError(
        "Accès au micro refusé",
        "Pour enregistrer, autorisez le micro : dans Safari, touchez « aA » (ou ⋯) près de l'adresse > Réglages du site web > Micro > Autoriser. Sinon : Réglages de l'iPhone > Apps > Safari > Micro. Puis touchez de nouveau Enregistrer.",
      );
    } else if (name === "NotFoundError") {
      showError("Aucun micro détecté", "Branchez ou activez un micro, puis réessayez.");
    } else {
      showError("Micro indisponible", "Le micro est peut-être utilisé par une autre application (appel en cours ?). Réessayez.");
    }
    return;
  }
  if (session !== current) return abandon(stream);

  try {
    const context = engine.getContext();
    if (context.state !== "running") {
      await Promise.race([context.resume(), new Promise((resolve) => setTimeout(resolve, 1500))]);
    }
    if ((context.state as string) !== "running") throw new Error("audio");
    const take = new Take(stream, () => {
      if (session === current) void stopRecording(true);
    });
    current.take = take;
    await take.start();
    if (session !== current) {
      await take.stop();
      micBusy = false;
      return;
    }
    const firstClick = context.currentTime + 0.15;
    current.beatStart = firstClick + beats * current.beatSeconds;
    engine.scheduleClicks(firstClick, beats, current.beatSeconds, state.signature[0]);
    engine.startPlayback(segmentsToPlay(track), start, current.beatStart);
    current.phase = "running";
    set({ playing: true });
  } catch {
    engine.stopPlayback();
    engine.cancelClicks();
    const take = current.take;
    if (take) await take.stop();
    abandon(take ? undefined : stream);
    showError("Enregistrement impossible", "L'audio n'a pas pu démarrer. Touchez de nouveau Enregistrer.");
  }
}

async function stopRecording(interrupted = false) {
  const current = session;
  if (!current) return;
  session = null;
  engine.cancelClicks();

  if (current.phase !== "running") {
    // Annulation avant le départ : begin() libère le micro dès qu'il répond.
    resetTransport();
    get().notify("Enregistrement annulé");
    return;
  }

  const elapsed = engine.getContext().currentTime - current.beatStart;
  engine.stopPlayback();
  resetTransport({ head: headAt(current.start), tick: get().tick + 1 });
  const take = current.take!;
  try {
    const blob = await take.stop();
    if (elapsed < 0.2) return get().notify("Enregistrement annulé");
    const buffer = await engine.decode(blob);
    const offset = Math.max(0, current.beatStart - take.startTime);
    const duration = Math.min(elapsed, buffer.duration - offset);
    if (duration < 0.1) return get().notify("Aucun son capté");
    commit(current.track, { id: nextClipId++, buffer, offset, start: current.start, duration, recorded: true });
    get().notify(
      interrupted
        ? `Interruption : prise conservée sur ${trackName(current.track)}`
        : `Prise enregistrée sur ${trackName(current.track)}`,
    );
  } catch {
    showError("Prise illisible", "Le son capté n'a pas pu être relu. L'ancien enregistrement est conservé.");
  } finally {
    micBusy = false;
    engine.renewOnNextTouch();
  }
}

/** Ajoute la prise en remplaçant uniquement la partie recouverte. */
function commit(track: TrackId, added: Clip) {
  const end = added.start + added.duration;
  const kept: Clip[] = [];
  for (const clip of vocals[track] ?? []) {
    const clipEnd = clip.start + clip.duration;
    if (clipEnd <= added.start + 0.02 || clip.start >= end - 0.02) {
      kept.push(clip);
      continue;
    }
    if (added.start - clip.start > 0.05) kept.push({ ...clip, id: nextClipId++, duration: added.start - clip.start });
    if (clipEnd - end > 0.05) {
      kept.push({ ...clip, id: nextClipId++, start: end, offset: clip.offset + (end - clip.start), duration: clipEnd - end });
    }
  }
  vocals[track] = [...kept, added].sort((a, b) => a.start - b.start);
  refreshFiles();
  set({ head: headAt(added.start) });
}

/* ---------- Import (Bloc 1) ---------- */

async function loadFile(slot: "instr" | "lead", file: File) {
  let buffer: AudioBuffer;
  try {
    buffer = await engine.decode(file);
  } catch {
    get().notify("Fichier audio illisible");
    return;
  }
  const apply = () => {
    if (session) return;
    if (get().playing) pause();
    if (slot === "instr") beat = buffer;
    else vocals.lead = [{ id: nextClipId++, buffer, offset: 0, start: 0, duration: buffer.duration, recorded: false }];
    peakCache.clear();
    refreshFiles();
    applyMix();
    set({ head: X0 });
  };
  if (slot === "lead" && vocals.lead?.some((clip) => clip.recorded)) {
    openDialog({
      title: "Remplacer l'enregistrement ?",
      message: `L'import remplacera les prises déjà enregistrées sur « ${trackName("lead")} ».`,
      confirm: "Remplacer",
      cancel: "Annuler",
      onConfirm: apply,
    });
  } else apply();
}

function importFile(slot: "instr" | "lead") {
  if (session) return get().notify("Arrêtez d'abord l'enregistrement");
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/x-m4a,.mp3,.wav,.m4a";
  input.dataset.slot = slot;
  input.style.display = "none";
  input.onchange = () => {
    const file = input.files?.[0];
    input.remove();
    if (file) void loadFile(slot, file);
  };
  document.querySelectorAll("input[data-slot]").forEach((node) => node.remove());
  document.body.appendChild(input);
  engine.unlock();
  input.click();
}

/* ---------- Réglages BPM / latence ---------- */

export const getLatency = () => latencyMs;

export function setLatency(value: number) {
  latencyMs = Math.min(500, Math.max(-500, Math.round(value)));
  save("2si-latency", latencyMs);
  if (session || !Object.values(vocals).some((list) => list?.length)) return;
  refreshFiles();
  if (get().playing) playFrom(engine.getPosition());
}

export function setBpm(value: number) {
  if (session) return;
  const bpm = Math.min(240, Math.max(40, Math.round(value)));
  save("2si-bpm", bpm);
  set({ bpm, tick: get().tick + 1 });
}

/* ---------- Installation ---------- */

function install() {
  const original = get();
  const soon = () => get().notify("Bientôt");
  const meterScale = (db: number) =>
    Math.max(0, Math.min(1, db >= -20 ? 0.72 + db * 0.022 : 0.28 * Math.max(0, (db + 60) / 40)));

  engine.configure({
    keepContext: () => micBusy,
    onInterrupted: () => {
      if (session?.phase === "running") void stopRecording(true);
      else if (!session && get().playing) pause();
    },
  });
  for (const event of ["touchend", "pointerup", "click", "keydown"]) {
    window.addEventListener(event, engine.unlock, { capture: true, passive: true });
  }
  const interrupt = () => {
    if (session) void stopRecording(true);
  };
  document.addEventListener("visibilitychange", () => document.hidden && interrupt());
  window.addEventListener("pagehide", interrupt);

  const notYet = Object.fromEntries(
    [
      "setCycle",
      "setRepeat",
      "setPreroll",
      "setMetronome",
      "setListen",
      "setMonitorVolume",
      "setMonitoring",
      "setInput",
      "setCompressor",
      "setLimiter",
      "setRegion",
      "assignPlugin",
      "toggleBypass",
      "removeInsert",
    ].map((name) => [name, soon]),
  );

  set({
    ...notYet,
    files: {},
    pps: DEFAULT_PPS,
    duration: 0,
    live: false,
    livePeaks: [],
    bpm: readNumber("2si-bpm", original.bpm, 40, 240),
    // Une seule piste armée : VOX Lead par défaut
    channels: original.channels.map((c: any) => ({ ...c, arm: c.id === "lead" })),
    importFile,
    soon,
    record,
    selectSlot: (id: string, slot: number) => {
      get().setSelected(id);
      set({ selectedSlot: slot });
      soon();
    },
    setRecord: (patch: Record<string, unknown>) => {
      const keys = Object.keys(patch);
      if (keys.length !== 1 || keys[0] !== "countInBars") return soon();
      set(patch);
    },
    update: (id: string, patch: Record<string, unknown>) => {
      const channel = get().channel(id);
      const keys = Object.keys(patch).filter((key) => patch[key] !== channel[key]);
      if (!keys.length) return;
      if (keys.includes("arm")) {
        if (session) return get().notify("Arrêtez l'enregistrement pour changer de piste");
        if (patch.arm && !isVocal(id)) return get().notify("Enregistrement : pistes 1 à 5");
        set({
          channels: get().channels.map((c: any) => (c.id === id ? { ...c, arm: patch.arm } : patch.arm ? { ...c, arm: false } : c)),
        });
        return;
      }
      if (!isAudio(id) || keys.some((key) => !["db", "mute", "solo"].includes(key))) return soon();
      original.update(id, patch);
    },
    play: () => {
      if (session) return void stopRecording();
      if (get().playing) return pause();
      let seconds = headSeconds();
      if (seconds >= timelineEnd() - 0.02) seconds = 0;
      playFrom(Math.max(0, seconds));
    },
    stop: () => {
      if (session) return void stopRecording();
      if (get().playing) return pause();
      engine.stopPlayback();
      set({ head: X0, live: true });
    },
    seek: (x: number) => {
      if (session) return;
      const limit = beat ? timelineEnd() : (X1 - X0) / get().pps;
      const seconds = Math.max(0, Math.min((x - X0) / get().pps, limit));
      if (get().playing) return playFrom(seconds);
      set({ head: headAt(seconds), live: true });
    },
    advance: () => {
      const state = get();
      if (!state.playing) return;
      if (session) {
        if (session.phase !== "running") return;
        const elapsed = engine.getContext().currentTime - session.beatStart;
        if (elapsed < 0) {
          set({ countIn: Math.min(session.beats, -elapsed / session.beatSeconds), tick: state.tick + 1 });
          return;
        }
        if (elapsed >= MAX_TAKE_SECONDS) return void stopRecording();
        const position = session.start + elapsed;
        const pps = ppsFor(Math.max(contentEnd(), position));
        session.live.push(session.take!.peak());
        const step = Math.ceil(session.live.length / 300);
        const livePeaks = session.live.filter((_, i) => i % step === 0);
        set({
          countIn: 0,
          pps,
          head: Math.min(X1, X0 + position * pps),
          recordStart: X0 + session.start * pps,
          livePeaks,
          tick: state.tick + 1,
        });
        return;
      }
      const position = engine.getPosition();
      if (position >= timelineEnd()) return pause();
      set({ head: headAt(position), tick: state.tick + 1 });
    },
    // Niveaux d'entrée : vrai signal du micro (silence quand le micro est coupé)
    tickMeters: (delta: number) => {
      const peak = session?.take?.peak() ?? 0;
      const input = Math.max(-90, Math.min(0, engine.toDb(peak)));
      const meters = get().meters;
      set({ meters: { time: meters.time + delta, input, out: input, gr: [0, 0, 0], history: [] } });
    },
    level: (id: string, side = 0) => {
      if (session?.take && id === session.track) return meterScale(engine.toDb(session.take.peak()));
      if (!get().playing) return original.level(id, side);
      if (isAudio(id)) return meterScale(engine.outputDb(id));
      return id === "master" || id === "stereo" ? meterScale(engine.outputDb("out")) : 0;
    },
  });

  store.subscribe((state, previous) => {
    if (state.channels !== previous.channels) applyMix();
  });
  applyMix();
}

install();
