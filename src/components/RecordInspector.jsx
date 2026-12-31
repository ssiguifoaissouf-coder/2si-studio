import { RecordMixPanel } from "./mix/RecordMixPanel.jsx";
import { useState, useEffect } from "react";
import { useStudioPick } from "../studio/store.js";
import { BAR_PX, Ci, Ri, TL_END, TL_START, _i, a2, ff, n2 } from "../studio/data.js";
import { Check, HMeter, HSlider, Knob, Panel, Select, Switch, box } from "./ui.jsx";
import { CableIcon, HeadphonesIcon, LinkIcon, MicIcon, SlidersVerticalIcon } from "./icons.jsx";
import { CompressionChain } from "./Compression.jsx";

export function RecordInspector() {
  const i = useStudioPick(
      "meters",
      "seek",
      "setRecord",
      "setNote",
      "notes",
      "punchInOn",
      "punchIn",
      "punchOutOn",
      "punchOut",
      "punchGrid",
      "autoPunch",
      "recMode",
      "takeFolder",
      "countInBars",
      "setCycle",
      "cycle",
      "selectedTrack",
      "inputs",
      "setInput",
      "monitoring",
      "setMonitoring",
      "record",
      "recording",
    ),
    [o, h] = useState("insp"),
    r = {
      ..._i,
      ...i.inputs[i.selectedTrack],
    },
    m = r.gain,
    b = (w) =>
      i.setInput({
        gain: w,
      }),
    d = r.phantom,
    v = (w) =>
      i.setInput({
        phantom: w,
      }),
    j = r.lowCut,
    y = (w) =>
      i.setInput({
        lowCut: w,
      }),
    E = r.antiNoise,
    A = (w) =>
      i.setInput({
        antiNoise: w,
      }),
    G = r.polarityLink,
    k = (w) =>
      i.setInput({
        polarityLink: w,
      }),
    ae = r.phaseInvert,
    ie = (w) =>
      i.setInput({
        phaseInvert: w,
      }),
    je = i.monitoring.enabled,
    $ = (w) =>
      i.setMonitoring({
        enabled: w,
      }),
    [He, fe] = useState(""),
    Xe = i.meters.input,
    $e = ff(Xe),
    Be = TL_END - TL_START,
    W = Math.round(((i.punchIn - TL_START) / Be) * 100),
    qe = (w) => {
      const Ee = n2(TL_START + (w / 100) * Be, i.punchGrid),
        Le = Math.min(Ee, TL_END - BAR_PX);
      i.setRecord({
        punchIn: Le,
        ...(i.punchOut <= Le && {
          punchOut: Math.min(TL_END, Le + BAR_PX),
        }),
      });
    },
    st = () => {
      const w = a2(He);
      w === null || w <= i.punchIn
        ? fe(Ci(i.punchOut))
        : i.setRecord({
            punchOut: w,
          });
    },
    F = (w, Ee) => (
      <div style={box(1640, w, 384, 24)} className="flex items-center">
        {Ee}
      </div>
    );
  return (
    useEffect(() => fe(Ci(i.punchOut)), [i.punchOut]),
    (
      <>
        <div style={box(1631, 119, 410, 27)} className="flex gap-1 text-[15px]">
          {[
            ["insp", "Inspecteur Enregistrement", "w-[210px]"],
            ["mix", "Mixage", "w-[90px]"],
            ["marks", "Marqueurs", "w-[104px]"],
          ].map(([id, text, width]) => (
            <button
              key={id}
              aria-pressed={o === id}
              onClick={() => h(id)}
              className={`${width} rounded ${o === id ? "bg-[#14508f]" : "text-zinc-300"}`}
            >
              {text}
            </button>
          ))}
        </div>
        {o === "mix" ? (
          <RecordMixPanel />
        ) : o === "marks" ? (
          <Panel x={1627} y={155} w={411} h={903} className="p-3">
            {[
              ["Intro", 428],
              ["Couplet", 601],
              ["Refrain", 892],
              ["Pont", 1123],
              ["Refrain final", 1365],
            ].map(([w, Ee]) => (
              <button
                key={w}
                onClick={() => i.seek(Ee)}
                className="mb-1 flex w-full justify-between rounded bg-white/5 px-3 py-2 text-[16px] hover:bg-white/10"
              >
                <span>{w}</span>
                <span className="text-zinc-400">
                  {"mesure "}
                  {Math.floor((Ee - 428) / BAR_PX) + 1}
                </span>
              </button>
            ))}
          </Panel>
        ) : (
          <>
            <Panel x={1627} y={155} w={411} h={318} />
            <MicIcon style={box(1644, 164, 24, 26)} />
            <div style={box(1685, 161, 200, 24)} className="text-[16px] font-semibold">
              Entrée audio
            </div>
            <CableIcon style={box(1648, 197, 22, 22)} className="text-zinc-400" />
            <div style={box(1686, 190, 336, 30)} className="text-[16px]">
              <Select
                value={r.device}
                onChange={(w) =>
                  i.setInput({
                    device: w,
                  })
                }
                label="Entrée audio"
                options={["Interface audio — Entrée 1", "Interface audio — Entrée 2", "Micro intégré"]}
                className="h-full w-full justify-center"
              />
            </div>
            <div style={box(1686, 227, 336, 27)} className="flex items-center gap-2 text-[15px]">
              <span className="ml-5">Microphone :</span>
              <Select
                value={r.microphone}
                onChange={(w) =>
                  i.setInput({
                    microphone: w,
                  })
                }
                label="Microphone"
                options={["Micro à condensateur", "Micro dynamique", "Micro à ruban"]}
                className="h-full flex-1"
              />
            </div>
            <div style={box(1627, 261, 411, 1)} className="bg-white/10" />
            <div style={box(1643, 267, 96, 96)} className="rounded-full">
              <svg viewBox="0 0 100 100" className="absolute inset-0">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#111"
                  strokeWidth="8"
                  strokeDasharray="212 283"
                  transform="rotate(135 50 50)"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#2a8cff"
                  strokeWidth="8"
                  strokeDasharray={`${(m / 70) * 212} 283`}
                  transform="rotate(135 50 50)"
                />
              </svg>
              <div className="absolute left-[13px] top-[13px]">
                <Knob label="Gain d'entrée" min={0} max={70} def={46} value={m} onChange={b} size={70} />
              </div>
            </div>
            <div style={box(1633, 362, 116, 50)} className="text-center text-[16px]">
              <div className="font-semibold">
                {m.toFixed(1)}
                {" dB"}
              </div>
              <div className="mt-1.5">Gain d'entrée</div>
            </div>
            <div style={box(1766, 261, 1, 162)} className="bg-white/10" />
            {[
              [275, "Alimentation Phantom 48V", d, v],
              [314, "Filtre coupe-bas 80 Hz", j, y],
              [393, "Filtre anti-bruit", E, A],
            ].map(([w, Ee, Le, we]) => (
              <div
                key={Ee}
                style={box(1788, w, 236, 22)}
                className="flex items-center justify-between text-[15px]"
              >
                {Ee}
                <Switch label={Ee} on={Le} onChange={we} />
              </div>
            ))}
            <div style={box(1788, 350, 236, 26)} className="flex items-center text-[15px]">
              Polarité :
              <button
                aria-pressed={G}
                title="Liaison"
                onClick={() => k(!G)}
                className={`ml-4 flex h-6 w-[52px] items-center justify-center rounded-full ${G ? "bg-black/50" : "bg-white/5 text-zinc-500"}`}
              >
                <LinkIcon size={15} />
              </button>
              <button
                aria-pressed={ae}
                title="Inverser la phase"
                onClick={() => ie(!ae)}
                className={`ml-auto mr-6 flex size-6 items-center justify-center rounded-full text-[18px] ${ae ? "bg-sky-600" : ""}`}
              >
                Ø
              </button>
            </div>
            <div style={box(1766, 384, 272, 1)} className="bg-white/10" />
            <div style={box(1627, 423, 411, 1)} className="bg-white/10" />
            <span
              style={box(1646, 442, 14, 14)}
              className={`rounded-full ${Xe > -1 ? "bg-red-500 shadow-[0_0_8px_#ef4444]" : Xe > -60 ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-zinc-600"}`}
            />
            <div
              style={box(1670, 438, 296, 22)}
              className="rounded bg-[#0b0c0e] p-1"
              title={`Niveau d'entrée : ${Xe <= Ri ? "silence" : `${Xe.toFixed(1)} dBFS`}`}
            >
              <HMeter level={$e} className="h-full w-full" />
            </div>
            <div style={box(1980, 439, 50, 20)} className="text-[15px]">
              {m.toFixed(0)}
              {" dB"}
            </div>
            <Panel x={1627} y={480} w={411} h={252} />
            <div style={box(1643, 486, 385, 22)} className="flex items-center gap-3 text-[16px]">
              <SlidersVerticalIcon size={20} />
              <b>Chaîne de compression</b>
              <span className="ml-auto text-[14px] text-zinc-400">3 modules</span>
            </div>
            <div style={box(1628, 513, 409, 216)}>
              <CompressionChain />
            </div>
            <Panel x={1627} y={736} w={411} h={322} />
            <HeadphonesIcon style={box(1640, 742, 22, 22)} />
            <div style={box(1674, 742, 200, 22)} className="text-[16px] font-semibold">
              Monitoring
            </div>
            <div style={box(1986, 743, 40, 20)}>
              <Switch label="Monitoring" on={je} onChange={$} />
            </div>
            <div style={box(1627, 771, 411, 1)} className="bg-white/10" />
            <div className="text-[15px]">
              {F(
                775,
                <Check
                  on={je && i.monitoring.source === "Son direct"}
                  onChange={(w) =>
                    i.setMonitoring({
                      source: w ? "Son direct" : "Avec effets",
                      ...(w && {
                        enabled: !0,
                      }),
                    })
                  }
                >
                  Écoute directe (sans effet){je ? "" : " — coupée"}
                </Check>,
              )}
              {F(
                807,
                <>
                  <Check
                    on={i.punchInOn}
                    onChange={(w) =>
                      i.setRecord({
                        punchInOn: w,
                      })
                    }
                  >
                    Punch in :
                  </Check>
                  <div className="ml-auto flex h-[22px] w-[206px] items-center gap-2 rounded border border-white/10 bg-[#1b1c20] px-2">
                    <HSlider
                      label="Position punch in"
                      value={W}
                      onChange={qe}
                      className="w-[130px]"
                      color="#777"
                    />
                    <span className="ml-auto whitespace-nowrap tabular-nums">{Ci(i.punchIn)}</span>
                  </div>
                </>,
              )}
              {F(
                834,
                <>
                  <Check
                    on={i.punchOutOn}
                    onChange={(w) =>
                      i.setRecord({
                        punchOutOn: w,
                      })
                    }
                  >
                    Punch out :
                  </Check>
                  <input
                    aria-label="Position punch out"
                    title="mesure.temps.division"
                    value={He}
                    onChange={(w) => fe(w.target.value)}
                    onBlur={st}
                    onKeyDown={(w) => w.key === "Enter" && st()}
                    className="ml-auto h-[22px] w-[56px] rounded border border-white/10 bg-[#1b1c20] px-1.5"
                  />
                  <Select
                    label="Subdivision"
                    options={["1 1", "1 2", "1 4"]}
                    value={i.punchGrid}
                    onChange={(w) =>
                      i.setRecord({
                        punchGrid: w,
                      })
                    }
                    className="ml-1 h-[22px] w-[146px]"
                  />
                </>,
              )}
              {F(
                861,
                <>
                  Mode :
                  <Select
                    label="Mode"
                    options={["Remplacer", "Superposer", "Fusionner"]}
                    value={i.recMode}
                    onChange={(w) =>
                      i.setRecord({
                        recMode: w,
                      })
                    }
                    className="ml-auto h-[24px] w-[206px]"
                  />
                </>,
              )}
              {F(
                891,
                <Check
                  on={i.autoPunch}
                  onChange={(w) =>
                    i.setRecord({
                      autoPunch: w,
                    })
                  }
                >
                  Auto Punch
                </Check>,
              )}
              {F(
                917,
                <Check on={i.cycle} onChange={i.setCycle}>
                  Enregistrement en boucle
                </Check>,
              )}
              {F(
                940,
                <Check
                  on={i.takeFolder}
                  onChange={(w) =>
                    i.setRecord({
                      takeFolder: w,
                    })
                  }
                >
                  Créer un dossier de prises
                </Check>,
              )}
              {F(
                967,
                <>
                  <span className="whitespace-nowrap">Compteur avant enregistrement :</span>
                  <Select
                    label="Compteur avant"
                    options={["2 mesures", "1 mesure", "4 mesures", "Aucun"]}
                    value={
                      i.countInBars === 0 ? "Aucun" : `${i.countInBars} mesure${i.countInBars > 1 ? "s" : ""}`
                    }
                    onChange={(w) =>
                      i.setRecord({
                        countInBars: parseInt(w) || 0,
                      })
                    }
                    className="ml-auto h-[23px] w-[114px]"
                  />
                </>,
              )}
              {F(
                996,
                <>
                  Notes :
                  <input
                    aria-label="Notes"
                    placeholder="Ajouter une note…"
                    value={i.notes[i.selectedTrack] ?? ""}
                    onChange={(w) => i.setNote(w.target.value)}
                    className="ml-auto h-[26px] w-[254px] rounded bg-[#1b1c20] px-2"
                  />
                </>,
              )}
            </div>
            <button
              onClick={i.record}
              style={box(1767, 1033, 232, 23)}
              className={`flex items-center gap-4 rounded px-3 text-[15px] font-semibold ${i.recording ? "animate-pulse bg-red-600" : "bg-[#9c1c22] hover:bg-[#b9222a]"}`}
            >
              <span className={`size-3 bg-white ${i.recording ? "" : "rounded-full"}`} />
              {i.recording ? "Arrêter" : "Enregistrer"}
            </button>
          </>
        )}
      </>
    )
  );
}
