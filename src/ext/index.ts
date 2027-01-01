/**
 * Les 5 fonctionnalités ajoutées à 2SI Studio. Le studio d'origine
 * (src/legacy/studio.js) n'appelle que les fonctions exposées ici.
 */
import { markerBlocks } from "./markers";
import { applyPunch, restoreAfterDelete, type Take } from "./punch";
import { defaultSettings, restoreSettings, serializeSettings, SETTING_KEYS } from "./settings";
import { createTransport, playClick, scheduleSource } from "./transport";
import { barSeconds, barToSeconds, clampBpm, REF_BAR, refToSeconds, refToX, secondsToRef } from "./timing";
import { createUi, type StudioState, type UiDeps } from "./ui";

export interface ExtensionDeps extends Omit<UiDeps, "subscribe"> {
  /** Abonnement au store : (état, état précédent). */
  subscribeStore: (listener: (s: StudioState & Playback, previous: StudioState & Playback) => void) => () => void;
  save: () => void;
  restartPlayback: (from: number) => void;
  notify: (message: string) => void;
}

type Playback = { playing: boolean };

export interface PunchPlan {
  inT: number;
  outT: number;
  recStart: number;
}

export function createExtension(d: ExtensionDeps) {
  const transport = createTransport(() => {
    const s = d.getState();
    return { enabled: s.metronome, volume: s.clickVolume, bpm: s.bpm, gridOffset: s.gridOffset };
  });
  const ui = createUi({ ...d, subscribe: (listener) => d.subscribeStore(listener) });

  /** Zone par défaut : la section où se trouve la tête de lecture. */
  function defaultZone() {
    const s = d.getState();
    const ref = secondsToRef(d.position(), s);
    const blocks = markerBlocks(s.markers, { bpm: 105, gridOffset: 0 }, 29 / barSeconds(105));
    const index = blocks.reduce((found, b, i) => (ref >= b.x1 - 3 ? i : found), 0);
    const startRef = blocks[index]?.x1 ?? 428;
    const endRef = blocks[index + 1]?.x1 ?? startRef + 8 * REF_BAR;
    let a = Math.max(0, Math.round((startRef - 428) / REF_BAR));
    let b = Math.max(a + 1, Math.round((endRef - 428) / REF_BAR));
    const duration = d.duration();
    if (duration > 0) {
      const last = Math.max(1, Math.ceil((duration - s.gridOffset) / barSeconds(s.bpm) - 0.05));
      if (a >= last) a = Math.max(0, last - 4);
      b = Math.max(a + 1, Math.min(b, last));
    }
    return { cycleIn: a, cycleOut: b };
  }

  function loopRange() {
    const s = d.getState();
    if (!s.cycle || s.recording || s.cycleIn === null || s.cycleOut === null) return null;
    return { a: Math.max(0, barToSeconds(s.cycleIn, s)), b: barToSeconds(s.cycleOut, s) };
  }

  d.subscribeStore((s, previous) => {
    const changed = (key: keyof (StudioState & Playback)) => s[key] !== previous[key];
    if (SETTING_KEYS.some(changed)) d.save();
    if (s.cycle && s.cycleIn === null) {
      d.setState(defaultZone());
      return;
    }
    if (
      s.playing &&
      previous.playing &&
      !s.recording &&
      (changed("cycle") || (s.cycle && (changed("cycleIn") || changed("cycleOut") || changed("bpm") || changed("gridOffset"))))
    ) {
      let from = transport.position();
      const range = loopRange();
      if (range && from >= range.b) from = range.a;
      d.restartPlayback(from);
    }
    const punchEdited = changed("punchInOn") || changed("punchIn") || changed("punchOutOn") || changed("punchOut");
    if (punchEdited && !s.autoPunch && !s.restoring && !previous.restoring) d.notify("Cochez « Auto Punch » pour enregistrer entre ces points");
  });

  /** Prépare un enregistrement punch. Renvoie un message d'erreur, un plan, ou null (prise normale). */
  function planPunch(position: number): PunchPlan | string | null {
    const s = d.getState();
    if (!s.autoPunch) return null;
    const inT = Math.max(0, s.punchInOn ? refToSeconds(s.punchIn, s) : position);
    const outT = s.punchOutOn ? refToSeconds(s.punchOut, s) : Infinity;
    if (outT <= inT + 0.05) return "Le punch out doit être après le punch in";
    return { inT, outT, recStart: Math.max(0, inT - 2 * barSeconds(s.bpm)) };
  }

  return {
    ui,
    transport,
    scheduleSource,
    click: (ctx: AudioContext, when: number, accent: boolean) => playClick(ctx, when, accent, d.getState().clickVolume),
    loopRange,
    /** Départ de la lecture avec Cycle actif : dans la zone. */
    playFrom(position: number) {
      const range = loopRange();
      return range && (position < range.a - 0.01 || position >= range.b - 0.01) ? range.a : position;
    },
    planPunch,
    /** Avec décompte, on part du début de la mesure en cours. */
    recordStart(position: number) {
      const s = d.getState();
      if (!s.countInBars) return position;
      const bar = Math.floor((position - s.gridOffset) / barSeconds(s.bpm) + 0.02);
      return Math.max(0, barToSeconds(bar, s));
    },
    applyPunch,
    restoreAfterDelete: (takes: Take[], removed: Take) => restoreAfterDelete(takes, removed),
    punchX: (ref: number) => {
      const s = d.getState();
      return refToX(ref, s, s.pps);
    },
    clampBpm,
    defaults: defaultSettings,
    restore: restoreSettings,
    serialize: serializeSettings,
  };
}
