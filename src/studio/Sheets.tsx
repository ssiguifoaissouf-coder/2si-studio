/* Fenêtres « Édition », prises d'un clip, calage, export, et témoin de sauvegarde. */
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { renderMix } from "../audio/wav";
import { backdrop, box, Button, hint, row, Stepper } from "./controls";
import * as studio from "./controller";
import type { Clip } from "./controller";
import { closeSheet, openSheet, type Sheet } from "./overlayStore";
import { useStudio } from "./ui";

function useValue<T>(select: (state: any) => T): T {
  return useSyncExternalStore(useStudio.subscribe, () => select(useStudio.getState()));
}

const wide: CSSProperties = { ...box, width: "min(360px, 100%)" };
const title: CSSProperties = { fontWeight: 700 };

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(1).padStart(4, "0")}`;
const signed = (ms: number) => `${ms > 0 ? "+" : ""}${ms} ms`;

function close() {
  studio.stopPreview();
  closeSheet();
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={backdrop} onClick={close}>
      <div style={wide} role="dialog" aria-label={label} onClick={(e) => e.stopPropagation()}>
        <div style={title}>{label}</div>
        {children}
      </div>
    </div>
  );
}

function History() {
  return (
    <div style={row}>
      <Button onClick={studio.undo} disabled={!studio.canUndo()}>
        ↶ Annuler
      </Button>
      <Button onClick={studio.redo} disabled={!studio.canRedo()}>
        ↷ Rétablir
      </Button>
    </div>
  );
}

function EditSheet() {
  const channels = useValue((s) => s.channels);
  const recording = useValue((s) => s.recording);
  const state = useStudio.getState();
  // Les deux actions de l'ancien menu « Édition » sont conservées à l'identique.
  const disarm = () => {
    channels.forEach((c: any) => state.update(c.id, { arm: false }));
    close();
  };
  const unmute = () => {
    channels.forEach((c: any) => state.update(c.id, { mute: false, solo: false }));
    close();
  };
  return (
    <Frame label="Édition">
      <History />
      <div style={row}>
        <Button onClick={disarm} disabled={recording}>
          Tout désarmer
        </Button>
        <Button onClick={unmute}>Réactiver toutes les pistes</Button>
      </div>
      <div style={row}>
        <Button primary disabled={studio.isBusy()} onClick={() => openSheet({ type: "export" })}>
          Exporter en WAV
        </Button>
        <Button
          disabled={studio.isBusy()}
          onClick={() => {
            studio.stopPreview();
            studio.newProject();
          }}
        >
          Nouveau projet
        </Button>
      </div>
      <SaveLine />
      <div style={row}>
        <Button onClick={close}>Fermer</Button>
      </div>
    </Frame>
  );
}

function SaveLine() {
  const state = useValue((s) => s.saveState);
  return state ? <div style={{ ...hint, color: state === "Sauvegardé" ? "#a1a1aa" : "#f87171" }}>{state}</div> : null;
}

function TakeRow({ take }: { take: Clip }) {
  const playing = useValue((s) => s.previewId === take.id);
  const [name, setName] = useState<string | null>(null);
  const confirmName = () => {
    if (name !== null) studio.renameTake(take.id, name);
    setName(null);
  };
  return (
    <div
      style={{
        marginTop: 10,
        padding: 8,
        borderRadius: 10,
        background: "#1c1d20",
        border: take.active ? "1px solid #1e90ff" : "1px solid rgba(255,255,255,.1)",
      }}
    >
      {name === null ? (
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontWeight: 600, overflowWrap: "anywhere" }}>{take.name}</span>
          <span style={{ color: "#a1a1aa", fontSize: 12, textAlign: "right" }}>
            à {clock(take.start)} · {clock(take.duration)}
            {take.shiftMs ? ` · ${signed(take.shiftMs)}` : ""}
          </span>
        </div>
      ) : (
        <form
          style={{ display: "flex", gap: 8 }}
          onSubmit={(e) => {
            e.preventDefault();
            confirmName();
          }}
        >
          <input
            autoFocus
            aria-label="Nom de la prise"
            value={name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
            // 16 px : évite le zoom automatique de Safari.
            style={{ flex: 1, minWidth: 0, minHeight: 44, fontSize: 16, padding: "0 8px", borderRadius: 8, background: "#0b0c0e" }}
          />
          <button type="submit" style={{ minWidth: 56, minHeight: 44, borderRadius: 8, fontWeight: 600, background: "#1668d9" }}>
            OK
          </button>
        </form>
      )}
      <div style={{ ...row, marginTop: 8 }}>
        <Button onClick={() => studio.previewTake(take.id)}>{playing ? "■ Stop" : "▶ Écouter"}</Button>
        <Button primary={take.active} disabled={take.active} onClick={() => studio.activateTake(take.id)}>
          {take.active ? "✓ Active" : "Choisir"}
        </Button>
      </div>
      <div style={{ ...row, marginTop: 8 }}>
        <Button
          onClick={() => {
            studio.stopPreview();
            openSheet({ type: "shift", track: take.track, takeId: take.id });
          }}
        >
          Calage
        </Button>
        <Button onClick={() => setName(take.name)}>Renommer</Button>
        <Button onClick={() => studio.deleteTake(take.id)}>Supprimer</Button>
      </div>
    </div>
  );
}

function ClipSheet({ track, takeId }: { track: string; takeId: number }) {
  const trackName = useValue((s) => s.tracks.find((t: any) => t.id === track)?.name ?? track);
  // La liste est mémorisée : elle reste affichée même si la prise touchée est supprimée.
  const known = useRef(new Set<number>());
  const anchor = studio.getTake(takeId) ? takeId : [...known.current].find((id) => studio.getTake(id));
  // Après suppression du clip touché, on ne bascule pas sur les prises d'un autre clip.
  const current = anchor === undefined && known.current.size ? [] : studio.getClipTakes(track, anchor ?? 0);
  current.forEach((t) => known.current.add(t.id));
  const takes = [...known.current]
    .map(studio.getTake)
    .filter((t): t is Clip => !!t)
    .sort((a, b) => a.number - b.number);
  const importFile = (slot: "instr" | "lead") => {
    close();
    useStudio.getState().importFile(slot);
  };

  return (
    <Frame label={track === "instr" ? trackName : `Prises · ${trackName}`}>
      {track === "instr" ? (
        <>
          <div style={hint}>{studio.beatDuration() ? `Beat importé · ${clock(studio.beatDuration())}` : "Aucun beat importé."}</div>
          <div style={row}>
            <Button onClick={() => importFile("instr")}>Importer un beat</Button>
            {studio.beatDuration() > 0 && <Button onClick={studio.removeBeat}>Retirer le beat</Button>}
          </div>
        </>
      ) : (
        <>
          {takes.map((take) => (
            <TakeRow key={take.id} take={take} />
          ))}
          {!takes.length && <div style={hint}>Aucune prise sur cette piste.</div>}
          {track === "lead" && (
            <div style={row}>
              <Button onClick={() => importFile("lead")}>Importer une voix</Button>
            </div>
          )}
        </>
      )}
      <History />
      <div style={row}>
        <Button onClick={() => openSheet({ type: "edit" })}>Projet / Export</Button>
        <Button onClick={close}>Fermer</Button>
      </div>
    </Frame>
  );
}

function ShiftSheet({ track, takeId }: { track: string; takeId: number }) {
  const take = studio.getTake(takeId);
  const back = () => openSheet({ type: "clip", track, takeId });
  if (!take) return null;
  const change = (value: number) => studio.setTakeShift(takeId, value);
  return (
    <div style={backdrop} onClick={close}>
      <Stepper title={`Calage · ${take.name}`} value={take.shiftMs} unit="ms" min={-500} max={500} steps={[1, 10]} onChange={change}>
        <div style={hint}>
          Voix en retard : valeur négative. En avance : positive. Effet à la lecture suivante.
          {take.recorded && studio.getLatency() !== 0 && ` Le réglage général (${signed(studio.getLatency())}) s'ajoute.`}
        </div>
        <History />
        <div style={row}>
          <Button onClick={() => change(0)}>Remettre à 0</Button>
          <Button primary onClick={back}>
            OK
          </Button>
        </div>
      </Stepper>
    </div>
  );
}

function ExportSheet() {
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    // Différé : en développement, StrictMode monte deux fois l'effet.
    const timer = setTimeout(async () => {
      studio.prepareExport();
      const mix = studio.getMix();
      if (mix.seconds <= 0) return setError("Rien à exporter : importez un beat ou enregistrez une voix.");
      try {
        const blob = await renderMix(mix.tracks, mix.gains, mix.seconds, (ratio) => !cancelled && setProgress(ratio));
        const stamp = new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "-").replace(":", "h");
        if (!cancelled) setFile(new File([blob], `2SI-Studio-mix-${stamp}.wav`, { type: "audio/wav" }));
      } catch {
        if (!cancelled) setError("L'export a échoué (mémoire insuffisante ?). Fermez d'autres applications et réessayez.");
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const download = (target: File) => {
    const url = URL.createObjectURL(target);
    const link = document.createElement("a");
    link.href = url;
    link.download = target.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  // Appelé directement par le toucher : exigé par la feuille de partage d'iOS.
  const share = () => {
    if (!file) return;
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      navigator.share({ files: [file] }).catch((e) => e?.name !== "AbortError" && download(file));
    } else download(file);
  };

  return (
    <Frame label="Exporter le mix (WAV)">
      {error ? (
        <div style={{ marginTop: 8 }}>{error}</div>
      ) : (
        <>
          <div style={{ marginTop: 10, height: 8, borderRadius: 4, background: "#0b0c0e", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(file ? 1 : progress) * 100}%`, background: "#1e90ff" }} />
          </div>
          <div style={hint} role="status">
            {file ? `${file.name} · ${(file.size / 1e6).toFixed(1)} Mo` : `Mixage en cours… ${Math.round(progress * 100)} %`}
          </div>
        </>
      )}
      <div style={row}>
        <Button onClick={close}>Fermer</Button>
        {file && (
          <Button primary onClick={share}>
            Partager / Enregistrer
          </Button>
        )}
      </div>
    </Frame>
  );
}

export function Sheets({ sheet }: { sheet: Sheet | null }) {
  useValue((s) => s.rev); // redessine après chaque modification des prises
  const restoring = useValue((s) => s.restoring);
  if (restoring) {
    return (
      <div style={backdrop}>
        <div style={box} role="status">
          Chargement du projet…
        </div>
      </div>
    );
  }
  if (!sheet) return null;
  if (sheet.type === "edit") return <EditSheet />;
  if (sheet.type === "export") return <ExportSheet />;
  if (sheet.type === "shift") return <ShiftSheet {...sheet} />;
  return <ClipSheet key={`${sheet.track}-${sheet.takeId}`} track={sheet.track} takeId={sheet.takeId} />;
}

/** Témoin discret et temporaire, qui n'intercepte aucun toucher. */
export function SaveStatus() {
  const state = useValue((s) => s.saveState);
  const stamp = useValue((s) => s.saveStamp);
  const [visible, setVisible] = useState(false);
  const ok = state === "Sauvegardé";

  useEffect(() => {
    if (!stamp) return;
    setVisible(true);
    if (!ok) return; // une erreur reste affichée
    const timer = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timer);
  }, [stamp, ok]);

  if (!visible) return null;
  return (
    <div
      role="status"
      style={{
        position: "fixed",
        right: "calc(6px + env(safe-area-inset-right))",
        bottom: "calc(6px + env(safe-area-inset-bottom))",
        zIndex: 110,
        pointerEvents: "none",
        padding: "2px 8px",
        borderRadius: 6,
        fontSize: 11,
        border: "1px solid rgba(255,255,255,.15)",
        background: "#2b2c31",
        color: ok ? "#d4d4d8" : "#f87171",
      }}
    >
      {state}
    </div>
  );
}
