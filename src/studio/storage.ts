/* Sauvegarde du projet dans IndexedDB : les réglages d'un côté, les fichiers audio de l'autre. */

export type StoredTake = {
  id: number;
  track: string;
  number: number;
  name: string;
  audioId: string;
  offset: number;
  start: number;
  duration: number;
  recorded: boolean;
  shiftMs: number;
  active: boolean;
};

export type ProjectData = {
  version: 1;
  beat: { audioId: string } | null;
  takes: StoredTake[];
  channels: { id: string; db: number; mute: boolean; solo: boolean; arm: boolean }[];
  bpm: number;
  countInBars: number;
  latency: number;
  nextId: number;
  counters: Record<string, number>;
};

/* ArrayBuffer plutôt que Blob : plus fiable dans Safari. */
type StoredAudio = { data: ArrayBuffer; type: string };

const DB_NAME = "2si-studio";
const PROJECT = "project";
const AUDIO = "audio";
const KEY = "current";

let database: Promise<IDBDatabase> | null = null;
let storedAudio = new Set<string>();

function open(): Promise<IDBDatabase> {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(PROJECT);
      request.result.createObjectStore(AUDIO);
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onclose = () => (database = null);
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  }).catch((error) => {
    database = null;
    throw error;
  });
  return database;
}

const result = <T>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const finished = (transaction: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });

/** iOS peut couper la connexion après une mise en arrière-plan : on la rouvre une fois. */
async function retry<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if ((error as DOMException)?.name === "QuotaExceededError") throw error;
    database?.then((db) => db.close()).catch(() => {});
    database = null;
    return work();
  }
}

export function loadProject() {
  return retry(async () => {
    const transaction = (await open()).transaction([PROJECT, AUDIO], "readonly");
    const project = result<ProjectData | undefined>(transaction.objectStore(PROJECT).get(KEY));
    const keys = result(transaction.objectStore(AUDIO).getAllKeys());
    storedAudio = new Set((await keys).map(String));
    return (await project) ?? null;
  });
}

export async function loadAudio(audioId: string): Promise<Blob> {
  const transaction = (await open()).transaction(AUDIO, "readonly");
  const stored = await result<StoredAudio | undefined>(transaction.objectStore(AUDIO).get(audioId));
  if (!stored) throw new Error("audio absent");
  return new Blob([stored.data], { type: stored.type });
}

/** Écrit le projet et les nouveaux fichiers en une seule transaction, et retire les fichiers inutilisés. */
export function saveProject(project: ProjectData, sources: Map<string, Blob>) {
  return retry(async () => {
    const referenced = new Set(project.takes.map((take) => take.audioId));
    if (project.beat) referenced.add(project.beat.audioId);

    // Lecture des octets AVANT la transaction (elle se fermerait pendant l'attente).
    const added: [string, StoredAudio][] = [];
    for (const id of referenced) {
      const blob = sources.get(id);
      if (!storedAudio.has(id) && blob) added.push([id, { data: await blob.arrayBuffer(), type: blob.type }]);
    }
    const removed = [...storedAudio].filter((id) => !referenced.has(id));

    const transaction = (await open()).transaction([PROJECT, AUDIO], "readwrite");
    const done = finished(transaction);
    const audio = transaction.objectStore(AUDIO);
    removed.forEach((id) => audio.delete(id));
    added.forEach(([id, value]) => audio.put(value, id));
    transaction.objectStore(PROJECT).put(project, KEY);
    await done;

    removed.forEach((id) => storedAudio.delete(id));
    added.forEach(([id]) => storedAudio.add(id));
  });
}

export function clearProject() {
  return retry(async () => {
    const transaction = (await open()).transaction([PROJECT, AUDIO], "readwrite");
    const done = finished(transaction);
    transaction.objectStore(PROJECT).clear();
    transaction.objectStore(AUDIO).clear();
    await done;
    storedAudio.clear();
  });
}
