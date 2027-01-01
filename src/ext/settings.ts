/** Réglages ajoutés à la sauvegarde automatique. */
import { DEFAULT_MARKERS, type Marker } from "./markers";

export interface ExtSettings {
  metronome: boolean;
  clickVolume: number;
  gridOffset: number;
  cycle: boolean;
  /** Bornes de boucle en mesures (0 = mesure 1). null = pas encore choisie. */
  cycleIn: number | null;
  cycleOut: number | null;
  punchInOn: boolean;
  punchIn: number;
  punchOutOn: boolean;
  punchOut: number;
  punchGrid: string;
  autoPunch: boolean;
  markers: Marker[];
}

export const defaultSettings = (): ExtSettings => ({
  metronome: false,
  clickVolume: 70,
  gridOffset: 0,
  cycle: false,
  cycleIn: null,
  cycleOut: null,
  punchInOn: true,
  punchIn: 892,
  punchOutOn: true,
  punchOut: 892 + 8 * 29,
  punchGrid: "1 1",
  autoPunch: false,
  markers: DEFAULT_MARKERS.map((m) => ({ ...m })),
});

export const SETTING_KEYS = Object.keys(defaultSettings()) as (keyof ExtSettings)[];

export const serializeSettings = (state: ExtSettings): Partial<ExtSettings> =>
  Object.fromEntries(SETTING_KEYS.map((k) => [k, state[k]]));

/** Les anciennes sauvegardes (sans ces champs) reçoivent les valeurs par défaut. */
export function restoreSettings(saved: Partial<ExtSettings> | undefined): ExtSettings {
  const base = defaultSettings();
  if (!saved) return base;
  const out = { ...base };
  for (const key of SETTING_KEYS) {
    const value = saved[key];
    if (value !== undefined) Object.assign(out, { [key]: value });
  }
  if (!Array.isArray(out.markers)) out.markers = base.markers;
  return out;
}
