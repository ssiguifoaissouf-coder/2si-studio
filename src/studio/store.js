import { create } from "zustand";
import { REGION_DEFAULTS, channelLevel, firstFreeSlot } from "./mixing.js";
import { useShallow } from "zustand/react/shallow";
import {
  BAR_PX,
  BPM,
  CHANNELS,
  N0,
  Ri,
  TL_END,
  TL_START,
  TRACKS,
  Vm,
  Wm,
  Zm,
  _i,
  af,
  da,
  e2,
  ff,
  km,
  l2,
  ln,
  makeChannel,
  makeInsert,
  oa,
  t2,
  z0,
} from "./data.js";

export let T0;

export const K0 = "2si-notes";

export function u2() {
  try {
    return JSON.parse(localStorage.getItem(K0) ?? "{}");
  } catch {
    return {};
  }
}

export const useStudio = create((i, o) => {
  const h = (d, v) => l2(d.takes, z0(d, v), d.recMode, d.takeFolder),
    r = () => {
      const d = o(),
        v = z0(d, d.head);
      (i({
        playing: !1,
        recording: !1,
        recordStart: null,
        recordEnd: null,
        countIn: 0,
        takes: h(d, d.head),
      }),
        v.length && o().notify("Prise ajoutée (simulation)"));
    },
    m = () => (o().head >= TL_END ? TL_START : o().head),
    b = (d) => (o().preroll ? N0(d - BAR_PX * km) : d);
  return {
    mode: "rec",
    playing: !1,
    recording: !1,
    cycle: !1,
    repeat: !1,
    preroll: !1,
    metronome: !1,
    head: ln,
    tick: 0,
    bpm: BPM,
    signature: [da, Vm],
    loopRange: oa(ln),
    recordStart: null,
    takes: [],
    tracks: TRACKS,
    channels: CHANNELS,
    selected: "lead",
    selectedTrack: "lead",
    selectedRegion: null,
    selectedSlot: 0,
    regions: {},
    limiter: { on: true, ceiling: -0.3, gain: 0, release: "200 ms" },
    inputs: {},
    compression: {},
    monitoring: Wm,
    listen: !0,
    monitorVolume: 34,
    toast: "",
    punchInOn: !0,
    punchIn: ln,
    punchOutOn: !0,
    punchOut: ln + 8 * BAR_PX,
    punchGrid: "1 1",
    autoPunch: !1,
    recMode: "Remplacer",
    takeFolder: !0,
    countInBars: 2,
    countIn: 0,
    recordEnd: null,
    notes: u2(),
    meters: {
      time: 0,
      input: Ri,
      out: Ri,
      gr: [0, 0, 0],
      history: [],
    },
    setRecord: (d) => i(d),
    setNote: (d) => {
      const v = {
        ...o().notes,
        [o().selectedTrack]: d,
      };
      try {
        localStorage.setItem(K0, JSON.stringify(v));
      } catch {}
      i({
        notes: v,
      });
    },
    tickMeters: (d) => {
      const v = o(),
        j = v.meters.time + d,
        y = e2(
          {
            ..._i,
            ...v.inputs[v.selectedTrack],
          },
          j,
        ),
        E = t2(v.compression[v.selectedTrack] ?? af(), y, v.meters.gr, d * 1e3),
        A = ff(v.monitoring.source === "Son direct" ? y : E.out),
        G = [A, ...v.meters.history].slice(0, 12);
      i({
        meters: {
          time: j,
          input: y,
          out: E.out,
          gr: E.gr,
          history: G,
        },
      });
    },
    setMode: (d) =>
      i({
        mode: d,
      }),
    play: () => {
      if (o().playing) return r();
      const d = m();
      i({
        playing: !0,
        head: b(d),
        loopRange: oa(d),
      });
    },
    stop: () => {
      if (o().playing) return r();
      i({
        head: TL_START,
        loopRange: oa(TL_START),
      });
    },
    record: () => {
      const d = o();
      if (d.recording) return r();
      if (!d.tracks.some((ae) => d.channels.find((ie) => ie.id === ae.id)?.arm)) {
        d.notify("Armez au moins une piste (bouton R)");
        return;
      }
      const v = d.autoPunch,
        j = v || d.punchInOn,
        y = v || d.punchOutOn;
      if ((v || (d.punchInOn && d.punchOutOn)) && d.punchOut <= d.punchIn) {
        d.notify("Le punch out doit être après le punch in");
        return;
      }
      const E = v && !d.playing ? d.punchIn : m(),
        A = j ? Math.max(E, d.punchIn) : E,
        G = y && d.punchOut > A ? d.punchOut : null,
        k = d.cycle || d.repeat;
      i({
        playing: !0,
        recording: !0,
        recordStart: A,
        recordEnd: G,
        countIn: d.playing ? 0 : d.countInBars * da,
        head: d.playing ? d.head : b(E),
        loopRange:
          k && v
            ? {
                start: d.punchIn,
                end: d.punchOut,
              }
            : d.playing
              ? d.loopRange
              : oa(E),
      });
    },
    seek: (d) => {
      const v = o(),
        j = N0(d);
      i({
        head: j,
        countIn: 0,
        loopRange: oa(j),
        takes: h(v, v.head),
        recordStart: v.recording ? j : null,
        recordEnd: v.recording && v.recordEnd > j ? v.recordEnd : null,
      });
    },
    advance: (d) => {
      const v = o();
      if (!v.playing) return;
      if (v.countIn > 0) {
        const A = v.countIn - (d * v.bpm) / 60;
        i({
          countIn: Math.max(0, A),
          tick: v.tick + 1,
        });
        return;
      }
      const { loopRange: j } = v;
      let y = v.head + d * Zm;
      const E = v.cycle || v.repeat;
      if (E && v.head < j.end && y >= j.end) {
        const A = v.autoPunch || v.punchInOn,
          G = v.autoPunch || v.punchOutOn;
        i({
          head: j.start + Math.min(y - j.end, 1),
          tick: v.tick + 1,
          takes: h(v, j.end),
          recordStart: v.recording ? (A && v.punchIn < j.end ? Math.max(j.start, v.punchIn) : j.start) : null,
          recordEnd: v.recording && G && v.punchOut > j.start ? v.punchOut : null,
        });
        return;
      }
      if (!E && v.recording && v.recordEnd !== null && y >= v.recordEnd) {
        (i({
          head: y,
          tick: v.tick + 1,
          takes: h(v, v.recordEnd),
          recording: !1,
          recordStart: null,
          recordEnd: null,
        }),
          v.notify("Punch out — prise terminée"));
        return;
      }
      if (y >= TL_END) {
        (i({
          head: TL_END,
        }),
          r());
        return;
      }
      i({
        head: y,
        tick: v.tick + 1,
      });
    },
    setCycle: (d) =>
      i({
        cycle: d,
        ...(d && {
          loopRange: oa(o().head),
        }),
      }),
    setRepeat: (d) =>
      i({
        repeat: d,
        ...(d && {
          loopRange: oa(o().head),
        }),
      }),
    setPreroll: (d) =>
      i({
        preroll: d,
      }),
    setMetronome: (d) =>
      i({
        metronome: d,
      }),
    setListen: (d) =>
      i({
        listen: d,
      }),
    setMonitorVolume: (d) =>
      i({
        monitorVolume: d,
      }),
    setMonitoring: (d) =>
      i((v) => ({
        monitoring: {
          ...v.monitoring,
          ...d,
        },
      })),
    setInput: (d) =>
      i((v) => {
        const j = (E) => ({
            ..._i,
            ...v.inputs[E],
            ...d,
          }),
          y = {
            ...v.inputs,
            [v.selectedTrack]: j(v.selectedTrack),
          };
        return (
          "phaseInvert" in d &&
            y[v.selectedTrack].polarityLink &&
            v.channels
              .filter((E) => E.arm)
              .forEach((E) => {
                y[E.id] = {
                  ..._i,
                  ...v.inputs[E.id],
                  phaseInvert: d.phaseInvert,
                };
              }),
          {
            inputs: y,
          }
        );
      }),
    setCompressor: (d, v) =>
      i((j) => {
        const y = j.compression[j.selectedTrack] ?? af();
        return {
          compression: {
            ...j.compression,
            [j.selectedTrack]: y.map((E, A) =>
              A === d
                ? {
                    ...E,
                    ...v,
                  }
                : E,
            ),
          },
        };
      }),
    setSelected: (id) =>
      i((s) => ({
        selected: id,
        selectedSlot: s.selected === id ? s.selectedSlot : firstFreeSlot(s.channels.find((c) => c.id === id)),
        selectedTrack: s.tracks.some((t) => t.id === id) ? id : s.selectedTrack,
        selectedRegion: s.selectedRegion?.track === id ? s.selectedRegion : null,
      })),
    selectSlot: (id, index) => {
      o().setSelected(id);
      i({ selectedSlot: index });
    },
    selectRegion: (d) => {
      (o().setSelected(d.track),
        i({
          selectedRegion: d,
        }));
    },
    channel: (d) => o().channels.find((v) => v.id === d),
    level: (id, side = 0) => channelLevel(o(), id, side),
    update: (d, v) =>
      i((j) => ({
        channels: j.channels.map((y) =>
          y.id === d
            ? {
                ...y,
                ...v,
              }
            : y,
        ),
      })),
    assignPlugin: (name) => {
      const channel = o().channel(o().selected);
      const slot = o().selectedSlot;
      o().update(channel.id, {
        inserts: channel.inserts.map((p, k) => (k === slot ? makeInsert(name) : p)),
      });
      o().notify(`${name} → « ${channel.name} », insert ${slot + 1}`);
    },
    toggleBypass: (id, slot) =>
      o().update(id, {
        inserts: o().channel(id).inserts.map((p, k) => (k === slot && p ? { ...p, bypass: !p.bypass } : p)),
      }),
    removeInsert: (id, slot) =>
      o().update(id, { inserts: o().channel(id).inserts.map((p, k) => (k === slot ? null : p)) }),
    setRegion: (key, patch) =>
      i((s) => ({ regions: { ...s.regions, [key]: { ...REGION_DEFAULTS, ...s.regions[key], ...patch } } })),
    setLimiter: (patch) => i((s) => ({ limiter: { ...s.limiter, ...patch } })),
    addTrack: (d) => {
      const v = o().tracks.length + 1,
        j = `t${Date.now()}`,
        y = d === "mic" ? `Voix ${v}` : `Piste audio ${v}`;
      (i((E) => ({
        tracks: [
          ...E.tracks,
          {
            id: j,
            name: y,
            kind: d,
            icon: "#38bdf8",
            region: "#0e5a73",
            clip: "",
            wave: "#7dd3fc",
            x1: 0,
            x2: 0,
          },
        ],
        channels: [...E.channels, makeChannel(j, y, "#0e5a73", 0, [])],
      })),
        o().setSelected(j));
    },
    notify: (d) => {
      (clearTimeout(T0),
        i({
          toast: d,
        }),
        (T0 = setTimeout(
          () =>
            i({
              toast: "",
            }),
          2200,
        )));
    },
  };
});

export function useStudioPick(...i) {
  return useStudio(
    useShallow((o) => {
      const h = {};
      for (const r of i) h[r] = o[r];
      return h;
    }),
  );
}
