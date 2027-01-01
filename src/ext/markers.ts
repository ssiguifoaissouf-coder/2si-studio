import { REF_BAR, REF_END, REF_ORIGIN, refToX, type Grid } from "./timing";

export interface Marker {
  id: number;
  name: string;
  color: string;
  /** Position musicale (29 = 1 mesure, 428 = mesure 1). */
  ref: number;
  /** Texte court du bloc sur la règle, tant que le marqueur n'est pas renommé. */
  label?: string;
  /** Fin d'origine du bloc (rendu identique à la version précédente). */
  end?: number;
}

export const SECTION_COLORS: Record<string, string> = {
  Intro: "#6b6b70",
  Couplet: "#1a4cae",
  Refrain: "#b3222c",
  Pont: "#0b6e7a",
};

export const DEFAULT_MARKERS: Marker[] = [
  { id: 1, name: "Intro", color: SECTION_COLORS.Intro, ref: 424, end: 598 },
  { id: 2, name: "Couplet", color: SECTION_COLORS.Couplet, ref: 601, end: 889 },
  { id: 3, name: "Refrain", color: SECTION_COLORS.Refrain, ref: 892, end: 1119 },
  { id: 4, name: "Pont", color: SECTION_COLORS.Pont, ref: 1123, end: 1362 },
  { id: 5, name: "Refrain final", label: "Refrain", color: SECTION_COLORS.Refrain, ref: 1365, end: 1600 },
];

export const sortMarkers = (list: Marker[]) => [...list].sort((a, b) => a.ref - b.ref);

/** Numéro de mesure affiché dans la liste. */
export const markerBar = (m: Marker) => Math.floor((Math.max(REF_ORIGIN, m.ref) - REF_ORIGIN) / REF_BAR + 0.02) + 1;
export const markerBeat = (m: Marker) =>
  Math.floor(((((Math.max(REF_ORIGIN, m.ref) - REF_ORIGIN) / REF_BAR + 0.02) % 1) + 1) * 4) % 4 + 1;

export function markerBlocks(list: Marker[], grid: Grid, pps: number) {
  const sorted = sortMarkers(list);
  return sorted.map((m, i) => {
    const next = sorted[i + 1];
    const endRef = next ? Math.min(m.end ?? Infinity, next.ref - 3) : Math.max(m.end ?? REF_END, m.ref + REF_BAR);
    const x1 = refToX(m.ref, grid, pps);
    return {
      id: m.id,
      name: m.label ?? m.name,
      color: m.color,
      x1,
      x2: Math.max(x1 + 4, refToX(endRef, grid, pps)),
    };
  });
}
