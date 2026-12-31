import { useState, useEffect, useRef } from "react";
import { ChevronDownIcon } from "./icons.jsx";
import { useStudioPick } from "../studio/store.js";

export const box = (i, o, h, r) => ({
  position: "absolute",
  left: i,
  top: o,
  width: h,
  height: r,
});

export const clamp = (i, o, h) => Math.min(h, Math.max(o, i));

export const uiScale = {
  current: 1,
};

export const METER_GRADIENT =
  "linear-gradient(90deg,#16a34a 0%,#4ade36 65%,#e5d21a 80%,#f59e0b 90%,#ef4444 100%)";

export function HMeter({ level: i, className: o = "" }) {
  return (
    <div className={`${o.includes("absolute") ? "" : "relative"} overflow-hidden bg-[#0b0c0e] ${o}`}>
      <div
        className="absolute inset-0"
        style={{
          background: METER_GRADIENT,
          clipPath: `inset(0 ${100 - i * 100}% 0 0)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "repeating-linear-gradient(90deg,transparent 0 3px,#0b0c0e 3px 4px)",
        }}
      />
    </div>
  );
}

export function VMeter({ level: i, className: o = "" }) {
  return (
    <div className={`relative overflow-hidden bg-[#0b0c0e] ${o}`}>
      <div
        className="absolute inset-0"
        style={{
          background: METER_GRADIENT.replace("90deg", "0deg"),
          clipPath: `inset(${100 - i * 100}% 0 0 0)`,
        }}
      />
    </div>
  );
}

export const formatDb = (i) => `${i.toFixed(1).replace(".", ",")} dB`;

export function HSlider({ value: i, onChange: o, className: h = "", label: r, color: m = "#1e90ff" }) {
  return (
    <input
      type="range"
      min={0}
      max={100}
      value={i}
      aria-label={r}
      onChange={(b) => o(+b.target.value)}
      className={`hslider touch-none ${h}`}
      style={{
        "--v": `${i}%`,
        "--c": m,
      }}
    />
  );
}

export const Switch = ({ on: i, onChange: o, label: h }) => (
  <button
    role="switch"
    aria-checked={i}
    aria-label={h}
    onClick={() => o(!i)}
    className={`relative h-[20px] w-[36px] shrink-0 rounded-full transition ${i ? "bg-[#1683ff]" : "bg-[#3b3b40]"}`}
  >
    <span
      className={`absolute top-[2px] size-4 rounded-full bg-white transition-all ${i ? "left-[18px]" : "left-[2px]"}`}
    />
  </button>
);

export const Check = ({ on: i, onChange: o, children: h }) => (
  <label className="flex cursor-pointer items-center gap-4">
    <input
      type="checkbox"
      checked={i}
      onChange={(r) => o(r.target.checked)}
      className="size-[16px] accent-[#1683ff]"
    />
    <span>{h}</span>
  </label>
);

export function Select({ options: i, value: o, onChange: h, className: r = "", label: m }) {
  const [b, d] = useState(i[0]);
  return (
    <span className={`relative inline-flex items-center rounded-md border border-white/10 bg-[#1b1c20] ${r}`}>
      <select
        aria-label={m}
        value={o ?? b}
        onChange={(v) => {
          (d(v.target.value), h?.(v.target.value));
        }}
        className="h-full w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-6 outline-none [&>option]:bg-[#222]"
      >
        {i.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
      <ChevronDownIcon size={14} className="pointer-events-none absolute right-1.5" />
    </span>
  );
}

export function Menu({ label: i, items: o, className: h = "", children: r = void 0 }) {
  const { notify: m } = useStudioPick("notify"),
    [b, d] = useState(!1),
    v = useRef(null);
  return (
    useEffect(() => {
      if (!b) return;
      const j = (y) => !v.current?.contains(y.target) && d(!1);
      return (window.addEventListener("pointerdown", j), () => window.removeEventListener("pointerdown", j));
    }, [b]),
    (
      <div ref={v} className="relative inline-block">
        <button
          onClick={() => d(!b)}
          aria-expanded={b}
          className={`flex items-center gap-1.5 whitespace-nowrap ${h}`}
        >
          {r ?? i} <ChevronDownIcon size={14} />
        </button>
        {b && (
          <div className="absolute left-0 top-full z-40 mt-1 min-w-48 rounded-lg border border-white/15 bg-[#26272b] p-1 text-[15px] shadow-2xl">
            {o.map(([j, y]) => (
              <button
                key={j}
                onClick={() => {
                  (d(!1), y ? y() : m(`« ${j} » : pas encore disponible dans ce socle`));
                }}
                className="block w-full whitespace-nowrap rounded px-3 py-1.5 text-left hover:bg-[#1668d9]"
              >
                {j}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  );
}

export function useDrag(i, o, h, r, m) {
  const b = uiScale,
    d = useRef(null);
  return {
    role: "slider",
    tabIndex: 0,
    "aria-valuemin": o,
    "aria-valuemax": h,
    "aria-valuenow": Math.round(i * 10) / 10,
    onPointerDown: (v) => {
      (v.currentTarget.setPointerCapture(v.pointerId),
        (d.current = {
          y: v.clientY,
          v: i,
        }));
    },
    onPointerMove: (v) => {
      if (!d.current) return;
      const j = (d.current.y - v.clientY) / b.current;
      r(clamp(d.current.v + (j / 140) * (h - o), o, h));
    },
    onPointerUp: () => (d.current = null),
    onPointerCancel: () => (d.current = null),
    onDoubleClick: () => m !== void 0 && r(m),
    onKeyDown: (v) => {
      const j = (h - o) / 50;
      ((v.key === "ArrowUp" || v.key === "ArrowRight") && (v.preventDefault(), r(clamp(i + j, o, h))),
        (v.key === "ArrowDown" || v.key === "ArrowLeft") && (v.preventDefault(), r(clamp(i - j, o, h))));
    },
  };
}

export function Knob({
  value: i,
  min: o = -100,
  max: h = 100,
  onChange: r,
  size: m = 32,
  label: b,
  def: d,
  variant: v = "grey",
}) {
  const j = useDrag(i, o, h, r, d),
    y = -135 + ((i - o) / (h - o)) * 270,
    E = {
      grey: ["radial-gradient(circle at 40% 30%,#a5a5aa,#5d5d63 70%)", "#fff"],
      black: ["radial-gradient(circle at 38% 30%,#55555c,#0c0c0e 70%)", "#fff"],
      silver: ["conic-gradient(from 20deg,#eee,#888,#ddd,#777,#eee,#999,#eee)", "#111"],
      cream: ["radial-gradient(circle at 40% 30%,#fff6dc,#b9a77e 75%)", "#222"],
    }[v];
  return (
    <div
      {...j}
      aria-label={b}
      title={`${b} — glisser verticalement, double-clic : réinitialiser`}
      className="relative shrink-0 cursor-ns-resize touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      style={{
        width: m,
        height: m,
        background: E[0],
        boxShadow: "0 3px 5px #0009, inset 0 0 0 1px #0006",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: `rotate(${y}deg)`,
        }}
      >
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full"
          style={{
            top: 2,
            width: Math.max(2, m / 14),
            height: m * 0.38,
            background: E[1],
          }}
        />
      </div>
    </div>
  );
}

export const Panel = ({ x: i, y: o, w: h, h: r, children: m = void 0, className: b = "" }) => (
  <div style={box(i, o, h, r)} className={`rounded-lg border border-white/10 bg-[#222327] ${b}`}>
    {m}
  </div>
);
