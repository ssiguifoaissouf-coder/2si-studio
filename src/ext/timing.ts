/**
 * Conversions entre la grille musicale et le temps audio.
 *
 * L'interface d'origine dessine une « position de référence » : 428 px = mesure 1,
 * 29 px = 1 mesure. Les points de punch et les marqueurs sont stockés dans cette
 * unité musicale : ils suivent donc le BPM, sans jamais toucher à l'audio.
 */
export const REF_ORIGIN = 428;
export const REF_BAR = 29;
export const REF_END = 1600;
export const BPM_MIN = 60;
export const BPM_MAX = 200;
export const BEATS_PER_BAR = 4;

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const clampBpm = (v: number) => clamp(Math.round(Number.isFinite(v) ? v : 105), BPM_MIN, BPM_MAX);
export const barSeconds = (bpm: number) => (BEATS_PER_BAR * 60) / bpm;

export interface Grid {
  bpm: number;
  /** Décalage de la première mesure, en secondes. */
  gridOffset: number;
}

export const refToSeconds = (ref: number, g: Grid) => g.gridOffset + ((ref - REF_ORIGIN) / REF_BAR) * barSeconds(g.bpm);
export const secondsToRef = (s: number, g: Grid) => REF_ORIGIN + ((s - g.gridOffset) / barSeconds(g.bpm)) * REF_BAR;
export const barToSeconds = (bar: number, g: Grid) => g.gridOffset + bar * barSeconds(g.bpm);
/** Abscisse sur la timeline (même repère que la tête de lecture). */
export const secondsToX = (s: number, pps: number) => REF_ORIGIN + s * pps;
export const refToX = (ref: number, g: Grid, pps: number) => secondsToX(refToSeconds(ref, g), pps);
