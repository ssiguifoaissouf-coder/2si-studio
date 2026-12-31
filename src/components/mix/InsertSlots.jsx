import { useStudio, useStudioPick } from "../../studio/store.js";

/** Les emplacements d'insert d'une tranche : sélection, bypass et retrait. */
export function InsertSlots({ channel, rowClass = "h-[19px] text-[12.5px]", showNumbers = false }) {
  const s = useStudioPick("selected", "selectedSlot", "selectSlot", "toggleBypass", "removeInsert");

  return (
    <div className="flex w-full flex-col gap-[2px]">
      {channel.inserts.map((plugin, k) => {
        const target = s.selected === channel.id && s.selectedSlot === k;
        const tone = !plugin
          ? "border border-dashed border-white/15 text-zinc-500 hover:bg-white/10"
          : plugin.bypass
            ? "bg-[#3a3b40] text-zinc-500 line-through"
            : "bg-[#1561bd] hover:bg-[#1c74dd]";
        return (
          <div
            key={k}
            className={`group flex w-full shrink-0 items-center gap-[2px] rounded-[4px] ${rowClass} ${target ? "outline outline-2 outline-amber-400" : ""}`}
          >
            {plugin && (
              <button
                aria-label={`Bypass ${plugin.name} (${channel.name})`}
                aria-pressed={plugin.bypass}
                title={plugin.bypass ? "Réactiver" : "Contourner (bypass)"}
                onClick={() => s.toggleBypass(channel.id, k)}
                className={`h-full w-[17px] shrink-0 rounded-l-[4px] text-[11px] ${plugin.bypass ? "bg-[#2b2c30] text-zinc-500" : "bg-[#0e4a94] text-sky-200"}`}
              >
                ⏻
              </button>
            )}
            <button
              aria-label={`${channel.name}, insert ${k + 1} : ${plugin?.name ?? "libre"}`}
              aria-pressed={target}
              title={plugin?.name ?? "Emplacement libre — choisir un plug-in dans la bibliothèque"}
              onClick={() => {
                s.selectSlot(channel.id, k);
                if (useStudio.getState().mode !== "mix")
                  useStudio.getState().notify(`Insert ${k + 1} ciblé — bibliothèque disponible en Mixage`);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                s.removeInsert(channel.id, k);
              }}
              className={`h-full min-w-0 flex-1 truncate px-1 ${plugin ? "rounded-r-[4px]" : "rounded-[4px]"} ${tone}`}
            >
              {showNumbers && <span className="mr-1 opacity-60">{k + 1}</span>}
              {plugin?.name ?? "Insert libre"}
            </button>
            {plugin && (
              <button
                aria-label={`Retirer ${plugin.name} (${channel.name})`}
                title="Retirer"
                onClick={() => s.removeInsert(channel.id, k)}
                className="hidden h-full w-[15px] shrink-0 rounded bg-black/40 group-focus-within:block group-hover:block hover:bg-red-700"
              >
                ×
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
