import { useStudioPick } from "../../studio/store.js";
import { Panel, HSlider } from "../ui.jsx";
import { RegionPanel } from "./RegionPanel.jsx";
import { TrackSection } from "./LeftColumn.jsx";

/** Reflet des réglages du Mixage dans l'inspecteur d'Enregistrement. */
export function RecordMixPanel() {
  const s = useStudioPick("channel", "selectedTrack", "selected", "channels", "update");
  const c = s.channel(s.selected);
  const toggle = (label, key, onClass) => (
    <button
      aria-label={`${label} ${c.name} (inspecteur)`}
      aria-pressed={c[key]}
      onClick={() => s.update(c.id, { [key]: !c[key] })}
      className={`h-[26px] w-[44px] rounded ${c[key] ? onClass : "bg-[#48494f]"}`}
    >
      {label}
    </button>
  );

  return (
    <Panel x={1627} y={155} w={411} h={903} className="no-scrollbar overflow-y-auto p-4">
      <RegionPanel />
      <div className="my-3 h-px bg-white/10" />
      <TrackSection />
      <div className="mt-3 flex items-center gap-3 text-[14px]">
        <span>Volume</span>
        <HSlider
          label={`Volume ${c.name} (inspecteur)`}
          value={((Math.max(-60, Math.min(6, c.db)) + 60) / 66) * 100}
          onChange={(v) => s.update(c.id, { db: Math.round(((v / 100) * 66 - 60) * 10) / 10 })}
          className="flex-1"
        />
      </div>
      <div className="mt-3 flex justify-center gap-4">
        {toggle("M", "mute", "bg-[#1683ff]")}
        {toggle("S", "solo", "bg-[#d8b10c] text-black")}
        {toggle("R", "arm", "bg-[#d5242b]")}
      </div>
    </Panel>
  );
}
