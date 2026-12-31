/* Fenêtres temporaires, à taille réelle d'écran, qui ne modifient pas l'interface. */
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { closeDialog, closePanel, overlayStore } from "./overlayStore";
import { getLatency, setBpm, setLatency } from "./controller";
import { useStudio } from "./ui";

const backdrop: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 100,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 12,
  background: "rgba(0,0,0,.45)",
  touchAction: "manipulation",
};
const box: CSSProperties = {
  width: "min(320px, 100%)",
  maxHeight: "100%",
  overflowY: "auto",
  padding: 14,
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,.15)",
  background: "#26272b",
  color: "#f4f4f5",
  fontSize: 14,
  lineHeight: 1.4,
  boxShadow: "0 20px 50px #000c",
};
const row: CSSProperties = { display: "flex", gap: 8, marginTop: 12 };

function Button({ children, onClick, primary }: { children: ReactNode; onClick: () => void; primary?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{ flex: 1, minHeight: 36, borderRadius: 8, fontWeight: 600, background: primary ? "#1668d9" : "#3a3b40" }}
    >
      {children}
    </button>
  );
}

function Stepper(props: {
  title: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  steps: [number, number];
  onChange: (value: number) => void;
  children?: ReactNode;
}) {
  const { value, onChange, steps } = props;
  const [small, big] = steps;
  return (
    <div style={box} role="dialog" aria-label={props.title} onClick={(e) => e.stopPropagation()}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
        <span>{props.title}</span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>
          {value > 0 && props.min < 0 ? "+" : ""}
          {value} {props.unit}
        </span>
      </div>
      <input
        type="range"
        className="hslider"
        aria-label={props.title}
        min={props.min}
        max={props.max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        style={{ width: "100%", marginTop: 10, "--c": "#1e90ff", "--v": `${((value - props.min) / (props.max - props.min)) * 100}%` } as CSSProperties}
      />
      <div style={row}>
        {[-big, -small, small, big].map((step) => (
          <Button key={step} onClick={() => onChange(value + step)}>
            {step > 0 ? `+${step}` : `−${-step}`}
          </Button>
        ))}
      </div>
      {props.children}
    </div>
  );
}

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

export default function Overlays() {
  const { panel, dialog } = useSyncExternalStore(overlayStore.subscribe, overlayStore.get);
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
  if (!panel) return null;
  return (
    <div style={backdrop} onClick={closePanel}>
      {panel === "bpm" ? <BpmPanel /> : <LatencyPanel />}
    </div>
  );
}
