import { useStudioPick } from "../studio/store.js";
import { HSlider, Menu, Panel, Select, box } from "./ui.jsx";
import { ChartIcon, HeadphonesIcon, PlusIcon, SearchIcon, VolumeIcon, VolumeOffIcon } from "./icons.jsx";
import { Ci } from "../studio/data.js";
import { ModeSwitch } from "./TransportBar.jsx";
import { Timeline } from "./Timeline.jsx";
import { WaveEditor } from "./WaveEditor.jsx";
import { RecordInspector } from "./RecordInspector.jsx";

export function StatusBar() {
  const i = useStudioPick(
      "recording",
      "countIn",
      "head",
      "recordStart",
      "monitorVolume",
      "setMonitorVolume",
      "setListen",
      "listen",
      "monitoring",
      "setMonitoring",
    ),
    { enabled: o, reverb: h, delay: r, source: m } = i.monitoring,
    b = (v) =>
      i.setMonitoring({
        reverb: v,
      }),
    d = (v) =>
      i.setMonitoring({
        delay: v,
      });
  return (
    <>
      <Panel x={12} y={1068} w={1422} h={74} />
      <ChartIcon style={box(26, 1084, 36, 36)} className="text-[#2a8cff]" strokeWidth={5} />
      <div style={box(78, 1090, 250, 22)} className={`text-[16px] ${i.recording ? "text-red-400" : ""}`}>
        {i.countIn > 0
          ? `Décompte : ${Math.ceil(i.countIn)} temps…`
          : i.recording && i.recordStart > i.head
            ? `En attente du punch in (${Ci(i.recordStart)})`
            : i.recording
              ? "Enregistrement en cours…"
              : "Prêt pour l'enregistrement"}
      </div>
      <HeadphonesIcon style={box(368, 1088, 30, 30)} />
      <div style={box(412, 1092, 220, 22)} className="flex items-center gap-1.5 text-[16px]">
        {o ? "Monitoring : Activé " : "Monitoring : Désactivé "}
        <span className={`size-3 rounded-full ${o ? "bg-green-500" : "bg-zinc-600"}`} />
      </div>
      <div style={box(646, 1092, 260, 22)} className="text-[16px]">
        Latence : 128 échantillons
      </div>
      <div style={box(1122, 1093, 180, 20)}>
        <HSlider
          label="Volume d'écoute"
          value={i.monitorVolume}
          onChange={i.setMonitorVolume}
          className="w-full"
        />
      </div>
      <button
        aria-label="Couper l'écoute"
        onClick={() => i.setListen(!i.listen)}
        style={box(1324, 1090, 30, 26)}
      >
        {i.listen ? <VolumeIcon /> : <VolumeOffIcon className="text-red-400" />}
      </button>
      <Panel x={1440} y={1068} w={600} h={78} />
      <div
        style={box(1455, 1087, 48, 48)}
        className="flex items-center justify-center rounded-full bg-black/40 text-[#2a8cff]"
      >
        <HeadphonesIcon size={34} strokeWidth={2.6} />
      </div>
      <div style={box(1522, 1074, 320, 20)} className="text-[15px] font-bold text-[#2a8cff]">
        ÉCOUTE CASQUE — NON IMPRIMÉE
      </div>
      {[
        [1099, "Réverb", h, b],
        [1122, "Delay", r, d],
      ].map(([v, j, y, E]) => (
        <div
          key={j}
          style={box(1522, v, 336, 20)}
          title={m === "Son direct" ? "Inactif en « Son direct »" : void 0}
          className={`flex items-center text-[15px] ${m === "Son direct" ? "opacity-50" : ""}`}
        >
          <span className="w-[60px]">
            {j}
            {" :"}
          </span>
          <span className="w-[40px] text-right">
            {y}
            {" %"}
          </span>
          <HSlider label={j} value={y} onChange={E} className="ml-2 flex-1" />
        </div>
      ))}
      <div style={box(1880, 1112, 142, 27)} className="text-[15px]">
        <Select
          value={m}
          onChange={(v) =>
            i.setMonitoring({
              source: v,
            })
          }
          label="Source casque"
          options={["Son direct", "Avec effets"]}
          className="h-full w-full"
        />
      </div>
    </>
  );
}

export function RecordView() {
  const i = useStudioPick("channels", "update", "notify", "addTrack");
  return (
    <>
      <Panel x={10} y={111} w={1604} h={612} className="!bg-[#1f2024]" />
      <div style={box(18, 121, 90, 28)} className="z-20 text-[16px]">
        <Menu
          label="Édition"
          className="btn h-[28px]"
          items={[
            [
              "Tout désarmer",
              () =>
                i.channels.forEach((o) =>
                  i.update(o.id, {
                    arm: !1,
                  }),
                ),
            ],
            [
              "Réactiver toutes les pistes",
              () =>
                i.channels.forEach((o) =>
                  i.update(o.id, {
                    mute: !1,
                    solo: !1,
                  }),
                ),
            ],
          ]}
        />
      </div>
      <ModeSwitch x={120} y={115} w={422} />
      <div style={box(1090, 121, 520, 29)} className="flex items-center justify-end gap-2 text-[15px]">
        {"Magnétisme : "}
        <Select
          label="Magnétisme"
          options={["Intelligent", "Absolu", "Désactivé"]}
          className="h-full w-[136px]"
        />
        <span className="ml-2">Grille :</span>{" "}
        <Select label="Grille" options={["Mesures", "Temps", "Secondes"]} className="h-full w-[122px]" />
        <button
          aria-label="Rechercher une piste"
          onClick={() => i.notify("Recherche : pas encore disponible")}
          className="ml-1 flex h-full w-[38px] items-center justify-center rounded-md border border-white/10"
        >
          <SearchIcon size={18} />
        </button>
      </div>
      <div style={box(22, 165, 260, 28)} className="z-20 flex items-center text-[16px]">
        <Menu
          label="Ajouter une piste"
          items={[
            ["Piste vocale", () => i.addTrack("mic")],
            ["Piste audio", () => i.addTrack("note")],
          ]}
        >
          <PlusIcon size={20} />
          {" Ajouter une piste"}
        </Menu>
      </div>
      <Timeline />
      <WaveEditor />
      <RecordInspector />
      <StatusBar />
    </>
  );
}
