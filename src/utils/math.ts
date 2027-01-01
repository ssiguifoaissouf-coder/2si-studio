export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const dbToGain = (db: number) => 10 ** (db / 20);

export const num = (v: unknown, fallback: number, min: number, max: number) =>
  typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : fallback;

/** Bruit pseudo-aléatoire reproductible : la réverbe exportée est identique à celle écoutée. */
export function seededNoise(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 2147483648 - 1;
  };
}
