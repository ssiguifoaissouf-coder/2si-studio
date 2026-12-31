/* Éléments communs aux fenêtres temporaires (même style que la fenêtre Tempo). */
import type { CSSProperties, ReactNode } from "react";

export const backdrop: CSSProperties = {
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
export const box: CSSProperties = {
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
export const row: CSSProperties = { display: "flex", gap: 8, marginTop: 12 };
export const hint: CSSProperties = { marginTop: 8, fontSize: 12, color: "#a1a1aa" };

export function Button(props: { children: ReactNode; onClick: () => void; primary?: boolean; disabled?: boolean }) {
  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      style={{
        flex: 1,
        minHeight: 44,
        minWidth: 44,
        padding: "0 6px",
        borderRadius: 8,
        fontWeight: 600,
        background: props.primary ? "#1668d9" : "#3a3b40",
        opacity: props.disabled ? 0.4 : 1,
      }}
    >
      {props.children}
    </button>
  );
}

export function Stepper(props: {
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
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontWeight: 600 }}>
        <span>{props.title}</span>
        <span style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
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
