import { OUTPUTS, SENDS, AUTOMATION_MODES } from "../../studio/mixing.js";
import { useStudioPick } from "../../studio/store.js";

export function Choice({ label, value, options, onChange, disabled, className = "" }) {
  return (
    <select
      aria-label={label}
      title={label}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={`min-w-0 cursor-pointer rounded border border-white/10 bg-[#1b1c20] px-1 outline-none disabled:cursor-default disabled:opacity-40 ${className}`}
    >
      {options.map((o) => {
        const [v, text] = Array.isArray(o) ? o : [o, o];
        return (
          <option key={v} value={v}>
            {text}
          </option>
        );
      })}
    </select>
  );
}

/** Contraintes de routage : un bus ne peut pas se boucler sur lui-même. */
export function routingFor(channel) {
  const id = channel.id;
  return {
    sendLocked: ["master", "stereo"].includes(id),
    sends: SENDS.filter(([v]) => !(v === "bus1" && id === "delay") && !(v === "bus2" && id === "reverb")),
    outputLocked: ["master", "stereo"].includes(id),
    outputs:
      id === "stereo"
        ? [["stereo", "Matérielle"]]
        : OUTPUTS.filter(([v]) => !(v === "bus1" && id === "delay")),
  };
}

export const automationColor = (mode) =>
  mode === "Off" ? "bg-[#48494f]" : mode === "Read" ? "bg-green-700" : mode === "Write" ? "bg-red-700" : "bg-amber-700";

/** Bus, sortie et automation d'une tranche, en lignes libellées. */
export function RoutingRows({ channel }) {
  const { update } = useStudioPick("update");
  const r = routingFor(channel);
  const rows = [
    ["Envoi", "send", r.sends, r.sendLocked],
    ["Sortie", "output", r.outputs, r.outputLocked],
    ["Automation", "auto", AUTOMATION_MODES, false],
  ];
  return rows.map(([text, key, options, locked]) => (
    <label key={key} className="flex h-[24px] items-center justify-between gap-2 text-[14px]">
      <span className="text-zinc-300">{text}</span>
      <Choice
        label={`${text} ${channel.name}`}
        value={channel[key]}
        options={options}
        disabled={locked}
        onChange={(v) => update(channel.id, { [key]: v })}
        className="h-[22px] w-[122px]"
      />
    </label>
  ));
}
