import { activeRegion, quantizedStart, regionBadges, regionParams, velocityGain, SOURCES } from "../studio/mixing.js";
import { useRef, memo } from "react";
import { useStudioPick } from "../studio/store.js";
import { AudioLinesIcon, MicIcon, NoteIcon } from "./icons.jsx";
import { HSlider, Knob, box, clamp } from "./ui.jsx";
import { SECTIONS, Z0 } from "../studio/data.js";

export const LAYOUTS = {
  rec: {
    left: 10,
    width: 410,
    tlX: 424,
    tlW: 1188,
    k: 1,
    ruler: 163,
    marker: 198,
    top: 219,
    bottom: 708,
    rowTop: 219,
    rowH: 79,
    clipTop: 240,
    clipH: 69,
    clipStep: 74.4,
  },
  mix: {
    left: 268,
    width: 368,
    tlX: 640,
    tlW: 1018,
    k: 0.857,
    ruler: 125,
    marker: 159,
    top: 180,
    bottom: 652,
    rowTop: 180,
    rowH: 76.6,
    clipTop: 200,
    clipH: 66,
    clipStep: 71.6,
  },
};

export const o2 = [
  [428, "1"],
  [603, "9"],
  [835, "17"],
  [1127, "25"],
  [1369, "33"],
  [1590, "41"],
];

export const r2 = (i) => Math.max(0, Math.min(100, ((i + 30) / 36) * 100));

export function TrackHeader({ t: i, i: o, g: h }) {
  const r = useStudioPick(
      "channel",
      "mode",
      "selected",
      "setSelected",
      "recording",
      "update",
      "level",
      "channels",
      "limiter",
      "regions",
      "playing",
      "tick",
    ),
    m = r.channel(i.id),
    b = r.mode === "mix",
    C_d = i.kind === "mic" ? MicIcon : i.kind === "note" ? NoteIcon : AudioLinesIcon,
    v = (E, A, G, k, ae) => (
      <button
        title={ae}
        aria-pressed={A}
        onClick={(ie) => {
          (ie.stopPropagation(), k());
        }}
        className={`flex h-[24px] w-[25px] items-center justify-center rounded text-[15px] ${A ? G : "bg-[#3d3e43] hover:bg-[#505157]"}`}
      >
        {E}
      </button>
    ),
    j = r.selected === i.id,
    y = b
      ? {
          num: 26,
          icon: 59,
          name: 111,
          slider: 236,
          knob: 328,
        }
      : {
          num: 27,
          icon: 59,
          name: 123,
          slider: 262,
          knob: 367,
        };
  return (
    <div
      onClick={() => r.setSelected(i.id)}
      style={box(0, o * h.rowH, h.width, h.rowH - 2)}
      className={`border-b border-black/60 ${j ? "bg-[#34363c]" : "bg-[#2a2b2f]"}`}
    >
      <div
        className="absolute inset-y-0 left-0 w-[15px] opacity-70"
        style={{
          background: i.icon,
        }}
      />
      <span style={box(y.num, 27, 20, 20)} className="text-[16px]">
        {o + 1}
      </span>
      <C_d
        style={{
          ...box(y.icon, 18, 42, 42),
          color: i.icon,
        }}
        strokeWidth={2.4}
      />
      <div style={box(y.name, 10, 130, 22)} className="whitespace-nowrap text-[16px] font-semibold">
        {i.name}
      </div>
      {o === 0 && (
        <span
          style={box(y.name + 112, 16, 10, 10)}
          className={`${b ? "rounded-[2px]" : "rounded-full"} bg-red-500 ${r.recording ? "animate-ping" : ""}`}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: y.name,
          top: 37,
        }}
        className="flex gap-[5px]"
      >
        {i.kind !== "wave" &&
          v(
            "R",
            m.arm,
            "bg-[#d5242b]",
            () =>
              r.update(i.id, {
                arm: !m.arm,
              }),
            "Armer pour l'enregistrement",
          )}
        {i.kind !== "wave" &&
          v(
            "1",
            m.input,
            "bg-[#e58a0b]",
            () =>
              r.update(i.id, {
                input: !m.input,
              }),
            "Écoute de l'entrée",
          )}
        {v(
          "M",
          m.mute,
          "bg-[#1683ff]",
          () =>
            r.update(i.id, {
              mute: !m.mute,
            }),
          "Muet",
        )}
        {v(
          "S",
          m.solo,
          "bg-[#d8b10c] text-black",
          () =>
            r.update(i.id, {
              solo: !m.solo,
            }),
          "Solo",
        )}
      </div>
      <div style={box(y.slider, 26, b ? 84 : 98, 22)} className="rounded bg-[#131416]">
        <div
          className="absolute left-1.5 top-[8px] h-[6px] rounded-sm bg-gradient-to-r from-green-500 to-yellow-400"
          style={{
            width: `${r.level(i.id) * 86}%`,
          }}
        />
        <HSlider
          label={`Volume ${i.name}`}
          value={r2(m.db)}
          color="transparent"
          onChange={(E) =>
            r.update(i.id, {
              db: Math.round(((E / 100) * 36 - 30) * 10) / 10,
            })
          }
          className="faint absolute inset-0 w-full"
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: y.knob - (b ? 3 : 0),
          top: 21,
        }}
      >
        <Knob
          label={`Panoramique ${i.name}`}
          value={m.pan}
          def={0}
          size={b ? 30 : 32}
          onChange={(E) =>
            r.update(i.id, {
              pan: E,
            })
          }
        />
      </div>
    </div>
  );
}

export const Waveform = memo(function ({ seed: i, color: o, points: h = 420 }) {
  let r = i * 9301 + 49297;
  const m = () => (r = (r * 9301 + 49297) % 233280) / 233280,
    b = Array.from(
      {
        length: h,
      },
      (j, y) => {
        const E = 0.45 + 0.4 * Math.abs(Math.sin(y / 9 + i)) + 0.15 * Math.sin(y / 3.3);
        return clamp(E * (0.25 + m() * 0.85), 0.04, 1) * 48;
      },
    ),
    d = b.map((j, y) => `${y},${50 - j}`).join(" "),
    v = b
      .map((j, y) => `${y},${50 + j * 0.85}`)
      .reverse()
      .join(" ");
  return (
    <svg viewBox={`0 0 ${h - 1} 100`} preserveAspectRatio="none" className="h-full w-full">
      <polygon points={`${d} ${v}`} fill={o} />
    </svg>
  );
});

export function Timeline() {
  const i = useStudioPick(
      "mode",
      "seek",
      "tracks",
      "head",
      "channel",
      "recording",
      "recordStart",
      "selectRegion",
      "setSelected",
      "selected",
      "takes",
      "channels",
      "regions",
      "selectedRegion",
      "recordEnd",
      "autoPunch",
      "punchIn",
      "punchOut",
    ),
    o = LAYOUTS[i.mode],
    h = (E) => (E - 424) * o.k,
    r = useRef(null),
    m = useRef(null),
    b = (E, A) => {
      E && A && Math.abs(A.scrollTop - E.scrollTop) > 1 && (A.scrollTop = E.scrollTop);
    },
    d = (E) => {
      const A = E.currentTarget.getBoundingClientRect();
      i.seek(424 + ((E.clientX - A.left) / A.width) * (o.tlW / o.k));
    },
    v = Z0(i.channels),
    j = Math.max(i.tracks.length, 6),
    y = h(i.head);
  return (
    <>
      <div
        ref={r}
        onScroll={() => b(r.current, m.current)}
        style={box(o.left, o.top, o.width, o.bottom - o.top)}
        className="no-scrollbar overflow-y-auto rounded-b-lg bg-[#222327]"
      >
        <div
          style={{
            height: j * o.rowH,
            position: "relative",
          }}
        >
          {i.tracks.map((E, A) => (
            <TrackHeader key={E.id} t={E} i={A} g={o} />
          ))}
        </div>
      </div>
      <div style={box(o.tlX, o.ruler, o.tlW, o.bottom - o.ruler)} className="overflow-hidden bg-[#1c1d20]">
        <div
          onPointerDown={d}
          className="absolute inset-x-0 top-0 cursor-pointer border-b border-white/15"
          style={{
            height: o.marker - o.ruler,
            background:
              "repeating-linear-gradient(90deg,#ffffff30 0 1px,transparent 1px 29px) bottom/100% 7px no-repeat",
          }}
        >
          {o2.map(([E, A]) => (
            <span
              key={A}
              className="absolute top-0 h-full border-l border-white/30 pl-1 text-[15px] leading-5"
              style={{
                left: h(E),
              }}
            >
              {A}
            </span>
          ))}
        </div>
        {i.autoPunch &&
          [i.punchIn, i.punchOut].map((E, A) => (
            <span
              key={A}
              title={A ? "Punch out" : "Punch in"}
              className="pointer-events-none absolute top-0 z-10 h-[16px] w-[3px] bg-red-500"
              style={{
                left: h(E) - (A ? 3 : 0),
              }}
            />
          ))}
        {SECTIONS.map((E, A) => (
          <button
            key={A}
            onClick={() => i.seek(Math.max(428, E.x1))}
            className="absolute rounded-[3px] pl-2 text-left text-[16px] font-semibold hover:brightness-125"
            style={{
              left: h(E.x1),
              width: (E.x2 - E.x1) * o.k,
              top: o.marker - o.ruler,
              height: 33,
              background: E.color,
            }}
          >
            {E.name}
          </button>
        ))}
      </div>
      <div
        ref={m}
        onScroll={() => b(m.current, r.current)}
        onPointerDown={d}
        style={{
          ...box(o.tlX, o.marker + 35, o.tlW, o.bottom - o.marker - 35),
          background: `repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px ${29 * o.k}px)`,
        }}
        className="no-scrollbar overflow-y-auto overflow-x-hidden"
      >
        <div
          className="relative"
          style={{
            height: j * o.clipStep + 6,
          }}
        >
          {i.tracks.map((E, A) => {
            const G = i.channel(E.id),
              k = G.mute || (v && !G.solo),
              ae = o.clipTop - o.marker - 35 + A * o.clipStep,
              ie =
                i.recording && G.arm && i.recordStart !== null && i.head > i.recordStart
                  ? [
                      {
                        track: E.id,
                        x1: i.recordStart,
                        x2: Math.min(i.head, i.recordEnd ?? i.head),
                      },
                    ]
                  : [];
            const rp = regionParams(i.regions, E.id, E.clip);
            const sel = activeRegion(i);
            const x = quantizedStart(E.x1, rp);
            const badges = regionBadges(rp);
            return (
              <div key={E.id}>
                {E.clip && (
                  <div
                    onPointerDown={() =>
                      i.selectRegion({
                        track: E.id,
                        name: E.clip,
                      })
                    }
                    data-region={E.id}
                    className={`absolute overflow-hidden rounded-md border ${sel?.track === E.id && sel.name === E.clip ? "outline outline-2 outline-amber-300" : ""}`}
                    style={{
                      left: h(x),
                      width: (E.x2 - E.x1) * o.k,
                      top: ae,
                      height: o.clipH,
                      background: E.region,
                      borderColor: i.selected === E.id ? "#fff9" : E.wave + "66",
                      opacity: k ? 0.35 : 1,
                    }}
                  >
                    <div
                      className="absolute inset-x-1 bottom-1 top-[20px]"
                      style={{ transform: `scaleY(${velocityGain(rp.velocity)})` }}
                    >
                      <Waveform seed={A + 3 + SOURCES.indexOf(rp.source) * 7} color={E.wave} />
                    </div>
                    <span className="absolute left-1.5 top-0.5 text-[16px] font-semibold">{E.clip}</span>
                    {badges.length > 0 && (
                      <span className="absolute right-1 top-0.5 z-10 whitespace-nowrap rounded bg-black/70 px-1 text-[12px] text-amber-200">
                        {badges.join(" · ")}
                      </span>
                    )}
                    {E.id === "instr" && (
                      <svg
                        className="absolute inset-0 h-full w-full"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0 34 H93 L100 92"
                          fill="none"
                          stroke="#d1fae5"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                        />
                        <path d="M93 34 H100 V92 Z" fill="#0006" />
                      </svg>
                    )}
                  </div>
                )}
                {[...i.takes.filter((je) => je.track === E.id), ...ie].map((je, $) => {
                  const name = `Prise ${$ + 1}`;
                  const tp = regionParams(i.regions, E.id, name);
                  const takeBadges = regionBadges(tp);
                  return (
                    <div
                      key={$}
                      onPointerDown={() => i.selectRegion({ track: E.id, name })}
                      className={`absolute overflow-hidden rounded-md border border-red-300 bg-red-700/90 ${sel?.track === E.id && sel.name === name ? "outline outline-2 outline-amber-300" : ""}`}
                      style={{
                        left: h(quantizedStart(je.x1, tp)),
                        width: (je.x2 - je.x1) * o.k,
                        top: ae,
                        height: o.clipH,
                      }}
                    >
                      <span className="absolute left-1 top-0.5 whitespace-nowrap text-[13px]">
                        {[name, ...takeBadges].join(" · ")}
                      </span>
                      <div
                        className="absolute inset-x-0 bottom-1 top-5"
                        style={{ transform: `scaleY(${velocityGain(tp.velocity)})` }}
                      >
                        <Waveform seed={$ + 11 + SOURCES.indexOf(tp.source) * 7} color="#fecaca" points={90} />
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div style={box(o.tlX + 8, o.bottom + 3, o.tlW - 16, 9)} className="rounded-full bg-[#2b2c30]">
        <div
          className="h-full rounded-full bg-[#55565c]"
          style={{
            width: i.mode === "rec" ? "94%" : "64%",
          }}
        />
      </div>
      <div
        className="pointer-events-none z-10"
        style={box(o.tlX + y - 1, o.ruler + 20, 2, o.bottom - o.ruler - 20)}
      >
        <div className="absolute inset-0 bg-white" />
        <div
          className="absolute -left-[5px] top-0 h-[16px] w-[12px] bg-zinc-200"
          style={{
            clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)",
          }}
        />
      </div>
    </>
  );
}
