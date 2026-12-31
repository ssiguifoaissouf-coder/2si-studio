/* Export du mix : rendu hors ligne (mêmes segments et gains que la lecture) puis WAV stéréo 16 bits. */
import { AUDIO_TRACKS, type Segment, type TrackId } from "./engine";

const RATE = 48000;
const CHUNK = RATE * 2;

const pause = () => new Promise((resolve) => setTimeout(resolve, 0));

export async function renderMix(
  tracks: Partial<Record<TrackId, Segment[]>>,
  gains: Record<string, number>,
  seconds: number,
  onProgress: (ratio: number) => void,
): Promise<Blob> {
  const length = Math.ceil(seconds * RATE);
  const context = new OfflineAudioContext(2, length, RATE);

  for (const id of AUDIO_TRACKS) {
    const gain = context.createGain();
    gain.gain.value = gains[id] ?? 1;
    gain.connect(context.destination);
    for (const segment of tracks[id] ?? []) {
      if (segment.duration <= 0.005) continue;
      const source = context.createBufferSource();
      source.buffer = segment.buffer;
      source.connect(gain);
      source.start(segment.at, segment.offset, segment.duration);
    }
  }

  // Points d'arrêt du rendu pour afficher la progression (facultatif selon le navigateur).
  for (let i = 1; i < 10; i++) {
    try {
      context
        .suspend((seconds * i) / 10)
        .then(async () => {
          onProgress((i / 10) * 0.7);
          await pause();
          await context.resume();
        })
        .catch(() => {});
    } catch {
      break;
    }
  }

  const rendered = await context.startRendering();
  onProgress(0.7);
  await pause();

  const channels = [rendered.getChannelData(0), rendered.getChannelData(1)];
  let peak = 0;
  for (const data of channels) {
    for (let i = 0; i < data.length; i++) {
      const value = Math.abs(data[i]);
      if (value > peak) peak = value;
    }
  }
  // Le niveau global n'est réduit que si le mix dépasse 0 dB.
  const scale = peak > 1 ? 1 / peak : 1;

  const bytes = length * 4;
  const view = new DataView(new ArrayBuffer(44 + bytes));
  const text = (at: number, value: string) => {
    for (let i = 0; i < value.length; i++) view.setUint8(at + i, value.charCodeAt(i));
  };
  text(0, "RIFF");
  view.setUint32(4, 36 + bytes, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 2, true); // stéréo
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 4, true);
  view.setUint16(32, 4, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, bytes, true);

  const sample = (value: number) => Math.max(-32768, Math.min(32767, Math.round(value * scale * 32767)));
  for (let start = 0; start < length; start += CHUNK) {
    const end = Math.min(length, start + CHUNK);
    for (let i = start; i < end; i++) {
      view.setInt16(44 + i * 4, sample(channels[0][i]), true);
      view.setInt16(46 + i * 4, sample(channels[1][i]), true);
    }
    onProgress(0.7 + (end / length) * 0.3);
    await pause();
  }

  return new Blob([view.buffer], { type: "audio/wav" });
}
