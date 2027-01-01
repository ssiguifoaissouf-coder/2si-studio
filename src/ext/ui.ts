/**
 * Panneaux et éléments ajoutés. Ils utilisent le React et les composants
 * (carte, boutons) du studio : aucune seconde copie de React, même apparence.
 */
import type * as ReactNS from "react";
import { markerBar, markerBeat, markerBlocks, SECTION_COLORS, sortMarkers, type Marker } from "./markers";
import type { ExtSettings } from "./settings";
import { BPM_MAX, BPM_MIN, barSeconds, refToX, clamp, clampBpm, REF_BAR, secondsToRef, secondsToX, barToSeconds } from "./timing";

export type StudioState = ExtSettings & {
  bpm: number;
  countInBars: number;
  countIn: number;
  recording: boolean;
  pps: number;
  live: boolean;
  restoring: boolean;
  seek: (x: number) => void;
};

export interface UiDeps {
  React: typeof ReactNS;
  getState: () => StudioState;
  setState: (patch: Partial<StudioState>) => void;
  subscribe: (listener: () => void) => () => void;
  Button: ReactNS.ComponentType<{ onClick: () => void; primary?: boolean; disabled?: boolean; children?: ReactNS.ReactNode }>;
  /** Styles des fenêtres du studio (lus à l'affichage : déclarés plus loin dans son code). */
  styles: () => Record<"card" | "row" | "hint", ReactNS.CSSProperties>;
  setBpm: (bpm: number) => void;
  /** Position actuelle dans le morceau (s). */
  position: () => number;
  duration: () => number;
  /** Échelle de l'écran : permet des zones tactiles de 44 px réels. */
  scale: () => number;
  openPanel: (panel: string) => void;
  closePanel: () => void;
}

export function createUi(d: UiDeps) {
  const { React, Button } = d;
  const h = React.createElement;
  const useStudio = <T>(select: (s: StudioState) => T): T =>
    React.useSyncExternalStore(d.subscribe, () => select(d.getState()));

  const field: ReactNS.CSSProperties = {
    minHeight: 44,
    minWidth: 0,
    width: "100%",
    fontSize: 16,
    padding: "0 8px",
    borderRadius: 8,
    background: "#0b0c0e",
  };
  const label: ReactNS.CSSProperties = { marginTop: 12, fontWeight: 600 };
  const buttons = (items: [string, () => void, boolean?][], style?: ReactNS.CSSProperties) =>
    h(
      "div",
      { style: style ?? { ...d.styles().row, marginTop: 8 } },
      items.map(([text, onClick, primary]) => h(Button, { key: text, onClick, primary, children: text })),
    );
  const dialog = (title: string, value: string, ...children: ReactNS.ReactNode[]) =>
    h(
      "div",
      { style: d.styles().card, role: "dialog", "aria-label": title, onClick: (e: ReactNS.MouseEvent) => e.stopPropagation() },
      h(
        "div",
        { style: { display: "flex", justifyContent: "space-between", gap: 8, fontWeight: 600 } },
        h("span", null, title),
        h("span", { style: { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" } }, value),
      ),
      ...children,
    );

  /* ---------- Tempo / métronome / décompte ---------- */

  let taps: number[] = [];

  function TempoPanel() {
    const bpm = useStudio((s) => s.bpm);
    const volume = useStudio((s) => s.clickVolume);
    const offset = useStudio((s) => s.gridOffset);
    const countInBars = useStudio((s) => s.countInBars);
    const [text, setText] = React.useState<string | null>(null);

    const commit = () => {
      const n = Number(text);
      if (text !== null && text.trim() && Number.isFinite(n)) d.setBpm(clampBpm(n));
      setText(null);
    };
    const tap = () => {
      const now = performance.now();
      if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
      taps = [...taps, now].slice(-6);
      if (taps.length > 1) d.setBpm(clampBpm((60000 * (taps.length - 1)) / (now - taps[0])));
      setText(null);
    };
    const moveOffset = (ms: number) =>
      d.setState({ gridOffset: clamp(Math.round(offset * 1000 + ms), -10000, 120000) / 1000 });

    return dialog(
      "Tempo",
      `${bpm} BPM · 4/4`,
      h("input", {
        type: "number",
        inputMode: "numeric",
        "aria-label": "BPM",
        min: BPM_MIN,
        max: BPM_MAX,
        value: text ?? String(bpm),
        style: { ...field, marginTop: 10, textAlign: "center" },
        onChange: (e: ReactNS.ChangeEvent<HTMLInputElement>) => setText(e.target.value),
        onBlur: commit,
        onKeyDown: (e: ReactNS.KeyboardEvent) => e.key === "Enter" && commit(),
      }),
      buttons(
        [-5, -1, 1, 5].map((n): [string, () => void] => [n > 0 ? `+${n}` : `−${-n}`, () => d.setBpm(bpm + n)]),
      ),
      buttons([["Tap tempo", tap]]),
      h("div", { style: label }, `Volume du clic · ${volume} %`),
      h("input", {
        type: "range",
        className: "hslider",
        "aria-label": "Volume du métronome",
        min: 0,
        max: 100,
        value: volume,
        style: { width: "100%", height: 44, "--c": "#1e90ff", "--v": `${volume}%` } as ReactNS.CSSProperties,
        onChange: (e: ReactNS.ChangeEvent<HTMLInputElement>) => d.setState({ clickVolume: +e.target.value }),
      }),
      h("div", { style: label }, `Décalage de la première mesure · ${Math.round(offset * 1000)} ms`),
      buttons([-100, -10, 10, 100].map((n): [string, () => void] => [n > 0 ? `+${n}` : `−${-n}`, () => moveOffset(n)])),
      buttons([
        ["Mesure 1 ici", () => d.setState({ gridOffset: Math.round(d.position() * 1000) / 1000 })],
        ["Remettre à 0", () => d.setState({ gridOffset: 0 })],
      ]),
      h("div", { style: label }, "Compte à rebours"),
      buttons(
        ["Aucun", "1 mesure", "2 mesures"].map((t, i): [string, () => void, boolean] => [
          t,
          () => d.setState({ countInBars: i }),
          countInBars === i,
        ]),
      ),
      h("div", { style: d.styles().hint }, "Au casque, le clic n'est pas capté par le micro. Il n'est jamais exporté."),
      buttons([["OK", d.closePanel, true]], d.styles().row),
    );
  }

  /* ---------- Marqueurs ---------- */

  const patchMarker = (id: number, patch: Partial<Marker>) => {
    // Après une modification, les blocs se suivent : on oublie les fins d'origine.
    d.setState({
      markers: d.getState().markers.map((m) => ({ ...m, end: undefined, ...(m.id === id ? patch : {}) })),
    });
  };

  const currentRef = () => {
    const s = d.getState();
    const ref = secondsToRef(d.position(), s);
    const step = REF_BAR / 4;
    return Math.max(428, 428 + Math.round((ref - 428) / step) * step);
  };

  function addMarker() {
    const s = d.getState();
    const ref = currentRef();
    const id = s.markers.reduce((max, m) => Math.max(max, m.id), 0) + 1;
    const others = s.markers.map((m) => ({ ...m, end: undefined }));
    d.setState({ markers: sortMarkers([...others, { id, name: `Marqueur ${id}`, color: SECTION_COLORS.Intro, ref }]) });
    d.openPanel(`marker:${id}`);
  }

  function MarkerPanel({ id }: { id: number }) {
    const marker = useStudio((s) => s.markers.find((m) => m.id === id));
    if (!marker) return null;
    const move = (ref: number) => patchMarker(id, { ref: clamp(ref, 428, 428 + 999 * REF_BAR) });
    return dialog(
      "Marqueur",
      `mesure ${markerBar(marker)} · temps ${markerBeat(marker)}`,
      h("input", {
        "aria-label": "Nom du marqueur",
        value: marker.name,
        maxLength: 24,
        style: { ...field, marginTop: 10 },
        onChange: (e: ReactNS.ChangeEvent<HTMLInputElement>) =>
          patchMarker(id, { name: e.target.value, label: undefined }),
      }),
      buttons(
        Object.entries(SECTION_COLORS).map(([name, color]): [string, () => void] => [
          name,
          () => patchMarker(id, { name, color, label: undefined }),
        ]),
      ),
      h("div", { style: label }, "Déplacer"),
      buttons([
        ["− mesure", () => move(marker.ref - REF_BAR)],
        ["− temps", () => move(marker.ref - REF_BAR / 4)],
        ["+ temps", () => move(marker.ref + REF_BAR / 4)],
        ["+ mesure", () => move(marker.ref + REF_BAR)],
      ]),
      buttons([["Placer à la position actuelle", () => move(currentRef())]]),
      buttons(
        [
          [
            "Supprimer",
            () => {
              d.setState({ markers: d.getState().markers.filter((m) => m.id !== id) });
              d.closePanel();
            },
          ],
          ["OK", d.closePanel, true],
        ],
        d.styles().row,
      ),
    );
  }

  /** Contenu de l'onglet Marqueurs (mêmes lignes qu'avant + « Modifier »). */
  function MarkerList() {
    const markers = useStudio((s) => s.markers);
    const rowClass = "flex justify-between rounded bg-white/5 px-3 py-2 text-[16px] hover:bg-white/10";
    return h(
      "div",
      { style: { height: "100%", overflowY: "auto" } },
      sortMarkers(markers).map((m) =>
        h(
          "div",
          { key: m.id, className: "mb-1 flex", style: { gap: 4 } },
          h(
            "button",
            { className: rowClass, style: { flex: 1, minWidth: 0 }, onClick: () => {
              const s = d.getState();
              s.seek(Math.max(428, refToX(m.ref, s, s.pps)));
            } },
            h("span", { className: "truncate" }, m.name),
            h("span", { className: "text-zinc-400 whitespace-nowrap" }, "mesure ", markerBar(m)),
          ),
          h(
            "button",
            {
              className: "rounded bg-white/5 text-[16px] hover:bg-white/10",
              style: { width: 40 },
              "aria-label": `Modifier ${m.name}`,
              title: "Renommer, déplacer, supprimer",
              onClick: () => d.openPanel(`marker:${m.id}`),
            },
            "✎",
          ),
        ),
      ),
      h(
        "button",
        { className: `${rowClass} w-full`, style: { justifyContent: "center" }, onClick: addMarker },
        "+ Ajouter à la position actuelle",
      ),
    );
  }

  /* ---------- Poignées de boucle sur la règle ---------- */

  function CycleZone({ k, height }: { k: number; height: number }) {
    const s = useStudio((st) => st);
    const [drag, setDrag] = React.useState<{ a: number; b: number } | null>(null);
    if (!s.cycle || s.cycleIn === null || s.cycleOut === null) return null;
    const zone = drag ?? { a: s.cycleIn, b: s.cycleOut };
    const left = (bar: number) => (secondsToX(barToSeconds(bar, s), s.pps) - 424) * k;
    const x1 = left(zone.a);
    const x2 = left(zone.b);
    const hit = 44 / Math.max(0.1, d.scale());

    const handle = (side: "a" | "b") => {
      const x = side === "a" ? x1 : x2;
      return h(
        "div",
        {
          role: "slider",
          "aria-label": side === "a" ? "Début de boucle" : "Fin de boucle",
          "aria-valuenow": (side === "a" ? zone.a : zone.b) + 1,
          style: {
            position: "absolute",
            top: 0,
            left: side === "a" ? x - hit * 0.75 : x - hit * 0.25,
            width: hit,
            height: hit,
            zIndex: 11,
            touchAction: "none",
            cursor: "ew-resize",
          },
          onPointerDown: (e: ReactNS.PointerEvent<HTMLDivElement>) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            const startX = e.clientX;
            const origin = side === "a" ? zone.a : zone.b;
            const pxPerBar = barSeconds(s.bpm) * s.pps * k * d.scale();
            let next = { ...zone };
            const target = e.currentTarget;
            const onMove = (ev: PointerEvent) => {
              const bar = origin + Math.round((ev.clientX - startX) / pxPerBar);
              const min = Math.ceil(-s.gridOffset / barSeconds(s.bpm) - 1e-6);
              next =
                side === "a"
                  ? { a: clamp(bar, min, zone.b - 1), b: zone.b }
                  : { a: zone.a, b: clamp(bar, zone.a + 1, 999) };
              setDrag(next);
            };
            const onUp = () => {
              target.removeEventListener("pointermove", onMove);
              target.removeEventListener("pointerup", onUp);
              target.removeEventListener("pointercancel", onUp);
              setDrag(null);
              d.setState({ cycleIn: next.a, cycleOut: next.b });
            };
            target.addEventListener("pointermove", onMove);
            target.addEventListener("pointerup", onUp);
            target.addEventListener("pointercancel", onUp);
          },
        },
        h("div", {
          style: {
            position: "absolute",
            left: side === "a" ? hit * 0.75 : hit * 0.25 - 10,
            top: 0,
            width: 10,
            height,
            background: "#7cc4ff",
            borderRadius: side === "a" ? "3px 0 0 3px" : "0 3px 3px 0",
          },
        }),
      );
    };

    return h(
      React.Fragment,
      null,
      h("div", {
        style: {
          position: "absolute",
          left: x1,
          width: Math.max(0, x2 - x1),
          top: 0,
          height,
          background: "rgba(30,144,255,.35)",
          borderTop: "4px solid #1e90ff",
          pointerEvents: "none",
        },
      }),
      handle("a"),
      handle("b"),
    );
  }

  /* ---------- Grand chiffre du compte à rebours ---------- */

  function Countdown() {
    const beats = useStudio((s) => (s.recording && s.countIn > 0 ? Math.ceil(s.countIn - 1e-3) : 0));
    if (!beats) return null;
    return h(
      "div",
      {
        role: "timer",
        "aria-label": "Compte à rebours",
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 90,
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "min(45vh, 45vw)",
          fontWeight: 700,
          color: "rgba(255,255,255,.9)",
          textShadow: "0 0 30px #000, 0 0 8px #000",
          fontVariantNumeric: "tabular-nums",
        },
      },
      beats,
    );
  }

  /* ---------- Règle et grille ---------- */

  const barWidth = (s: StudioState) => barSeconds(s.bpm) * s.pps;
  /** Grille d'origine (105 BPM, sans décalage) : on garde exactement le dessin initial. */
  const isDefaultGrid = (s: StudioState) => Math.abs(barWidth(s) - REF_BAR) < 0.01 && Math.abs(s.gridOffset) < 1e-4;

  function rulerLabels(original: [number, string][]): [number, string][] {
    const s = d.getState();
    if (isDefaultGrid(s)) return original;
    const width = barWidth(s);
    const step = [1, 2, 4, 8, 16, 32].find((n) => n * width >= 170) ?? 64;
    const zero = secondsToX(s.gridOffset, s.pps);
    const out: [number, string][] = [];
    for (let bar = Math.max(0, Math.ceil((428 - zero) / width / step) * step); zero + bar * width < 1600; bar += step) {
      out.push([zero + bar * width, String(bar + 1)]);
    }
    return out;
  }

  function gridBackground(k: number, color: string, originalWidth: number) {
    const s = d.getState();
    if (isDefaultGrid(s)) return `repeating-linear-gradient(90deg,${color} 0 1px,transparent 1px ${originalWidth}px)`;
    const width = barWidth(s) * k;
    const shift = ((s.gridOffset * s.pps * k) % width + width) % width;
    return `repeating-linear-gradient(90deg,${color} ${shift}px ${shift + 1}px,transparent ${shift + 1}px ${shift + width}px)`;
  }

  return {
    TempoPanel,
    MarkerPanel,
    MarkerList,
    CycleZone,
    Countdown,
    addMarker,
    rulerLabels,
    gridBackground,
    blocks: () => {
      const s = d.getState();
      return markerBlocks(s.markers, s, s.pps);
    },
  };
}
