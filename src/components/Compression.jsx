import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Fm, af, iu } from "../studio/data.js";
import { Knob } from "./ui.jsx";
import { MaximizeIcon, Y2 } from "./icons.jsx";
import { useStudioPick } from "../studio/store.js";

export function GainMeter({ gr: i, w: o, h }) {
  const r = 42 - Math.min(20, i) * 4.2;
  return (
    <div
      title={`Réduction de gain : -${i.toFixed(1)} dB`}
      className="relative shrink-0 overflow-hidden rounded-[3px] border-2 border-[#111]"
      style={{
        width: o,
        height: h,
        background: "radial-gradient(ellipse at 50% 100%,#ffe7a3,#f5b841 80%,#c98a1c)",
        boxShadow: "inset 0 1px 4px #0008",
      }}
    >
      <svg viewBox="0 0 100 60" className="h-full w-full">
        <path d="M14 32 Q50 6 86 32" fill="none" stroke="#3b2a08" strokeWidth="1" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((m) => (
          <line
            key={m}
            x1="50"
            y1="10"
            x2="50"
            y2="17"
            stroke={m < 3 ? "#b91c1c" : "#3b2a08"}
            strokeWidth="1.2"
            transform={`rotate(${-42 + m * 10.5} 50 60)`}
          />
        ))}
        <text x="10" y="24" fontSize="8" fill="#3b2a08">
          20
        </text>
        <text x="84" y="24" fontSize="8" fill="#3b2a08">
          0
        </text>
        <text x="50" y="43" fontSize="8" textAnchor="middle" fill="#3b2a08" fontWeight="700">
          RÉD. dB
        </text>
        <line
          x1="50"
          y1="60"
          x2="50"
          y2="12"
          stroke="#111"
          strokeWidth="1.6"
          style={{
            transform: `rotate(${r}deg)`,
            transformOrigin: "50px 60px",
            transition: "transform .12s",
          }}
        />
        <circle cx="50" cy="60" r="7" fill="#1c1917" />
      </svg>
    </div>
  );
}

export const Screw = ({ s: i = 8 }) => (
  <span
    className="block rounded-full"
    style={{
      width: i,
      height: i,
      background:
        "linear-gradient(135deg,transparent 42%,#222 45% 55%,transparent 58%),radial-gradient(circle at 35% 30%,#fff,#777)",
    }}
  />
);

export function CompressorUnit({ m: i, p: o, set: h, gr: r, large: m, onExpand: b }) {
  const d = i.id === "opto",
    v = m ? 64 : d ? 30 : i.id === "bus" ? 24 : 23,
    j = Fm.map(([y, E, A]) => (
      <div
        key={y}
        className="flex flex-col items-center leading-none"
        style={{
          width: m ? 108 : 38,
          gap: m ? 8 : 1,
        }}
      >
        <span
          className="uppercase tracking-tighter"
          style={{
            fontSize: m ? 14 : 8,
          }}
        >
          {E}
        </span>
        <Knob
          variant={i.knob}
          size={v}
          label={`${i.name} — ${E}`}
          value={o[y]}
          min={i.ranges[y][0]}
          max={i.ranges[y][1]}
          def={i.init[y]}
          onChange={(G) =>
            h({
              [y]: G,
            })
          }
        />
        <span
          className="whitespace-nowrap tabular-nums opacity-80"
          style={{
            fontSize: m ? 15 : 9,
          }}
        >
          {A(o[y])}
        </span>
      </div>
    ));
  return (
    <div
      onClick={(y) => {
        b && !y.target.closest("button,[role=slider],[role=switch]") && b();
      }}
      title={b ? `Ouvrir les réglages : ${i.name}` : void 0}
      className={`flex items-stretch overflow-hidden rounded-[5px] border border-black ${b ? "cursor-pointer hover:brightness-110" : ""}`}
      style={{
        height: m ? 220 : i.h,
        color: i.ink,
        background: i.face,
        boxShadow: "inset 0 1px 0 #fff3,0 2px 4px #0008",
      }}
    >
      <Ps s={m ? 16 : void 0} />
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {(d || m) && (
          <div
            className="flex items-center justify-between px-2 leading-none"
            style={{
              fontSize: m ? 18 : 11,
            }}
          >
            <b className="uppercase tracking-wide">{i.name}</b>
            <span
              className="opacity-70"
              style={{
                fontSize: m ? 13 : 9,
              }}
            >
              {i.sub}
            </span>
          </div>
        )}
        <div
          className="flex items-center justify-between px-1.5"
          style={{
            marginTop: m ? 16 : d ? 6 : 0,
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <C_w0 on={o.on} color="#4ade80" size={m ? 12 : 7} />
            <Y0
              big={m}
              on={o.on}
              label={`${i.name} : en service`}
              onClick={() =>
                h({
                  on: !o.on,
                })
              }
            />
            <span
              className="uppercase"
              style={{
                fontSize: m ? 12 : 7,
              }}
            >
              {o.on ? "Actif" : "Contourné"}
            </span>
          </div>
          <div className="flex items-center">{j}</div>
          <div className="flex flex-col items-center gap-1">
            <C_w0 on={o.on && r > 6} size={m ? 12 : 7} />
            <Y0
              big={m}
              on={o.sw}
              label={`${i.swLabel[0]} / ${i.swLabel[1]}`}
              onClick={() =>
                h({
                  sw: !o.sw,
                })
              }
            />
            <span
              className="whitespace-nowrap uppercase"
              style={{
                fontSize: m ? 12 : 7,
              }}
            >
              {i.swLabel[o.sw ? 1 : 0]}
            </span>
          </div>
          <GainMeter gr={r} w={m ? 190 : d ? 76 : 68} h={m ? 118 : d ? 52 : 40} />
        </div>
        {!d && !m && (
          <div className="px-9 text-center text-[8px] font-bold uppercase leading-[9px] tracking-widest opacity-75">
            {i.name}
          </div>
        )}
        {m && (
          <div className="mt-2 text-center text-[14px] tabular-nums opacity-80">
            Réduction de gain : −{r.toFixed(1)}
            {" dB"}
          </div>
        )}
      </div>
      {b && (
        <button
          onClick={b}
          aria-label={`Agrandir ${i.name}`}
          title="Agrandir la façade"
          className="flex shrink-0 text-black"
        >
          <Ps>
            <MaximizeIcon size={11} />
          </Ps>
        </button>
      )}
      {m && <Ps s={16} />}
    </div>
  );
}

export const P2 = af();

export function CompressionChain() {
  const i = useStudioPick("selectedTrack", "compression", "setCompressor", "meters"),
    o = i.compression[i.selectedTrack] ?? P2,
    [h, r] = useState(null),
    m = (d) => (v) =>
      i.setCompressor(d, {
        ...(v.sw !== void 0 && iu[d].id === "fet"
          ? {
              ratio: v.sw ? 20 : 4,
            }
          : {}),
        ...v,
      }),
    b = i.meters.gr.map((d) => Math.min(20, d));
  return (
    useEffect(() => {
      if (h === null) return;
      const d = (v) => v.key === "Escape" && r(null);
      return (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d));
    }, [h]),
    (
      <>
        <div className="flex flex-col gap-[5px]">
          {iu.map((d, v) => (
            <CompressorUnit key={d.id} m={d} p={o[v]} set={m(v)} gr={b[v]} onExpand={() => r(v)} />
          ))}
        </div>
        {h !== null &&
          createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3"
              onPointerDown={(d) => d.target === d.currentTarget && r(null)}
            >
              <div className="max-w-full overflow-auto">
                <div
                  style={{
                    width: 1e3,
                  }}
                >
                  <div className="mb-2 flex justify-between text-sm text-zinc-300">
                    <span>
                      Glissez les boutons verticalement · double-clic pour réinitialiser · Échap pour fermer
                    </span>
                    <button onClick={() => r(null)} aria-label="Fermer">
                      <Y2 />
                    </button>
                  </div>
                  <div className="mb-2 flex justify-end gap-2 text-sm">
                    <button
                      aria-pressed={!o[h].on}
                      onClick={() =>
                        m(h)({
                          on: !o[h].on,
                        })
                      }
                      className={`rounded-md border border-white/15 px-4 py-1.5 font-semibold ${o[h].on ? "bg-[#26272b] text-zinc-200" : "bg-amber-500 text-black"}`}
                    >
                      {o[h].on ? "Bypass" : "Bypass activé"}
                    </button>
                    <button
                      onClick={() => m(h)(iu[h].init)}
                      className="rounded-md border border-white/15 bg-[#26272b] px-4 py-1.5 text-zinc-200"
                    >
                      Réinitialiser
                    </button>
                  </div>
                  <CompressorUnit large={!0} m={iu[h]} p={o[h]} set={m(h)} gr={b[h]} />
                </div>
              </div>
            </div>,
            document.body,
          )}
      </>
    )
  );
}

export const Ps = ({ s: i, children: o }) => (
  <div
    className="flex shrink-0 flex-col items-center justify-between rounded-[3px] py-1.5"
    style={{
      width: i ? 30 : 17,
      background: "linear-gradient(90deg,#8d8d93,#d4d4d8 45%,#77777d)",
    }}
  >
    <Screw s={i} />
    {o}
    <Screw s={i} />
  </div>
);

export const C_w0 = ({ on: i, color: o = "#ef4444", size: h = 7 }) => (
  <span
    className="block shrink-0 rounded-full"
    style={{
      width: h,
      height: h,
      background: i ? o : "#3f1d1d",
      boxShadow: i ? `0 0 6px 1px ${o}` : "none",
    }}
  />
);

export const Y0 = ({ on: i, onClick: o, label: h, big: r }) => (
  <button
    role="switch"
    aria-checked={i}
    aria-label={h}
    title={h}
    onClick={o}
    className="relative shrink-0 rounded-full border border-black bg-[#0a0a0a]"
    style={{
      width: r ? 24 : 13,
      height: r ? 40 : 24,
    }}
  >
    <span
      className="absolute left-1/2 -translate-x-1/2 rounded-full transition-all"
      style={{
        width: r ? 18 : 9,
        height: r ? 20 : 12,
        top: i ? 1 : r ? 17 : 10,
        background: "linear-gradient(#fff,#8a8a90)",
      }}
    />
  </button>
);
