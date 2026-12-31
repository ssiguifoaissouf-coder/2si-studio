import { masterStage } from "../../studio/mixing.js";
import { useStudioPick } from "../../studio/store.js";
import { Knob, box, formatDb } from "../ui.jsx";
import { Choice } from "./Routing.jsx";

export function Limiter() {
  const s = useStudioPick("limiter", "setLimiter", "channels", "playing", "tick", "setSelected", "level");
  const { on, ceiling, gain, release } = s.limiter;
  const { reduction } = masterStage(s.channels, s.limiter);
  const active = s.level("master") > 0;
  // Réduction de gain animée pendant la lecture (simulation).
  const gr = on && active ? Math.max(0, reduction + (s.playing && reduction > 0 ? Math.sin(s.tick / 3) * 0.4 : 0)) : 0;
  const knob = (label, value, min, max, def, key, text) => (
    <div className="flex flex-col items-center">
      <Knob label={label} value={value} min={min} max={max} def={def} size={46} onChange={(v) => s.setLimiter({ [key]: Math.round(v * 10) / 10 })} />
      <span className="mt-0.5 text-[12px] text-zinc-400">{text}</span>
      <span className="text-[13px] tabular-nums">{formatDb(value)}</span>
    </div>
  );

  return (
    <section aria-label="Limiteur Master" style={box(1917, 725, 120, 414)} className="flex flex-col items-center gap-1.5 rounded-md bg-[#303135] py-2">
      <h3 className="text-[14px] font-semibold">Limiteur Master</h3>
      <button
        aria-pressed={on}
        aria-label="Activer le limiteur"
        onClick={() => s.setLimiter({ on: !on })}
        className={`w-[96px] rounded text-[13px] ${on ? "bg-[#1668d9]" : "bg-[#48494f]"}`}
      >
        {on ? "Actif" : "Bypass"}
      </button>
      <div className={`flex flex-col items-center gap-1.5 ${on ? "" : "opacity-45"}`}>
        {knob("Plafond du limiteur", ceiling, -12, 0, -0.3, "ceiling", "Plafond")}
        {knob("Gain du limiteur", gain, 0, 12, 0, "gain", "Gain")}
        <Choice label="Relâchement du limiteur" value={release} options={["50 ms", "200 ms", "500 ms", "1 s"]} onChange={(v) => s.setLimiter({ release: v })} className="h-[22px] w-[96px] text-[13px]" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-[54px] w-[96px] rounded bg-[#0c2139]">
          <path d={`M0 100 L${100 + ceiling * 6 - gain * 4} ${-ceiling * 6} H100`} fill="none" stroke="#4aa8ff" strokeWidth="2" />
        </svg>
        <div className="w-[96px] text-[12px]">
          <div className="flex justify-between">
            <span>GR</span>
            <span data-testid="gr" className="tabular-nums">{gr >= 0.05 ? "-" : ""}{gr.toFixed(1).replace(".", ",")} dB</span>
          </div>
          <div className="h-[6px] rounded bg-black">
            <div className="ml-auto h-full rounded bg-amber-500" style={{ width: `${Math.min(100, (gr / 12) * 100)}%` }} />
          </div>
        </div>
      </div>
      <button onClick={() => s.setSelected("master")} className="mt-auto w-[96px] rounded bg-[#48494f] text-[13px]">
        Voir Master
      </button>
    </section>
  );
}
