import { QUANTS, SOURCES, activeRegion, regionKey, regionParams } from "../../studio/mixing.js";
import { useStudioPick } from "../../studio/store.js";
import { Choice } from "./Routing.jsx";

function NumberField({ label, value, min, max, unit, onChange }) {
  const clampValue = (v) => Math.max(min, Math.min(max, Math.round(v) || 0));
  return (
    <div className="flex items-center gap-1">
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        onDoubleClick={() => onChange(0)}
        className="h-[16px] w-[66px] accent-[#1683ff]"
      />
      <input
        aria-label={`${label} (valeur)`}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(clampValue(+e.target.value))}
        className="h-[22px] w-[46px] rounded border border-white/10 bg-[#1b1c20] px-1 text-right"
      />
      <span className="w-[14px] text-[11px] text-zinc-500">{unit}</span>
    </div>
  );
}

export function RegionPanel() {
  const s = useStudioPick("selectedRegion", "selectedTrack", "tracks", "regions", "setRegion");
  const region = activeRegion(s);
  const track = s.tracks.find((t) => t.id === region?.track);

  if (!region)
    return <p className="text-[13px] text-zinc-400">Aucune région sur cette piste. Enregistrez une prise.</p>;

  const p = regionParams(s.regions, region.track, region.name);
  const set = (patch) => s.setRegion(regionKey(region.track, region.name), patch);
  const row = (text, control) => (
    <div className="flex h-[27px] items-center justify-between text-[14px]">
      <span className="text-zinc-300">{text}</span>
      {control}
    </div>
  );

  return (
    <section aria-label="Paramètres de région">
      <h3 className="mb-1 truncate text-[15px] font-semibold" title={`${region.name} — ${track?.name}`}>
        Région : {region.name}
      </h3>
      {row(
        "Source",
        <Choice label="Source" value={p.source} options={SOURCES} onChange={(source) => set({ source })} className="h-[22px] w-[130px]" />,
      )}
      {row(
        "Quantification",
        <Choice label="Quantification" value={p.quant} options={QUANTS} onChange={(quant) => set({ quant })} className="h-[22px] w-[110px]" />,
      )}
      <div className={p.quant === "Désactivé" ? "opacity-50" : ""} title="Actif avec une quantification">
        {row("Q-Swing", <NumberField label="Q-Swing" value={p.swing} min={0} max={100} unit="%" onChange={(swing) => set({ swing })} />)}
      </div>
      {row(
        "Transposition",
        <NumberField label="Transposition" value={p.transpose} min={-24} max={24} unit="st" onChange={(transpose) => set({ transpose })} />,
      )}
      {row("Vélocité", <NumberField label="Vélocité" value={p.velocity} min={-99} max={99} unit="" onChange={(velocity) => set({ velocity })} />)}
    </section>
  );
}
