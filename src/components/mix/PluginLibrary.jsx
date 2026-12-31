import { useState } from "react";
import { CATEGORIES, PLUGINS } from "../../studio/plugins.jsx";
import { useStudioPick } from "../../studio/store.js";
import { box } from "../ui.jsx";
import { SearchIcon } from "../icons.jsx";

const normalize = (v) => v.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function PluginLibrary() {
  const s = useStudioPick("assignPlugin", "toggleBypass", "removeInsert", "channel", "selected", "selectedSlot", "channels");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tout");
  const channel = s.channel(s.selected);
  const current = channel.inserts[s.selectedSlot];
  const results = PLUGINS.filter(
    (p) => (category === "Tout" || p.cat === category) && normalize(p.name).includes(normalize(query.trim())),
  );
  const action = "h-[22px] rounded px-2 text-[13px] disabled:opacity-35";

  return (
    <div style={box(1668, 109, 372, 572)} className="flex flex-col rounded-lg border border-white/10 bg-[#27282c] p-2">
      <h2 className="px-1 text-[16px] font-semibold">Bibliothèque de plug-ins</h2>
      <div className="mt-1 flex items-center gap-2 rounded-md border border-amber-400/40 bg-[#1b1c20] px-2 py-1">
        <div className="min-w-0 flex-1 text-[13px] leading-4">
          <div className="truncate text-amber-300">
            Cible : {channel.name} · insert {s.selectedSlot + 1}
          </div>
          <div className="truncate text-zinc-400">
            {current ? `${current.name}${current.bypass ? " (contourné)" : ""}` : "Emplacement libre"}
          </div>
        </div>
        <button
          disabled={!current}
          aria-pressed={!!current?.bypass}
          onClick={() => s.toggleBypass(channel.id, s.selectedSlot)}
          className={`${action} ${current?.bypass ? "bg-amber-600" : "bg-[#47484e]"}`}
        >
          Bypass
        </button>
        <button disabled={!current} onClick={() => s.removeInsert(channel.id, s.selectedSlot)} className={`${action} bg-[#47484e]`}>
          Retirer
        </button>
      </div>

      <div className="mt-1.5 flex h-[31px] shrink-0 items-center gap-2 rounded-md bg-[#1b1c20] px-2">
        <SearchIcon size={17} className="text-zinc-400" />
        <input
          aria-label="Rechercher des plug-ins"
          placeholder="Rechercher des plug-ins"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-[15px] outline-none"
        />
        {query && (
          <button aria-label="Effacer la recherche" onClick={() => setQuery("")} className="text-zinc-400">
            ×
          </button>
        )}
      </div>

      <div className="mt-2 flex min-h-0 flex-1 gap-2">
        <div className="w-[130px] shrink-0 border-r border-white/10 pr-1 text-[14px]">
          {CATEGORIES.map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`block h-[27px] w-full truncate rounded px-2 text-left ${category === name ? "bg-[#1668d9]" : "hover:bg-white/10"}`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-2 content-start gap-x-2 gap-y-2.5 overflow-y-auto [scrollbar-width:thin]">
          {results.map((p) => {
            const active = current?.name === p.name;
            return (
              <button
                key={p.name}
                onClick={() => s.assignPlugin(p.name)}
                title={`Assigner à « ${channel.name} », insert ${s.selectedSlot + 1}`}
                className="group flex flex-col items-center"
              >
                <svg
                  viewBox="0 0 80 64"
                  className={`h-[62px] w-[80px] rounded-md border bg-[#15171c] group-hover:border-sky-400 ${active ? "border-amber-400" : "border-white/15"}`}
                >
                  {p.art}
                </svg>
                <span className="mt-1 text-center text-[12.5px] leading-[14px]">{p.name}</span>
              </button>
            );
          })}
          {!results.length && (
            <div className="col-span-2 mt-4 text-center text-[14px] text-zinc-400">Aucun plug-in dans cette sélection</div>
          )}
        </div>
      </div>
    </div>
  );
}
