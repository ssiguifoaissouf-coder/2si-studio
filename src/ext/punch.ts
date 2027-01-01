/** Punch in / out non destructif : tout est découpé APRÈS l'enregistrement. */

export const FADE = 0.01;
const HALF = FADE / 2;

export interface Segment {
  buffer: AudioBuffer;
  /** Position dans le morceau (s). */
  at: number;
  /** Début de lecture dans le buffer (s). */
  offset: number;
  duration: number;
  fadeIn?: number;
  fadeOut?: number;
}

/** Retire [inT, outT] d'un segment, avec un fondu enchaîné de 10 ms sur chaque bord. */
export function cutSegment<T extends Segment>(seg: T, inT: number, outT: number): Segment[] {
  const end = seg.at + seg.duration;
  if (end <= inT || seg.at >= outT) return [seg];
  const parts: Segment[] = [];
  if (seg.at < inT - HALF) {
    parts.push({ ...seg, duration: inT + HALF - seg.at, fadeOut: FADE });
  }
  if (end > outT + HALF) {
    const at = Math.max(seg.at, outT - HALF);
    parts.push({ ...seg, at, offset: seg.offset + (at - seg.at), duration: end - at, fadeIn: FADE });
  }
  return parts;
}

export interface Take {
  id: number;
  track: string;
  number: number;
  name: string;
  buffer: AudioBuffer;
  audioId: string;
  shiftMs: number;
  active: boolean;
  recorded: boolean;
  start: number;
  offset: number;
  duration: number;
  fadeIn?: number;
  fadeOut?: number;
  punch?: { replaced: number[]; fragments: number[] };
}

export interface PunchArgs {
  track: string;
  inT: number;
  /** Infinity si « Punch out » est décoché. */
  outT: number;
  /** Position du morceau au début de la capture utile. */
  recStart: number;
  buffer: AudioBuffer;
  audioId: string;
  /** Position de recStart dans le fichier enregistré. */
  bufferOffset: number;
  captured: number;
  /** Correction de latence appliquée aux prises enregistrées (s). */
  latency: number;
}

export type MakeTake = (track: string, buffer: AudioBuffer, audioId: string, props: Partial<Take>) => Take;

/** Renvoie la nouvelle liste de prises, ou null si rien n'a été capté entre les deux points. */
export function applyPunch(
  takes: Take[],
  a: PunchArgs,
  compensation: (t: Take) => number,
  makeTake: MakeTake,
): { takes: Take[]; at: number } | null {
  const capturedStart = a.recStart + a.latency;
  const capturedEnd = capturedStart + a.captured;
  const inT = Math.max(a.inT, capturedStart, 0);
  const outT = Math.min(a.outT, capturedEnd);
  if (outT - inT < 0.05) return null;

  // Créée en premier pour recevoir le numéro suivant (« Prise 2 »).
  const at = Math.max(inT - HALF, capturedStart, 0);
  const end = Math.min(outT + HALF, capturedEnd);
  const punched = makeTake(a.track, a.buffer, a.audioId, {
    recorded: true,
    start: at - a.latency,
    offset: a.bufferOffset + (at - capturedStart),
    duration: end - at,
    fadeIn: FADE,
    fadeOut: FADE,
  });

  const replaced: number[] = [];
  const fragments: Take[] = [];
  const next = takes.map((take) => {
    if (!take.active || take.track !== a.track) return take;
    const comp = compensation(take);
    const raw = take.start + comp;
    const skip = Math.max(0, -raw);
    const seg: Segment = {
      buffer: take.buffer,
      at: raw + skip,
      offset: take.offset + skip,
      duration: Math.max(0, take.duration - skip),
      fadeIn: take.fadeIn,
      fadeOut: take.fadeOut,
    };
    if (seg.at + seg.duration <= inT + HALF || seg.at >= outT - HALF) return take;
    replaced.push(take.id);
    for (const part of cutSegment(seg, inT, outT)) {
      fragments.push(
        makeTake(a.track, take.buffer, take.audioId, {
          name: `${take.name.replace(/ \(découpe\)$/, "").slice(0, 28)} (découpe)`,
          recorded: take.recorded,
          shiftMs: take.shiftMs,
          start: part.at - comp,
          offset: part.offset,
          duration: part.duration,
          fadeIn: part.fadeIn,
          fadeOut: part.fadeOut,
        }),
      );
    }
    // La prise d'origine reste intacte : elle est seulement désactivée.
    return { ...take, active: false };
  });

  punched.punch = { replaced, fragments: fragments.map((f) => f.id) };
  return { takes: [...next, ...fragments, punched], at: inT };
}

/** Supprimer une prise « punch » redonne la voix d'avant. */
export function restoreAfterDelete(takes: Take[], removed: Take): Take[] {
  const info = removed.punch;
  if (!info || !removed.active) return takes;
  return takes
    .filter((t) => !info.fragments.includes(t.id))
    .map((t) => (info.replaced.includes(t.id) ? { ...t, active: true } : t));
}
