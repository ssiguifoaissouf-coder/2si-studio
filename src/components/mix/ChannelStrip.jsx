import { AUTOMATION_MODES } from "../../studio/mixing.js";
import { useStudioPick } from "../../studio/store.js";
import { Knob, VMeter, formatDb } from "../ui.jsx";
import { Fader } from "./Fader.jsx";
import { InsertSlots } from "./InsertSlots.jsx";
import { Choice, automationColor, routingFor } from "./Routing.jsx";

const SCALE = ["6", "0", "3", "6", "10", "15", "20", "30", "40", "∞"];

export function ChannelStrip({ channel: c, locked }) {
  const s = useStudioPick("selected", "level", "setSelected", "update", "channels", "playing", "tick", "limiter", "regions");
  const selected = s.selected === c.id;
  const route = routingFor(c);
  const set = (patch) => s.update(c.id, patch);
  const toggle = (label, key, onClass) => (
    <button
      aria-label={`${label} ${c.name}`}
      aria-pressed={c[key]}
      onClick={() => set({ [key]: !c[key] })}
      className={`h-[22px] w-[36px] rounded text-[14px] ${c[key] ? onClass : "bg-[#48494f] hover:bg-[#5a5b62]"}`}
    >
      {label}
    </button>
  );
  const nextAuto = AUTOMATION_MODES[(AUTOMATION_MODES.indexOf(c.auto) + 1) % AUTOMATION_MODES.length];

  return (
    <div
      data-channel={c.id}
      onPointerDownCapture={() => s.setSelected(c.id)}
      className={`flex h-full w-full flex-col items-center rounded-md border pt-1 ${selected ? "border-sky-500/70 bg-[#3a3c42]" : "border-black/40 bg-[#303135]"}`}
    >
      <div className="w-[156px]">
        <InsertSlots channel={c} />
      </div>

      <div className="mt-1.5 flex w-[164px] gap-1 text-[11.5px]">
        <Choice label={`Bus ${c.name}`} value={c.send} options={route.sends} disabled={route.sendLocked} onChange={(send) => set({ send })} className="h-[22px] w-[64px] !px-0" />
        <Choice label={`Sortie ${c.name}`} value={c.output} options={route.outputs} disabled={route.outputLocked} onChange={(output) => set({ output })} className="h-[22px] flex-1 !px-0" />
      </div>
      <button
        aria-label={`Automation ${c.name} : ${c.auto}`}
        title={`Automation : ${c.auto} — cliquer pour passer à ${nextAuto}`}
        onClick={() => set({ auto: nextAuto })}
        className={`mt-1 h-[20px] w-[156px] shrink-0 rounded text-[12.5px] ${automationColor(c.auto)}`}
      >
        {c.auto}
      </button>

      <div className="mt-1 flex h-[38px] w-[156px] items-center justify-between">
        <Knob label={`Panoramique ${c.name}`} value={c.pan} def={0} size={34} onChange={(pan) => set({ pan })} />
        <div className="h-[22px] w-[90px] rounded bg-[#141518] text-center text-[14px] leading-[22px] tabular-nums">{formatDb(c.db)}</div>
      </div>

      <div className="mt-1 flex min-h-0 flex-1 justify-center gap-3 py-0.5">
        <Fader channel={c} locked={locked} onChange={(db) => set({ db })} />
        <div className="flex w-[18px] flex-col justify-between text-right text-[9px] leading-none text-zinc-400">
          {SCALE.map((v, k) => (
            <span key={k}>{v}</span>
          ))}
        </div>
        <div className="flex gap-[2px] rounded-sm bg-black p-[1px]">
          <VMeter level={s.level(c.id)} className="w-[10px]" />
          <VMeter level={s.level(c.id, 2)} className="w-[10px]" />
        </div>
      </div>

      <div className="my-1.5 flex w-[124px] justify-between">
        {toggle("M", "mute", "bg-[#1683ff]")}
        {toggle("S", "solo", "bg-[#d8b10c] text-black")}
        {toggle("R", "arm", "bg-[#d5242b]")}
      </div>
      <div style={{ background: c.color }} className="h-[32px] w-full shrink-0 truncate rounded-b-[5px] px-1 text-center text-[15px] leading-[32px]">
        {c.name}
      </div>
    </div>
  );
}
