import { BAR_PX, TL_START, da, ff, ln, sf } from "../studio/data.js";
import { useStudioPick } from "../studio/store.js";
import { HMeter, box } from "./ui.jsx";
import {
  CircleIcon,
  MicIcon,
  PanelTopIcon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
  RepeatIcon,
  RewindIcon,
  ScanLineIcon,
  SlidersIcon,
  SquareIcon,
  TriangleIcon,
  VolumeIcon,
  VolumeOffIcon,
} from "./icons.jsx";

export const G2 = 3612.618;

export const X2 = 240;

export function L2(i) {
  const o = Math.max(0, G2 + ((i - ln) / BAR_PX) * sf),
    h = (r) => String(Math.floor(r)).padStart(2, "0");
  return `${h(o / 3600)}:${h((o / 60) % 60)}:${h(o % 60)}:${h((o * 25) % 25)}.${h((o * 2500) % 100)}`;
}

export function Q2(i) {
  const o = Math.max(0, (i - TL_START) / BAR_PX),
    h = o * da,
    r = h * 4;
  return {
    bar: Math.floor(o) + 1,
    beat: Math.floor(h % da) + 1,
    division: Math.floor(r % 4) + 1,
    tick: Math.floor((r % 1) * X2) + 1,
  };
}

export function V2(i) {
  const { bar: o, beat: h, division: r, tick: m } = Q2(i);
  return [o, h, r, m].join("  ");
}

export function TransportBar() {
  const i = useStudioPick(
      "listen",
      "monitorVolume",
      "selectedTrack",
      "bpm",
      "signature",
      "preroll",
      "setPreroll",
      "cycle",
      "setCycle",
      "repeat",
      "setRepeat",
      "seek",
      "playing",
      "play",
      "recording",
      "stop",
      "record",
      "head",
      "metronome",
      "setMetronome",
      "setListen",
      "tick",
      "level",
      "channels",
    "limiter",
    "regions",
      "meters",
      "monitoring",
    ),
    o = (A, G, k, ae, ie, je) => (
      <button
        style={box(A, 36, G, 66)}
        onClick={je}
        aria-pressed={ie}
        className={`flex flex-col items-center justify-center gap-2 rounded-lg text-[16px] hover:bg-white/5 ${ie ? "bg-white/10 text-sky-400" : "text-zinc-200"}`}
      >
        {ae}
        {k}
      </button>
    ),
    h = (A, G, k, ae) => (
      <button
        aria-label={A}
        title={A}
        onClick={G}
        className={`flex h-[46px] w-[56px] items-center justify-center rounded-full shadow-inner transition hover:brightness-125 ${k}`}
      >
        {ae}
      </button>
    ),
    r = (A, G, k, ae) => (
      <div
        style={box(A, 36, G, 64)}
        className="flex flex-col items-center justify-center border-l border-white/10"
      >
        <div className="text-[21px] leading-7">{k}</div>
        <div className="text-[15px] text-zinc-300">{ae}</div>
      </div>
    ),
    m = i.listen ? (i.monitorVolume / 100) * 2 : 0,
    b = ff(i.meters.input),
    d = i.channels.some((A) => A.arm),
    { history: v } = i.meters,
    j = i.monitoring.source === "Avec effets" ? 1 : 0,
    y =
      i.monitoring.enabled && d
        ? (v[0] ?? 0) +
          j * (i.monitoring.delay / 100) * (v[4] ?? 0) +
          j * (i.monitoring.reverb / 100) * Math.max(0, ...v.map((A, G) => A * 0.85 ** G))
        : 0,
    E = Math.min(1, Math.max(i.playing ? i.level("stereo") : 0, y * 0.85) * m);
  return (
    <>
      <div
        style={box(0, 0, 2048, 28)}
        className="border-b border-black bg-[#2b2c30] text-center text-[17px] leading-[26px] text-zinc-300"
      >
        2SI Studio - Enregistrement Vocal
        <div className="absolute left-3 top-[5px] flex gap-3">
          {["#ff5f57", "#febc2e", "#28c840"].map((A) => (
            <span
              key={A}
              className="size-4 rounded-full"
              style={{
                background: A,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={box(0, 28, 2048, 81)}
        className="border-b border-black bg-gradient-to-b from-[#303135] to-[#28292d]"
      />
      {o(22, 90, "Pré-roll", <PanelTopIcon size={24} />, i.preroll, () => i.setPreroll(!i.preroll))}
      {o(116, 90, "Cycle", <RefreshIcon size={24} />, i.cycle, () => i.setCycle(!i.cycle))}
      {o(208, 96, "Répétition", <ScanLineIcon size={24} />, i.repeat, () => i.setRepeat(!i.repeat))}
      <div
        style={box(370, 40, 332, 54)}
        className="flex items-center justify-between rounded-full border border-white/10 bg-[#1c1d20] px-1"
      >
        {h(
          "Retour au début",
          () => i.seek(TL_START),
          "bg-[#3a3b40]",
          <RewindIcon fill="currentColor" size={22} />,
        )}
        {h(
          i.playing ? "Pause" : "Lecture",
          i.play,
          "bg-[#178a2b]",
          i.playing && !i.recording ? (
            <PauseIcon fill="currentColor" size={22} />
          ) : (
            <PlayIcon fill="currentColor" size={24} />
          ),
        )}
        {h("Arrêt", i.stop, "bg-[#3a3b40]", <SquareIcon fill="currentColor" size={20} />)}
        {h(
          "Enregistrer",
          i.record,
          `bg-[#6b1d20] ${i.recording ? "animate-pulse ring-2 ring-red-400" : ""}`,
          <CircleIcon className="text-[#ff2d35]" fill="currentColor" size={24} />,
        )}
        {h(
          "Boucle",
          () => i.setCycle(!i.cycle),
          i.cycle ? "bg-[#1668d9]" : "bg-[#3a3b40]",
          <RepeatIcon size={24} />,
        )}
      </div>
      <div style={box(712, 34, 625, 68)} className="rounded-xl border border-white/10 bg-[#141518]" />
      <div style={box(720, 36, 190, 64)} className="flex flex-col items-center justify-center tabular-nums">
        <div className={`text-[21px] leading-7 ${i.recording ? "text-red-400" : ""}`}>{L2(i.head)}</div>
        <div className="whitespace-pre text-[15px] text-zinc-300">{V2(i.head)}</div>
      </div>
      {r(918, 86, String(i.bpm), "BPM")}
      {r(1005, 88, i.signature.join("/"), "Métrique")}
      {r(1094, 132, "La mineur", "Tonalité")}
      {r(1227, 108, "48 kHz", "24 bit")}
      {o(1352, 118, "Métronome", <TriangleIcon size={24} />, i.metronome, () => i.setMetronome(!i.metronome))}
      <div style={box(1472, 42, 1, 54)} className="bg-white/10" />
      {o(
        1480,
        104,
        "Écoute",
        i.listen ? <VolumeIcon size={26} /> : <VolumeOffIcon size={26} />,
        !i.listen,
        () => i.setListen(!i.listen),
      )}
      <div
        style={box(1614, 38, 182, 60)}
        className="rounded-lg border border-white/10 bg-[#1c1d20] px-3 py-1.5 text-[16px]"
      >
        <div>CPU</div>
        <div className="mt-1">{i.playing ? 12 + Math.round(Math.sin(i.tick / 9) * 3) : 12}%</div>
        <HMeter
          level={i.playing ? 0.6 + 0.08 * Math.sin(i.tick / 5) : 0.6}
          className="absolute left-[58px] top-[13px] h-[17px] w-[112px]"
        />
        <HMeter level={0.28} className="absolute left-[58px] top-[37px] h-[10px] w-[112px] opacity-60" />
      </div>
      <div style={box(1810, 40, 70, 56)} className="text-[16px] leading-7">
        Entrée
        <br />
        Sortie
      </div>
      <div style={box(1882, 38, 154, 60)} className="rounded-lg border border-white/10 bg-[#1c1d20]">
        <HMeter level={b} className="absolute left-4 top-[13px] h-[17px] w-[124px]" />
        <HMeter level={E} className="absolute left-4 top-[37px] h-[10px] w-[124px] opacity-70" />
      </div>
    </>
  );
}

export function ModeSwitch({ x: i, y: o, w: h }) {
  const { mode: r, setMode: m } = useStudioPick("mode", "setMode"),
    b = (d, v, j) => (
      <button
        onClick={() => m(d)}
        aria-pressed={r === d}
        className={`flex flex-1 items-center justify-center gap-3 rounded-lg text-[17px] font-medium transition ${r === d ? "bg-[#1673f0] text-white shadow-lg shadow-blue-900/40" : "text-zinc-400 hover:text-white"}`}
      >
        {j}
        {v}
      </button>
    );
  return (
    <div
      style={box(i, o, h, r === "rec" ? 36 : 46)}
      className="z-20 flex gap-1 rounded-xl border border-white/5 bg-[#141518] p-[2px]"
    >
      {b("rec", "Enregistrement", <MicIcon size={18} />)}
      {b("mix", "Mixage", <SlidersIcon size={18} />)}
    </div>
  );
}
