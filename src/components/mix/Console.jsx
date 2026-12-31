import { useState } from "react";
import { useStudioPick } from "../../studio/store.js";
import { AUTOMATION_MODES, OUTPUTS, SENDS } from "../../studio/mixing.js";
import { Knob, Menu, box, formatDb } from "../ui.jsx";
import { LockIcon, PinIcon } from "../icons.jsx";
import { ChannelStrip } from "./ChannelStrip.jsx";
import { Limiter } from "./Limiter.jsx";
import { RoutingRows, automationColor, routingFor } from "./Routing.jsx";

const MAIN = ["lead", "double", "adlib", "back", "instr", "fx", "delay", "reverb", "master", "stereo"];
const STRIP_WIDTH = 173.5;

export function Console() {
  const s = useStudioPick("channel", "channels", "selected", "update", "setSelected", "notify");
  const [view, setView] = useState("Pistes");
  const [pinned, setPinned] = useState(false);
  const [locked, setLocked] = useState(false);

  const selected = s.channel(s.selected);
  const stereo = s.channel("stereo");
  const route = routingFor(selected);
  const ids = s.channels.map((c) => c.id);
  const added = ids.filter((id) => !MAIN.includes(id) && id !== "comp");
  const main = [...MAIN.slice(0, 5), ...added, ...MAIN.slice(5)];
  const visible =
    view === "Simple"
      ? [...new Set([s.selected, "master", "stereo"])]
      : view === "Tout"
        ? [main[0], "comp", ...main.slice(1)]
        : main.includes(s.selected)
          ? main
          : [...main.slice(0, 1), s.selected, ...main.slice(1)];

  const each = (patch) => () => s.channels.forEach((c) => s.update(c.id, patch));
  const assign = (key, value) => () => s.update(selected.id, { [key]: value });

  return (
    <>
      <div style={box(14, 686, 2026, 460)} className="rounded-lg border border-white/10 bg-[#242529]" />
      <div style={box(16, 687, 2022, 32)} className="border-b border-black/50 bg-[#2c2d31]" />
      <button aria-label="Épingler les sorties" title="Garder Master et Stereo Out visibles" aria-pressed={pinned} onClick={() => setPinned(!pinned)} style={box(28, 691, 22, 24)} className={pinned ? "text-sky-400" : ""}>
        <PinIcon size={16} />
      </button>
      <button aria-label="Verrouiller les faders" title="Verrouiller les faders" aria-pressed={locked} onClick={() => setLocked(!locked)} style={box(55, 691, 22, 24)} className={locked ? "text-amber-400" : ""}>
        <LockIcon size={16} />
      </button>
      <div style={box(93, 689, 420, 26)} className="z-30 flex gap-7 text-[16px]">
        <Menu
          label="Édition"
          items={[
            ["Réinitialiser les panoramiques", each({ pan: 0 })],
            ["Désactiver tous les solos", each({ solo: false })],
          ]}
        />
        <Menu label="Options" items={[["Réactiver toutes les pistes", each({ mute: false })], ["Créer un bus"]]} />
        <Menu
          label="Présentation"
          items={[
            ["Vue simple", () => setView("Simple")],
            ["Vue pistes", () => setView("Pistes")],
            ["Vue complète", () => setView("Tout")],
          ]}
        />
      </div>
      <div style={box(892, 688, 270, 28)} className="flex rounded-md bg-[#1b1c20] text-[16px]">
        {["Simple", "Pistes", "Tout"].map((v) => (
          <button key={v} aria-pressed={view === v} onClick={() => setView(v)} className={`w-[90px] rounded-md ${view === v ? "bg-[#1673f0]" : ""}`}>
            {v}
          </button>
        ))}
      </div>
      <div style={box(1190, 689, 840, 26)} className="z-30 flex items-center justify-end gap-3 text-[15px]">
        <span className="min-w-0 truncate text-zinc-400">{selected.name}</span>
        <span className="whitespace-nowrap">Assignations :</span>
        <Menu
          label={`Bus : ${SENDS.find(([v]) => v === selected.send)[1]}`}
          className="btn"
          items={route.sendLocked ? [["Aucun envoi sur une sortie", () => {}]] : route.sends.map(([v, t]) => [t, assign("send", v)])}
        />
        <Menu
          label={`Sortie : ${selected.id === "stereo" ? "Matérielle" : OUTPUTS.find(([v]) => v === selected.output)[1]}`}
          className="btn"
          items={route.outputLocked ? [["Sortie fixe", () => {}]] : route.outputs.map(([v, t]) => [t, assign("output", v)])}
        />
        <Menu
          label={`Automation : ${selected.auto}`}
          className={`btn ${automationColor(selected.auto)}`}
          items={AUTOMATION_MODES.map((m) => [m, assign("auto", m)])}
        />
      </div>

      <div style={box(20, 725, 155, 414)} className="rounded-md bg-[#303135] p-1.5">
        <div className="mb-1 truncate text-center text-[14px] font-semibold">{selected.name}</div>
        <div className="flex flex-col gap-1 [&_label]:h-auto [&_label]:flex-col [&_label]:items-stretch [&_label]:gap-0 [&_select]:w-full">
          <RoutingRows channel={selected} />
        </div>
        <div className="mt-6 flex flex-col items-center gap-1 text-[13px]">
          <span>Stereo Out</span>
          <Knob label="Niveau de sortie stéréo" min={-60} max={6} def={0} value={stereo.db} size={52} onChange={(v) => s.update("stereo", { db: Math.round(v * 10) / 10 })} />
          <span className="tabular-nums">{formatDb(stereo.db)}</span>
        </div>
      </div>

      <div style={box(178, 725, 1736, 414)} className="overflow-x-auto overflow-y-hidden [scrollbar-width:thin]">
        <div className="flex h-full w-max min-w-full">
          {visible.map((id) => {
            const sticky = pinned && (id === "master" || id === "stereo");
            return (
              <div
                key={id}
                style={{ width: STRIP_WIDTH, right: sticky ? (id === "stereo" ? 0 : STRIP_WIDTH) : undefined }}
                className={`h-full shrink-0 px-px ${sticky ? "sticky z-10 bg-[#242529]" : ""}`}
              >
                <ChannelStrip channel={s.channel(id)} locked={locked} />
              </div>
            );
          })}
        </div>
      </div>
      <Limiter />
    </>
  );
}
