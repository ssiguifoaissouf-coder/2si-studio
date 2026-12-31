import { useStudioPick } from "../../studio/store.js";
import { formatDb, box, Knob, VMeter } from "../ui.jsx";
import { LinkIcon } from "../icons.jsx";
import { InsertSlots } from "./InsertSlots.jsx";
import { RegionPanel } from "./RegionPanel.jsx";
import { RoutingRows } from "./Routing.jsx";

/** Section Piste : inserts réservés + routage de la tranche sélectionnée. */
export function TrackSection() {
  const s = useStudioPick("channel", "selected", "channels", "level", "update", "playing", "tick", "limiter", "regions");
  const c = s.channel(s.selected);
  const toBus = c.send === "bus1" || c.output === "bus1";

  return (
    <section aria-label="Piste">
      <h3 className="mb-1.5 truncate text-[15px] font-semibold">Piste : {c.name}</h3>
      <InsertSlots channel={c} rowClass="h-[22px] text-[13px]" showNumbers />

      <div className="mt-2 flex flex-col gap-[3px]">
        <RoutingRows channel={c} />
      </div>
      <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[12.5px]" aria-label="Chemin du signal">
        <span className={`rounded px-2 py-0.5 ${toBus ? "bg-[#1668d9]" : "bg-[#3a3b40] text-zinc-500"}`}>Bus 1</span>
        <LinkIcon size={14} className={toBus ? "text-sky-400" : "text-zinc-600"} />
        <span className="rounded bg-[#47484e] px-2 py-0.5">Stereo Out</span>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <Knob label={`Panoramique ${c.name}`} value={c.pan} def={0} size={36} onChange={(pan) => s.update(c.id, { pan })} />
        <div className="flex h-[24px] w-[92px] items-center justify-between rounded bg-[#121316] px-2 text-[14px]">
          {formatDb(c.db)}
          <VMeter level={s.level(c.id)} className="h-[18px] w-[8px]" />
        </div>
      </div>
    </section>
  );
}

export function LeftColumn() {
  return (
    <div style={box(14, 109, 250, 572)} className="no-scrollbar overflow-y-auto rounded-lg border border-white/10 bg-[#27282c] px-2.5 py-2">
      <RegionPanel />
      <div className="my-2 h-px bg-black/60" />
      <TrackSection />
    </div>
  );
}
