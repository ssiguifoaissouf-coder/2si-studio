/* Une prise micro : getUserMedia + MediaRecorder. Le micro ne va que vers un analyseur (niveaux). */
import { analyserPeak, getContext, setAudioSession } from "./engine";

const FORMATS = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm"];

export function recordingSupported() {
  return !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";
}

/** Doit être appelée directement dans le gestionnaire du toucher. */
export function requestStream(): Promise<MediaStream> {
  setAudioSession("play-and-record");
  return navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  });
}

export function releaseStream(stream: MediaStream) {
  stream.getTracks().forEach((track) => {
    track.onended = null;
    track.onmute = null;
    track.stop();
  });
  setAudioSession("playback");
}

export class Take {
  private chunks: Blob[] = [];
  private recorder: MediaRecorder;
  private source: MediaStreamAudioSourceNode;
  private analyser: AnalyserNode;
  /** Instant du contexte audio correspondant au début du fichier. */
  startTime = 0;

  constructor(private stream: MediaStream, onInterrupted: () => void) {
    const context = getContext();
    const mimeType = FORMATS.find((type) => MediaRecorder.isTypeSupported(type));
    this.recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    this.recorder.ondataavailable = (event) => {
      if (event.data.size) this.chunks.push(event.data);
    };
    this.recorder.onerror = onInterrupted;
    this.source = context.createMediaStreamSource(stream);
    this.analyser = context.createAnalyser();
    this.analyser.fftSize = 2048;
    this.source.connect(this.analyser); // aucune liaison vers destination : pas de larsen

    for (const track of stream.getAudioTracks()) {
      track.onended = onInterrupted;
      track.onmute = () => {
        setTimeout(() => track.muted && onInterrupted(), 1000);
      };
    }
  }

  start(): Promise<void> {
    const context = getContext();
    return new Promise((resolve) => {
      let done = false;
      const ready = () => {
        if (done) return;
        done = true;
        this.startTime = context.currentTime;
        resolve();
      };
      this.recorder.onstart = ready;
      setTimeout(ready, 600);
      this.recorder.start(500); // morceaux réguliers : rien n'est perdu en cas d'interruption
    });
  }

  peak() {
    return analyserPeak(this.analyser);
  }

  /** Arrête l'enregistreur, coupe le micro et renvoie le son capté. */
  async stop(): Promise<Blob> {
    if (this.recorder.state !== "inactive") {
      await new Promise<void>((resolve) => {
        this.recorder.onstop = () => resolve();
        setTimeout(resolve, 1500);
        try {
          this.recorder.stop();
        } catch {
          resolve();
        }
      });
    }
    this.source.disconnect();
    releaseStream(this.stream);
    return new Blob(this.chunks, { type: this.recorder.mimeType || this.chunks[0]?.type });
  }
}
