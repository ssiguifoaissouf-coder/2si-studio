/* Fenêtres temporaires, à taille réelle d'écran, qui ne modifient pas l'interface. */
import { useState, useSyncExternalStore } from "react";
import { closeDialog, closePanel, overlayStore } from "./overlayStore";
import { getLatency, setBpm, setLatency } from "./controller";
import { useStudio } from "./ui";
import { backdrop, box, Button, row, Stepper } from "./controls";
import { SaveStatus, Sheets } from "./Sheets";

function LatencyPanel() {
  const [value, setValue] = useState(getLatency);
  const change = (next: number) => {
    setLatency(next);
    setValue(getLatency());
  };
  return (
    <Stepper title="Décalage de la voix" value={value} unit="ms" min={-500} max={500} steps={[5, 25]} onChange={change}>
      <div style={{ marginTop: 8, fontSize: 12, color: "#a1a1aa" }}>
        Voix en retard sur le beat : choisissez une valeur négative. En avance : positive.
      </div>
      <div style={row}>
        <Button onClick={() => change(0)}>Remettre à 0</Button>
        <Button primary onClick={closePanel}>
          OK
        </Button>
      </div>
    </Stepper>
  );
}

function BpmPanel() {
  const [bpm, setValue] = useState<number>(useStudio.getState().bpm);
  const change = (next: number) => {
    setBpm(next);
    setValue(useStudio.getState().bpm);
  };
  return (
    <Stepper title="Tempo" value={bpm} unit="BPM" min={40} max={240} steps={[1, 5]} onChange={change}>
      <div style={row}>
        <Button primary onClick={closePanel}>
          OK
        </Button>
      </div>
    </Stepper>
  );
}

function Popup() {
  const { panel, dialog, sheet } = useSyncExternalStore(overlayStore.subscribe, overlayStore.get);
  if (dialog) {
    return (
      <div style={backdrop}>
        <div style={box} role="alertdialog" aria-label={dialog.title}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>{dialog.title}</div>
          <div>{dialog.message}</div>
          <div style={row}>
            <Button onClick={closeDialog}>{dialog.cancel}</Button>
            {dialog.confirm && (
              <Button
                primary
                onClick={() => {
                  closeDialog();
                  dialog.onConfirm?.();
                }}
              >
                {dialog.confirm}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }
  if (!panel) return <Sheets sheet={sheet} />;
  return (
    <div style={backdrop} onClick={closePanel}>
      {panel === "bpm" ? <BpmPanel /> : <LatencyPanel />}
    </div>
  );
}

export default function Overlays() {
  return (
    <>
      <Popup />
      <SaveStatus />
    </>
  );
}
