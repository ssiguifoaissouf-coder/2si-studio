import { useRef } from "react";

const toPosition = (db) => Math.max(0, Math.min(1, db >= -20 ? 0.2 + ((db + 20) / 26) * 0.8 : ((db + 60) / 40) * 0.2));
const toDb = (p) => (p >= 0.2 ? ((p - 0.2) / 0.8) * 26 - 20 : (p / 0.2) * 40 - 60);

export function Fader({ channel, locked, onChange }) {
  const dragging = useRef(false);
  const set = (db) => !locked && onChange(Math.round(Math.max(-60, Math.min(6, db)) * 10) / 10);
  const move = (e) => {
    if (!dragging.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    set(toDb(Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height))));
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`Volume ${channel.name}`}
      aria-valuemin={-60}
      aria-valuemax={6}
      aria-valuenow={channel.db}
      aria-disabled={locked}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={move}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onDoubleClick={() => set(0)}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          set(channel.db + (e.key === "ArrowUp" ? 0.5 : -0.5));
        }
      }}
      className={`relative h-full w-[30px] touch-none outline-none focus-visible:ring-1 focus-visible:ring-sky-400 ${locked ? "cursor-not-allowed opacity-50" : "cursor-ns-resize"}`}
    >
      <div className="absolute inset-y-0 left-[13px] w-[4px] rounded bg-[#111]" />
      <div
        className="absolute left-[2px] h-[30px] w-[26px] rounded-[4px] border border-black/50 shadow-lg"
        style={{
          bottom: `calc(${toPosition(channel.db)} * (100% - 30px))`,
          background: "linear-gradient(#e6e6e9,#9a9aa0 45%,#222 47% 53%,#d0d0d4 55%,#8b8b91)",
        }}
      />
    </div>
  );
}
