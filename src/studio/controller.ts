/* Branche l'audio réel sur les contrôles existants (aucun changement d'interface). */
import * as engine from "../audio/engine";
import type { Segment, TrackId } from "../audio/engine";
import { recordingSupported, releaseStream, requestStream, Take } from "../audio/microphone";
import { useStudio } from "./ui";
import { openDialog } from "./overlayStore";
import { createHistory } from "./history";
import * as storage from "./storage";
import type { ProjectData, StoredTake } from "./storage";

// Géométrie de la timeline d'origine
const X0 = 428;
const X1 = 1600;
const BAR_PX = 29;
const DEFAULT_PPS = BAR_PX / ((60 / 105) * 4);
const EDITOR_BINS = 760;
const MAX_TAKE_SECONDS = 600;
const VOCALS = ["lead", "comp", "double", "back", "adlib"] as const;

/** Une prise : le son d'origine n'est jamais modifié, seuls ces réglages changent. */
export type Clip = StoredTake & { track: TrackId; buffer: AudioBuffer };
type Beat = { buffer: AudioBuffer; audioId: string };
type Snapshot = { beat: Beat | null; takes: Clip[]; dbs: Record<string, number> };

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

let beat: Beat | null = null;
let takes: Clip[] = []; // tableau remplacé (jamais modifié) à chaque changement
let nextClipId = 1;
let counters: Record<string, number> = {};
const audioSources = new Map<string, Blob>(); // fichiers d'origine, pour la sauvegarde
const history = createHistory<Snapshot>(20);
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
  const at = clip.start + ((clip.recorded ? latencyMs : 0) + clip.shiftMs) / 1000;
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
  let end = beat?.buffer.duration ?? 0;
  for (const take of takes) {
    if (!take.active) continue;
    const p = placed(take);
    end = Math.max(end, p.at + p.duration);
  }
  return end;
}

const ppsFor = (duration: number) => (duration > 0 ? Math.min(DEFAULT_PPS, (X1 - X0) / duration) : DEFAULT_PPS);
const timelineEnd = () => contentEnd() || (X1 - X0) / get().pps;
const headSeconds = () => (get().head - X0) / get().pps;
const headAt = (seconds: number) => Math.min(X1, X0 + seconds * get().pps);
const activeTakes = (track: TrackId) => takes.filter((t) => t.track === track && t.active).sort((a, b) => a.start - b.start);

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
    const { buffer } = beat;
    const whole = { key: `beat${beat.audioId}`, buffer, at: 0, offset: 0, duration: buffer.duration };
    files.instr = {
      duration: buffer.duration,
      clip: cachedPeaks(`${whole.key}:c`, buffer, 0, buffer.duration, 420),
      editor: editorTrack([whole]),
    };
  }

  for (const id of VOCALS) {
    const segments = activeTakes(id).map(placed).filter((s) => s.duration > 0.01);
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

/** Gain de chaque piste audio (volume, Mute, Solo) : commun à la lecture et à l'export. */
function channelGains() {
  const channels = get().channels;
  const anySolo = channels.some((c: any) => c.solo && c.id !== "master" && c.id !== "stereo");
  const gains: Record<string, number> = {};
  for (const id of engine.AUDIO_TRACKS) {
    const channel = channels.find((c: any) => c.id === id);
    const audible = !channel.mute && (!anySolo || channel.solo) && channel.db > -60;
    gains[id] = audible ? 10 ** (channel.db / 20) : 0;
  }
  return gains;
}

function applyMix() {
  const gains = channelGains();
  for (const id of engine.AUDIO_TRACKS) engine.setVolume(id, gains[id]);
}

/* ---------- Transport ---------- */

function segmentsToPlay(exclude?: TrackId) {
  const tracks: Partial<Record<TrackId, Segment[]>> = {};
  if (beat) tracks.instr = [{ buffer: beat.buffer, at: 0, offset: 0, duration: beat.buffer.duration }];
  for (const id of VOCALS) if (id !== exclude) tracks[id] = activeTakes(id).map(placed);
  return tracks;
}

function playFrom(seconds: number) {
  stopPreview();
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
  stopPreview();

  const track = armed.id as TrackId;
  let start = Math.max(0, headSeconds());
  if (beat && start >= beat.buffer.duration - 0.05) start = 0;
  // Chaque enregistrement crée une nouvelle prise : rien n'est écrasé.
  void begin(track, start);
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
    commit(newTake(current.track, buffer, registerAudio(blob), { offset, start: current.start, duration, recorded: true }));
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

/* ---------- Prises ---------- */

const overlap = (a: Clip, b: Clip) =>
  a.track === b.track && a.start < b.start + b.duration - 0.02 && b.start < a.start + a.duration - 0.02;

function registerAudio(blob: Blob) {
  const id = `a${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  audioSources.set(id, blob);
  return id;
}

function newTake(
  track: TrackId,
  buffer: AudioBuffer,
  audioId: string,
  timing: Pick<Clip, "offset" | "start" | "duration" | "recorded">,
): Clip {
  const number = (counters[track] ?? 0) + 1;
  counters = { ...counters, [track]: number };
  return { id: nextClipId++, track, number, name: `Prise ${number}`, buffer, audioId, shiftMs: 0, active: true, ...timing };
}

/** La nouvelle prise devient active ; celles qu'elle recouvre restent disponibles. */
function commit(added: Clip) {
  remember();
  takes = [...takes.map((t) => (t.active && overlap(t, added) ? { ...t, active: false } : t)), added];
  changed();
  flushSave(); // un nouveau son est écrit sans attendre
  set({ head: headAt(added.start) });
}

/** Réactive, de la plus récente à la plus ancienne, les prises qui ne recouvrent aucune prise active. */
function fillGaps(list: Clip[]) {
  const out = [...list];
  for (const take of [...list].sort((a, b) => b.id - a.id)) {
    const index = out.findIndex((t) => t.id === take.id);
    if (!out[index].active && !out.some((t) => t.active && overlap(t, take))) out[index] = { ...out[index], active: true };
  }
  return out;
}

export const isBusy = () => !!session || micBusy;
export const beatDuration = () => beat?.buffer.duration ?? 0;

/** Prises du clip touché : toutes celles qui se chevauchent de proche en proche. */
export function getClipTakes(track: string, takeId: number): Clip[] {
  const list = takes.filter((t) => t.track === track);
  const first = list.find((t) => t.id === takeId);
  if (!first) return list.sort((a, b) => a.number - b.number);
  const group = new Set([first]);
  for (const member of group) for (const other of list) if (overlap(member, other)) group.add(other);
  return [...group].sort((a, b) => a.number - b.number);
}

export const getTake = (id: number) => takes.find((t) => t.id === id);

/** Modification des prises demandée par l'utilisateur. */
function editTakes(next: () => Clip[], record = true) {
  if (isBusy()) return;
  stopPreview();
  if (record) remember();
  takes = next();
  changed();
}

export function activateTake(id: number) {
  const chosen = getTake(id);
  if (!chosen || chosen.active) return;
  editTakes(() =>
    fillGaps(takes.map((t) => (t.id === id ? { ...t, active: true } : overlap(t, chosen) ? { ...t, active: false } : t))),
  );
  restartIfPlaying();
}

export function renameTake(id: number, name: string) {
  const clean = name.trim().slice(0, 40);
  if (!clean || getTake(id)?.name === clean) return;
  editTakes(() => takes.map((t) => (t.id === id ? { ...t, name: clean } : t)));
}

export function deleteTake(id: number) {
  const removed = getTake(id);
  if (!removed) return;
  editTakes(() => {
    const rest = takes.filter((t) => t.id !== id);
    return removed.active ? fillGaps(rest) : rest;
  });
  restartIfPlaying();
}

/** Calage d'une prise : entendu à la prochaine lecture, l'audio d'origine reste intact. */
export function setTakeShift(id: number, value: number) {
  const shiftMs = Math.min(500, Math.max(-500, Math.round(value)));
  const take = getTake(id);
  if (!take || take.shiftMs === shiftMs || isBusy()) return;
  gesture(`shift:${id}`);
  editTakes(() => takes.map((t) => (t.id === id ? { ...t, shiftMs } : t)), false);
}

export function removeBeat() {
  if (!beat || isBusy()) return;
  if (get().playing) pause();
  remember();
  beat = null;
  changed();
}

/* ---------- Écoute d'une prise seule ---------- */

let preview: AudioBufferSourceNode | null = null;

export function stopPreview() {
  if (!preview) return;
  preview.onended = null;
  try {
    preview.stop();
  } catch {
    /* déjà arrêtée */
  }
  preview.disconnect();
  preview = null;
  set({ previewId: null });
}

export function previewTake(id: number) {
  const same = get().previewId === id;
  stopPreview();
  const take = getTake(id);
  if (same || !take || isBusy()) return;
  if (get().playing) pause();
  engine.unlock();
  const context = engine.getContext();
  const segment = placed(take);
  preview = context.createBufferSource();
  preview.buffer = segment.buffer;
  preview.connect(context.destination);
  preview.onended = stopPreview;
  preview.start(0, segment.offset, segment.duration);
  set({ previewId: id });
}

/* ---------- Annuler / Rétablir ---------- */

const snapshot = (): Snapshot => ({
  beat,
  takes,
  dbs: Object.fromEntries(get().channels.map((c: any) => [c.id, c.db])),
});

let gestureKey: string | null = null;
let gestureTimer = 0;
let pointerDown = false;

const touch = () => set({ rev: get().rev + 1 });

function remember() {
  gestureKey = null;
  history.push(snapshot());
  touch();
}

/** Un glissement de curseur = une seule action. */
function gesture(key: string) {
  if (gestureKey !== key) {
    remember();
    gestureKey = key;
  }
  armGestureEnd();
}

function armGestureEnd() {
  clearTimeout(gestureTimer);
  if (!pointerDown) gestureTimer = window.setTimeout(() => (gestureKey = null), 600);
}

function travel(direction: "undo" | "redo") {
  if (isBusy()) return;
  const current = snapshot();
  const target = history[direction](current);
  if (!target) return;
  gestureKey = null;
  stopPreview();
  const soundChanged = target.beat !== current.beat || target.takes !== current.takes;
  if (soundChanged && get().playing) pause();
  beat = target.beat;
  takes = target.takes;
  set({ channels: get().channels.map((c: any) => (c.db === target.dbs[c.id] ? c : { ...c, db: target.dbs[c.id] ?? c.db })) });
  if (soundChanged) changed();
  else touch();
  get().notify(direction === "undo" ? "Action annulée" : "Action rétablie");
}

export const undo = () => travel("undo");
export const redo = () => travel("redo");
export const canUndo = () => !isBusy() && history.canUndo();
export const canRedo = () => !isBusy() && history.canRedo();

/** Après tout changement du contenu audio : affichage, mixage et sauvegarde. */
function changed() {
  refreshFiles();
  applyMix();
  touch();
  scheduleSave();
}

function restartIfPlaying() {
  if (get().playing) playFrom(engine.getPosition());
}

/* ---------- Sauvegarde automatique ---------- */

let canSave = false; // jamais avant la fin de la restauration
let dirty = false;
let saveTimer = 0;
let saving: Promise<void> = Promise.resolve();
let unreadable: StoredTake[] = []; // gardées telles quelles : on n'efface jamais un son illisible
let unreadableBeat: ProjectData["beat"] = null;
let defaults: Record<string, unknown> = {};

function projectData(): ProjectData {
  const state = get();
  return {
    version: 1,
    beat: beat ? { audioId: beat.audioId } : unreadableBeat,
    takes: [...takes.map(({ buffer: _buffer, ...rest }) => rest), ...unreadable],
    channels: state.channels.map(({ id, db, mute, solo, arm }: any) => ({ id, db, mute, solo, arm })),
    bpm: state.bpm,
    countInBars: state.countInBars,
    latency: latencyMs,
    nextId: nextClipId,
    counters,
  };
}

function reportSave(error?: unknown) {
  if (!error) return set({ saveState: "Sauvegardé", saveStamp: Date.now() });
  const full = (error as DOMException)?.name === "QuotaExceededError";
  const message = full ? "Stockage plein : projet non sauvegardé" : "Erreur : projet non sauvegardé";
  const first = get().saveState !== message;
  set({ saveState: message, saveStamp: Date.now() });
  if (first && full && !session) {
    openDialog({
      title: "Stockage plein",
      message:
        "Le projet n'a pas pu être sauvegardé. Supprimez des prises ou libérez de l'espace sur l'iPhone, puis modifiez un réglage pour réessayer.",
      cancel: "OK",
    });
  }
}

function flushSave() {
  clearTimeout(saveTimer);
  if (!canSave) return;
  dirty = false;
  saving = saving.then(async () => {
    try {
      await storage.saveProject(projectData(), audioSources);
      reportSave();
    } catch (error) {
      dirty = true;
      reportSave(error);
    }
  });
}

function scheduleSave() {
  if (!canSave) return;
  dirty = true;
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(flushSave, 250);
}

async function decodeStored(audioId: string) {
  const blob = await storage.loadAudio(audioId);
  const data = await blob.arrayBuffer();
  // Contexte hors ligne : aucun contexte de lecture n'est créé avant un toucher.
  const context = new OfflineAudioContext(1, 1, 48000);
  const buffer = await new Promise<AudioBuffer>((resolve, reject) => {
    context.decodeAudioData(data, resolve, reject);
  });
  audioSources.set(audioId, blob);
  return buffer;
}

async function restore() {
  navigator.storage?.persist?.().catch(() => {});
  try {
    const data = await storage.loadProject();
    if (data) {
      set({ restoring: true });
      if (data.beat) {
        try {
          beat = { audioId: data.beat.audioId, buffer: await decodeStored(data.beat.audioId) };
        } catch {
          unreadableBeat = data.beat;
        }
      }
      for (const stored of data.takes) {
        try {
          takes = [...takes, { ...stored, track: stored.track as TrackId, buffer: await decodeStored(stored.audioId) }];
        } catch {
          unreadable.push(stored);
        }
      }
      nextClipId = data.nextId;
      counters = data.counters;
      latencyMs = data.latency;
      save("2si-latency", latencyMs);
      set({
        bpm: data.bpm,
        countInBars: data.countInBars,
        channels: get().channels.map((c: any) => ({ ...c, ...data.channels.find((s) => s.id === c.id) })),
      });
      refreshFiles();
      applyMix();
      set({ head: X0 });
      if (unreadable.length || unreadableBeat) get().notify("Certains sons sauvegardés sont illisibles");
    }
    canSave = true;
  } catch {
    // On ne sauvegarde pas par-dessus un projet qu'on n'a pas pu lire.
    set({ saveState: "Erreur : sauvegarde indisponible dans ce navigateur", saveStamp: Date.now() });
  } finally {
    set({ restoring: false });
    touch();
  }
}

function wipe() {
  if (isBusy() || !canSave) return;
  stopPreview();
  if (get().playing) pause();
  clearTimeout(saveTimer);
  canSave = false;
  set({ restoring: true });
  saving = saving.then(async () => {
    try {
      await storage.clearProject();
    } catch (error) {
      canSave = true;
      set({ restoring: false });
      reportSave(error);
      return;
    }
    beat = null;
    takes = [];
    unreadable = [];
    unreadableBeat = null;
    counters = {};
    nextClipId = 1;
    latencyMs = 0;
    gestureKey = null;
    history.clear();
    audioSources.clear();
    peakCache.clear();
    try {
      for (const key of ["2si-latency", "2si-bpm", "2si-notes"]) localStorage.removeItem(key);
    } catch {
      /* stockage indisponible */
    }
    set({ ...defaults, restoring: false });
    set({ head: X0 });
    refreshFiles();
    applyMix();
    set({ head: X0 });
    touch();
    canSave = true;
    scheduleSave();
    get().notify("Nouveau projet");
  });
}

export function newProject() {
  if (isBusy()) return get().notify("Arrêtez d'abord l'enregistrement");
  openDialog({
    title: "Nouveau projet ?",
    message: "Le beat, les voix, toutes les prises et les réglages seront définitivement effacés.",
    confirm: "Tout effacer",
    cancel: "Annuler",
    onConfirm: wipe,
  });
}

/* ---------- Export ---------- */

export const getMix = () => ({ tracks: segmentsToPlay(), gains: channelGains(), seconds: contentEnd() });

export function prepareExport() {
  stopPreview();
  if (get().playing) pause();
}

/* ---------- Import (Bloc 1) ---------- */

async function loadFile(slot: "instr" | "lead", file: File) {
  let buffer: AudioBuffer;
  let original: Blob;
  try {
    original = new Blob([await file.arrayBuffer()], { type: file.type });
    buffer = await engine.decode(original);
  } catch {
    get().notify("Fichier audio illisible");
    return;
  }
  if (isBusy()) return;
  if (get().playing) pause();
  stopPreview();
  if (slot === "instr") {
    remember();
    beat = { buffer, audioId: registerAudio(original) };
    unreadableBeat = null;
    changed();
    flushSave();
  } else {
    commit(newTake("lead", buffer, registerAudio(original), { offset: 0, start: 0, duration: buffer.duration, recorded: false }));
  }
  set({ head: X0 });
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
  scheduleSave();
  if (session || !takes.length) return;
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
      if (keys.includes("db") && isAudio(id) && !isBusy()) gesture(`db:${id}`);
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

  set({ rev: 0, previewId: null, restoring: false, saveState: "", saveStamp: 0 });

  store.subscribe((state, previous) => {
    if (state.channels !== previous.channels) applyMix();
    if (state.channels !== previous.channels || state.bpm !== previous.bpm || state.countInBars !== previous.countInBars) {
      scheduleSave();
    }
  });

  window.addEventListener(
    "pointerdown",
    () => {
      pointerDown = true;
      gestureKey = null;
    },
    { capture: true, passive: true },
  );
  for (const event of ["pointerup", "pointercancel"]) {
    window.addEventListener(
      event,
      () => {
        pointerDown = false;
        armGestureEnd();
      },
      { capture: true, passive: true },
    );
  }
  const flushIfDirty = () => {
    if (dirty) flushSave();
  };
  document.addEventListener("visibilitychange", () => document.hidden && flushIfDirty());
  window.addEventListener("pagehide", flushIfDirty);

  applyMix();
  // Valeurs d'un projet vierge (« Nouveau projet »).
  const blank = get();
  defaults = {
    channels: blank.channels,
    bpm: original.bpm,
    countInBars: original.countInBars,
    notes: {},
    selected: original.selected,
    selectedTrack: original.selectedTrack,
    selectedRegion: null,
  };
  void restore();
}

install();
