import { BAR_PX, OUTPUT_IDS, Pm, TL_START, k0 } from "./data.js";

export const REGION_DEFAULTS = { source: "Originale", quant: "Désactivé", swing: 0, transpose: 0, velocity: 0 };
export const SOURCES = ["Originale", "Alternative A", "Alternative B"];
export const QUANTS = ["Désactivé", "1/4", "1/8", "1/16"];
export const AUTOMATION_MODES = ["Read", "Touch", "Latch", "Write", "Off"];
export const SENDS = [
  ["none", "Aucun"],
  ["bus1", "Bus 1"],
  ["bus2", "Bus 2"],
];
export const OUTPUTS = [
  ["stereo", "Stereo Out"],
  ["bus1", "Bus 1"],
];
/** Bus -> tranche qui le reçoit. */
export const BUS_CHANNEL = { bus1: "delay", bus2: "reverb" };

export const regionKey = (track, name) => `${track}:${name}`;
export const regionParams = (regions, track, name) => regions[regionKey(track, name)] ?? REGION_DEFAULTS;

/** Région sélectionnée, sinon la région principale de la piste active. */
export function activeRegion({ selectedRegion, selectedTrack, tracks }) {
  if (selectedRegion) return selectedRegion;
  const track = tracks.find((t) => t.id === selectedTrack);
  return track?.clip ? { track: track.id, name: track.clip } : null;
}

/** Position affichée d'une région après quantification + swing (non destructif). */
export function quantizedStart(x, { quant, swing }) {
  if (quant === "Désactivé") return x;
  const step = BAR_PX / Number(quant.split("/")[1]);
  return TL_START + Math.round((x - TL_START) / step) * step + (swing / 100) * (step / 2);
}

export const velocityGain = (velocity) => Math.max(0.15, 1 + velocity / 140);

export function regionBadges(p) {
  return [
    p.source !== "Originale" && p.source.replace("Alternative", "Alt."),
    p.quant !== "Désactivé" && `Q ${p.quant}${p.swing ? ` · sw ${p.swing}%` : ""}`,
    p.transpose !== 0 && `${p.transpose > 0 ? "+" : ""}${p.transpose} st`,
    p.velocity !== 0 && `Vél ${p.velocity > 0 ? "+" : ""}${p.velocity}`,
  ].filter(Boolean);
}

export const firstFreeSlot = (channel) => Math.max(0, channel?.inserts.findIndex((p) => !p) ?? 0);

/** Niveau du Master avant et après limiteur (dB). */
export function masterStage(channels, limiter) {
  const pre = channels.find((c) => c.id === "master").db + (limiter.on ? limiter.gain : 0);
  const out = limiter.on ? Math.min(pre, limiter.ceiling) : pre;
  return { pre, out, reduction: pre - out };
}

/** Niveau simulé d'un VU-mètre (0..1). */
export function channelLevel(state, id, side = 0) {
  const { channels, tracks, regions, limiter, playing, tick } = state;
  const channel = channels.find((c) => c.id === id);
  if (!channel) return 0;
  const audible = (c) => k0(channels, c.id);

  // Un bus n'a de signal que si une tranche audible l'alimente.
  const bus = Object.keys(BUS_CHANNEL).find((b) => BUS_CHANNEL[b] === id);
  if (bus && !channels.some((c) => c.id !== id && (c.send === bus || c.output === bus) && audible(c))) return 0;
  if (channel.output === "bus1" && id !== "delay" && !audible(channels.find((c) => c.id === "delay"))) return 0;
  if (id === "stereo" && !audible(channels.find((c) => c.id === "master"))) return 0;

  let db = channel.db;
  const track = tracks.find((t) => t.id === id);
  if (track) db += regionParams(regions, id, track.clip).velocity / 10;
  if (id === "master") db = masterStage(channels, limiter).out;
  if (id === "stereo") db = channel.db + masterStage(channels, limiter).out;

  const adjusted = channels.map((c) => (c.id === id ? { ...c, db: Math.min(6, db) } : c));
  const level = Pm(adjusted, id, playing, tick, side);
  // Le plafond du limiteur borne aussi les crêtes affichées.
  if (limiter.on && OUTPUT_IDS.includes(id)) {
    const top = 0.72 + Math.min(0, limiter.ceiling + Math.min(0, id === "stereo" ? channel.db : 0)) * 0.022;
    return Math.min(level, top + 0.02);
  }
  return level;
}
