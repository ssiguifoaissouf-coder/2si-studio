// @ts-nocheck
/* Application 2SI Studio, reprise telle quelle de la version en ligne (code compilé).
   Les seuls ajouts sont repérés par « [FX] » ; tout le traitement sonore est dans src/ext. */
import * as __fx from "../ext/studioFx";
(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const p of document.querySelectorAll('link[rel="modulepreload"]')) s(p);
  new MutationObserver((p) => {
    for (const m of p)
      if (m.type === "childList")
        for (const f of m.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && s(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function c(p) {
    const m = {};
    return (
      p.integrity && (m.integrity = p.integrity),
      p.referrerPolicy && (m.referrerPolicy = p.referrerPolicy),
      p.crossOrigin === "use-credentials"
        ? (m.credentials = "include")
        : p.crossOrigin === "anonymous"
          ? (m.credentials = "omit")
          : (m.credentials = "same-origin"),
      m
    );
  }
  function s(p) {
    if (p.ep) return;
    p.ep = !0;
    const m = c(p);
    fetch(p.href, m);
  }
})();
const Dr = 428,
  yt = 29,
  O1 = 1600,
  hm = 60,
  mm = 200,
  Ii = 4,
  qo = (a, i, c) => Math.min(c, Math.max(i, a)),
  _c = (a) => qo(Math.round(Number.isFinite(a) ? a : 105), hm, mm),
  pn = (a) => (Ii * 60) / a,
  Fc = (a, i) => i.gridOffset + ((a - Dr) / yt) * pn(i.bpm),
  gm = (a, i) => Dr + ((a - i.gridOffset) / pn(i.bpm)) * yt,
  $i = (a, i) => i.gridOffset + a * pn(i.bpm),
  Dc = (a, i) => Dr + a * i,
  Vi = (a, i, c) => Dc(Fc(a, i), c),
  $r = {
    Intro: "#6b6b70",
    Couplet: "#1a4cae",
    Refrain: "#b3222c",
    Pont: "#0b6e7a",
  },
  _1 = [
    { id: 1, name: "Intro", color: $r.Intro, ref: 424, end: 598 },
    { id: 2, name: "Couplet", color: $r.Couplet, ref: 601, end: 889 },
    { id: 3, name: "Refrain", color: $r.Refrain, ref: 892, end: 1119 },
    { id: 4, name: "Pont", color: $r.Pont, ref: 1123, end: 1362 },
    {
      id: 5,
      name: "Refrain final",
      label: "Refrain",
      color: $r.Refrain,
      ref: 1365,
      end: 1600,
    },
  ],
  Bc = (a) => [...a].sort((i, c) => i.ref - c.ref),
  S0 = (a) => Math.floor((Math.max(Dr, a.ref) - Dr) / yt + 0.02) + 1,
  F1 = (a) =>
    (Math.floor(((((Math.max(Dr, a.ref) - Dr) / yt + 0.02) % 1) + 1) * 4) % 4) +
    1;
function bm(a, i, c) {
  const s = Bc(a);
  return s.map((p, m) => {
    const f = s[m + 1],
      h = f
        ? Math.min(p.end ?? 1 / 0, f.ref - 3)
        : Math.max(p.end ?? O1, p.ref + yt),
      x = Vi(p.ref, i, c);
    return {
      id: p.id,
      name: p.label ?? p.name,
      color: p.color,
      x1: x,
      x2: Math.max(x + 4, Vi(h, i, c)),
    };
  });
}
const Jo = 0.01,
  fr = Jo / 2;
function xm(a, i, c) {
  const s = a.at + a.duration;
  if (s <= i || a.at >= c) return [a];
  const p = [];
  if (
    (a.at < i - fr && p.push({ ...a, duration: i + fr - a.at, fadeOut: Jo }),
    s > c + fr)
  ) {
    const m = Math.max(a.at, c - fr);
    p.push({
      ...a,
      at: m,
      offset: a.offset + (m - a.at),
      duration: s - m,
      fadeIn: Jo,
    });
  }
  return p;
}
function D1(a, i, c, s) {
  const p = i.recStart + i.latency,
    m = p + i.captured,
    f = Math.max(i.inT, p, 0),
    h = Math.min(i.outT, m);
  if (h - f < 0.05) return null;
  const x = Math.max(f - fr, p, 0),
    b = Math.min(h + fr, m),
    S = s(i.track, i.buffer, i.audioId, {
      recorded: !0,
      start: x - i.latency,
      offset: i.bufferOffset + (x - p),
      duration: b - x,
      fadeIn: Jo,
      fadeOut: Jo,
    }),
    C = [],
    E = [],
    V = a.map((D) => {
      if (!D.active || D.track !== i.track) return D;
      const z = c(D),
        $ = D.start + z,
        ae = Math.max(0, -$),
        Se = {
          buffer: D.buffer,
          at: $ + ae,
          offset: D.offset + ae,
          duration: Math.max(0, D.duration - ae),
          fadeIn: D.fadeIn,
          fadeOut: D.fadeOut,
        };
      if (Se.at + Se.duration <= f + fr || Se.at >= h - fr) return D;
      C.push(D.id);
      for (const Y of xm(Se, f, h))
        E.push(
          s(i.track, D.buffer, D.audioId, {
            name: `${D.name.replace(/ \(découpe\)$/, "").slice(0, 28)} (découpe)`,
            recorded: D.recorded,
            shiftMs: D.shiftMs,
            start: Y.at - z,
            offset: Y.offset,
            duration: Y.duration,
            fadeIn: Y.fadeIn,
            fadeOut: Y.fadeOut,
          }),
        );
      return { ...D, active: !1 };
    });
  return (
    (S.punch = { replaced: C, fragments: E.map((D) => D.id) }),
    { takes: [...V, ...E, S], at: f }
  );
}
function B1(a, i) {
  const c = i.punch;
  return !c || !i.active
    ? a
    : a
        .filter((s) => !c.fragments.includes(s.id))
        .map((s) => (c.replaced.includes(s.id) ? { ...s, active: !0 } : s));
}
const id = () => ({
    metronome: !1,
    clickVolume: 70,
    gridOffset: 0,
    cycle: !1,
    cycleIn: null,
    cycleOut: null,
    punchInOn: !0,
    punchIn: 892,
    punchOutOn: !0,
    punchOut: 1124,
    punchGrid: "1 1",
    autoPunch: !1,
    markers: _1.map((a) => ({ ...a })),
  }),
  sd = Object.keys(id()),
  H1 = (a) => Object.fromEntries(sd.map((i) => [i, a[i]]));
function V1(a) {
  const i = id();
  if (!a) return i;
  const c = { ...i };
  for (const s of sd) {
    const p = a[s];
    p !== void 0 && Object.assign(c, { [s]: p });
  }
  return (Array.isArray(c.markers) || (c.markers = i.markers), c);
}
const U1 = 1.5,
  q1 = 0.15,
  W1 = 25;
function vm(a, i, c, s) {
  const p = a.createOscillator(),
    m = a.createGain(),
    f = Math.max(1e-4, (s / 100) * (c ? 0.7 : 0.5));
  return (
    (p.frequency.value = c ? 1600 : 1e3),
    m.gain.setValueAtTime(f, i),
    m.gain.exponentialRampToValueAtTime(1e-4, i + 0.05),
    p.connect(m).connect(a.destination),
    p.start(i),
    p.stop(i + 0.06),
    p
  );
}
function ym(a, i, c, s = 0, p = 0, m = 1 / 0) {
  const f = i.at + i.duration,
    h = Math.max(i.at, p),
    x = Math.min(f, m);
  if (x - h <= 0.005) return null;
  const b = a.createBufferSource();
  b.buffer = i.buffer;
  const S = s + (h - p),
    C = i.fadeIn ?? 0,
    E = i.fadeOut ?? 0;
  if (C || E) {
    const V = a.createGain(),
      D = ($) =>
        Math.max(0, Math.min(1, C ? ($ - i.at) / C : 1, E ? (f - $) / E : 1)),
      z = [h, i.at + C, f - E, x]
        .filter(($) => $ >= h && $ <= x)
        .sort(($, ae) => $ - ae);
    V.gain.setValueAtTime(D(h), S);
    for (const $ of z.slice(1))
      V.gain.linearRampToValueAtTime(D($), S + ($ - h));
    b.connect(V).connect(c);
  } else b.connect(c);
  return (b.start(S, i.offset + (h - i.at), x - h), b);
}
function X1(a) {
  let i = null,
    c = [],
    s = new Set(),
    p,
    m = 0,
    f = 0,
    h = !1;
  const x = (z) => {
    (s.add(z),
      (z.onended = () => {
        (s.delete(z), z.disconnect());
      }));
  };
  function b(z) {
    const $ = i;
    c.push(z);
    for (const ae of $.order) {
      let Se = $.tracks[ae] ?? [];
      const Y = $.punch;
      Y && Y.track === ae && (Se = Se.flatMap((me) => xm(me, Y.inT, Y.outT)));
      for (const me of Se) {
        const Oe = ym($.ctx, me, $.dest(ae), z.ctxAt, z.from, z.to);
        Oe && x(Oe);
      }
    }
  }
  function S() {
    const z = i,
      $ = z.ctx.currentTime + q1;
    if ($ <= m) return;
    const ae = a();
    if (ae.enabled && ae.volume > 0) {
      const Se = 60 / ae.bpm;
      for (const Y of c) {
        const me = Y.from + Math.max(0, m - Y.ctxAt),
          Oe = Math.min(Y.to, Y.from + ($ - Y.ctxAt));
        for (let W = Math.ceil((me - ae.gridOffset) / Se - 1e-6); ; W++) {
          const O = ae.gridOffset + W * Se;
          if (O >= Oe - 1e-6) break;
          const q = ((W % Ii) + Ii) % Ii === 0;
          x(vm(z.ctx, Y.ctxAt + (O - Y.from), q, ae.volume));
        }
      }
    }
    m = $;
  }
  function C() {
    const z = i;
    if (!z) return;
    const $ = z.ctx.currentTime;
    if (h && z.loop) {
      let ae = c[c.length - 1];
      for (; ae.ctxAt + (ae.to - ae.from) - $ < U1;)
        (b({
          ctxAt: ae.ctxAt + (ae.to - ae.from),
          from: z.loop.a,
          to: z.loop.b,
        }),
          (ae = c[c.length - 1]));
    }
    for (S(); c.length > 1 && c[1].ctxAt <= $ - 0.5;) c.shift();
  }
  function E() {
    if (!i || !c.length) return f;
    const z = i.ctx.currentTime;
    let $ = c[0];
    for (const ae of c) ae.ctxAt <= z && ($ = ae);
    return $.from + Math.max(0, z - $.ctxAt);
  }
  function V() {
    ((f = E()), clearInterval(p));
    for (const z of s) {
      z.onended = null;
      try {
        z.stop();
      } catch {}
      z.disconnect();
    }
    ((s = new Set()), (c = []), (i = null), (h = !1));
  }
  function D(z) {
    (V(), (i = z), (f = z.from));
    const $ =
      z.loop && z.loop.b - z.loop.a > 0.1 && z.from < z.loop.b - 0.005
        ? z.loop
        : null;
    ((h = !!$),
      (m = z.at - 0.001),
      b({ ctxAt: z.at, from: z.from, to: $ ? $.b : 1 / 0 }),
      C(),
      (p = setInterval(C, W1)));
  }
  return {
    start: D,
    stop: V,
    position: E,
    get running() {
      return i !== null;
    },
    get looping() {
      return h;
    },
  };
}
function G1(a) {
  const { React: i, Button: c } = a,
    s = i.createElement,
    p = (W) => i.useSyncExternalStore(a.subscribe, () => W(a.getState())),
    m = {
      minHeight: 44,
      minWidth: 0,
      width: "100%",
      fontSize: 16,
      padding: "0 8px",
      borderRadius: 8,
      background: "#0b0c0e",
    },
    f = { marginTop: 12, fontWeight: 600 },
    h = (W, O) =>
      s(
        "div",
        { style: O ?? { ...a.styles().row, marginTop: 8 } },
        W.map(([q, ne, Z]) =>
          s(c, { key: q, onClick: ne, primary: Z, children: q }),
        ),
      ),
    x = (W, O, ...q) =>
      s(
        "div",
        {
          style: a.styles().card,
          role: "dialog",
          "aria-label": W,
          onClick: (ne) => ne.stopPropagation(),
        },
        s(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              gap: 8,
              fontWeight: 600,
            },
          },
          s("span", null, W),
          s(
            "span",
            {
              style: {
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              },
            },
            O,
          ),
        ),
        ...q,
      );
  let b = [];
  function S() {
    const W = p((K) => K.bpm),
      O = p((K) => K.clickVolume),
      q = p((K) => K.gridOffset),
      ne = p((K) => K.countInBars),
      [Z, _] = i.useState(null),
      fe = () => {
        const K = Number(Z);
        (Z !== null && Z.trim() && Number.isFinite(K) && a.setBpm(_c(K)),
          _(null));
      },
      Ue = () => {
        const K = performance.now();
        (b.length && K - b[b.length - 1] > 2e3 && (b = []),
          (b = [...b, K].slice(-6)),
          b.length > 1 && a.setBpm(_c((6e4 * (b.length - 1)) / (K - b[0]))),
          _(null));
      },
      qe = (K) =>
        a.setState({
          gridOffset: qo(Math.round(q * 1e3 + K), -1e4, 12e4) / 1e3,
        });
    return x(
      "Tempo",
      `${W} BPM · 4/4`,
      s("input", {
        type: "number",
        inputMode: "numeric",
        "aria-label": "BPM",
        min: hm,
        max: mm,
        value: Z ?? String(W),
        style: { ...m, marginTop: 10, textAlign: "center" },
        onChange: (K) => _(K.target.value),
        onBlur: fe,
        onKeyDown: (K) => K.key === "Enter" && fe(),
      }),
      h(
        [-5, -1, 1, 5].map((K) => [
          K > 0 ? `+${K}` : `−${-K}`,
          () => a.setBpm(W + K),
        ]),
      ),
      h([["Tap tempo", Ue]]),
      s("div", { style: f }, `Volume du clic · ${O} %`),
      s("input", {
        type: "range",
        className: "hslider",
        "aria-label": "Volume du métronome",
        min: 0,
        max: 100,
        value: O,
        style: { width: "100%", height: 44, "--c": "#1e90ff", "--v": `${O}%` },
        onChange: (K) => a.setState({ clickVolume: +K.target.value }),
      }),
      s(
        "div",
        { style: f },
        `Décalage de la première mesure · ${Math.round(q * 1e3)} ms`,
      ),
      h(
        [-100, -10, 10, 100].map((K) => [
          K > 0 ? `+${K}` : `−${-K}`,
          () => qe(K),
        ]),
      ),
      h([
        [
          "Mesure 1 ici",
          () =>
            a.setState({ gridOffset: Math.round(a.position() * 1e3) / 1e3 }),
        ],
        ["Remettre à 0", () => a.setState({ gridOffset: 0 })],
      ]),
      s("div", { style: f }, "Compte à rebours"),
      h(
        ["Aucun", "1 mesure", "2 mesures"].map((K, L) => [
          K,
          () => a.setState({ countInBars: L }),
          ne === L,
        ]),
      ),
      s(
        "div",
        { style: a.styles().hint },
        "Au casque, le clic n'est pas capté par le micro. Il n'est jamais exporté.",
      ),
      h([["OK", a.closePanel, !0]], a.styles().row),
    );
  }
  const C = (W, O) => {
      a.setState({
        markers: a
          .getState()
          .markers.map((q) => ({
            ...q,
            end: void 0,
            ...(q.id === W ? O : {}),
          })),
      });
    },
    E = () => {
      const W = a.getState(),
        O = gm(a.position(), W),
        q = yt / 4;
      return Math.max(428, 428 + Math.round((O - 428) / q) * q);
    };
  function V() {
    const W = a.getState(),
      O = E(),
      q = W.markers.reduce((Z, _) => Math.max(Z, _.id), 0) + 1,
      ne = W.markers.map((Z) => ({ ...Z, end: void 0 }));
    (a.setState({
      markers: Bc([
        ...ne,
        { id: q, name: `Marqueur ${q}`, color: $r.Intro, ref: O },
      ]),
    }),
      a.openPanel(`marker:${q}`));
  }
  function D({ id: W }) {
    const O = p((ne) => ne.markers.find((Z) => Z.id === W));
    if (!O) return null;
    const q = (ne) => C(W, { ref: qo(ne, 428, 428 + 999 * yt) });
    return x(
      "Marqueur",
      `mesure ${S0(O)} · temps ${F1(O)}`,
      s("input", {
        "aria-label": "Nom du marqueur",
        value: O.name,
        maxLength: 24,
        style: { ...m, marginTop: 10 },
        onChange: (ne) => C(W, { name: ne.target.value, label: void 0 }),
      }),
      h(
        Object.entries($r).map(([ne, Z]) => [
          ne,
          () => C(W, { name: ne, color: Z, label: void 0 }),
        ]),
      ),
      s("div", { style: f }, "Déplacer"),
      h([
        ["− mesure", () => q(O.ref - yt)],
        ["− temps", () => q(O.ref - yt / 4)],
        ["+ temps", () => q(O.ref + yt / 4)],
        ["+ mesure", () => q(O.ref + yt)],
      ]),
      h([["Placer à la position actuelle", () => q(E())]]),
      h(
        [
          [
            "Supprimer",
            () => {
              (a.setState({
                markers: a.getState().markers.filter((ne) => ne.id !== W),
              }),
                a.closePanel());
            },
          ],
          ["OK", a.closePanel, !0],
        ],
        a.styles().row,
      ),
    );
  }
  function z() {
    const W = p((q) => q.markers),
      O =
        "flex justify-between rounded bg-white/5 px-3 py-2 text-[16px] hover:bg-white/10";
    return s(
      "div",
      { style: { height: "100%", overflowY: "auto" } },
      Bc(W).map((q) =>
        s(
          "div",
          { key: q.id, className: "mb-1 flex", style: { gap: 4 } },
          s(
            "button",
            {
              className: O,
              style: { flex: 1, minWidth: 0 },
              onClick: () => {
                const ne = a.getState();
                ne.seek(Math.max(428, Vi(q.ref, ne, ne.pps)));
              },
            },
            s("span", { className: "truncate" }, q.name),
            s(
              "span",
              { className: "text-zinc-400 whitespace-nowrap" },
              "mesure ",
              S0(q),
            ),
          ),
          s(
            "button",
            {
              className: "rounded bg-white/5 text-[16px] hover:bg-white/10",
              style: { width: 40 },
              "aria-label": `Modifier ${q.name}`,
              title: "Renommer, déplacer, supprimer",
              onClick: () => a.openPanel(`marker:${q.id}`),
            },
            "✎",
          ),
        ),
      ),
      s(
        "button",
        {
          className: `${O} w-full`,
          style: { justifyContent: "center" },
          onClick: V,
        },
        "+ Ajouter à la position actuelle",
      ),
    );
  }
  function $({ k: W, height: O }) {
    const q = p((B) => B),
      [ne, Z] = i.useState(null);
    if (!q.cycle || q.cycleIn === null || q.cycleOut === null) return null;
    const _ = ne ?? { a: q.cycleIn, b: q.cycleOut },
      fe = (B) => (Dc($i(B, q), q.pps) - 424) * W,
      Ue = fe(_.a),
      qe = fe(_.b),
      K = 44 / Math.max(0.1, a.scale()),
      L = (B) => {
        const ee = B === "a" ? Ue : qe;
        return s(
          "div",
          {
            role: "slider",
            "aria-label": B === "a" ? "Début de boucle" : "Fin de boucle",
            "aria-valuenow": (B === "a" ? _.a : _.b) + 1,
            style: {
              position: "absolute",
              top: 0,
              left: B === "a" ? ee - K * 0.75 : ee - K * 0.25,
              width: K,
              height: K,
              zIndex: 11,
              touchAction: "none",
              cursor: "ew-resize",
            },
            onPointerDown: (ie) => {
              (ie.stopPropagation(),
                ie.currentTarget.setPointerCapture(ie.pointerId));
              const Ce = ie.clientX,
                w = B === "a" ? _.a : _.b,
                A = pn(q.bpm) * q.pps * W * a.scale();
              let U = { ..._ };
              const X = ie.currentTarget,
                le = (Ne) => {
                  const et = w + Math.round((Ne.clientX - Ce) / A),
                    De = Math.ceil(-q.gridOffset / pn(q.bpm) - 1e-6);
                  ((U =
                    B === "a"
                      ? { a: qo(et, De, _.b - 1), b: _.b }
                      : { a: _.a, b: qo(et, _.a + 1, 999) }),
                    Z(U));
                },
                ce = () => {
                  (X.removeEventListener("pointermove", le),
                    X.removeEventListener("pointerup", ce),
                    X.removeEventListener("pointercancel", ce),
                    Z(null),
                    a.setState({ cycleIn: U.a, cycleOut: U.b }));
                };
              (X.addEventListener("pointermove", le),
                X.addEventListener("pointerup", ce),
                X.addEventListener("pointercancel", ce));
            },
          },
          s("div", {
            style: {
              position: "absolute",
              left: B === "a" ? K * 0.75 : K * 0.25 - 10,
              top: 0,
              width: 10,
              height: O,
              background: "#7cc4ff",
              borderRadius: B === "a" ? "3px 0 0 3px" : "0 3px 3px 0",
            },
          }),
        );
      };
    return s(
      i.Fragment,
      null,
      s("div", {
        style: {
          position: "absolute",
          left: Ue,
          width: Math.max(0, qe - Ue),
          top: 0,
          height: O,
          background: "rgba(30,144,255,.35)",
          borderTop: "4px solid #1e90ff",
          pointerEvents: "none",
        },
      }),
      L("a"),
      L("b"),
    );
  }
  function ae() {
    const W = p((O) =>
      O.recording && O.countIn > 0 ? Math.ceil(O.countIn - 0.001) : 0,
    );
    return W
      ? s(
          "div",
          {
            role: "timer",
            "aria-label": "Compte à rebours",
            style: {
              position: "fixed",
              inset: 0,
              zIndex: 90,
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "min(45vh, 45vw)",
              fontWeight: 700,
              color: "rgba(255,255,255,.9)",
              textShadow: "0 0 30px #000, 0 0 8px #000",
              fontVariantNumeric: "tabular-nums",
            },
          },
          W,
        )
      : null;
  }
  const Se = (W) => pn(W.bpm) * W.pps,
    Y = (W) => Math.abs(Se(W) - yt) < 0.01 && Math.abs(W.gridOffset) < 1e-4;
  function me(W) {
    const O = a.getState();
    if (Y(O)) return W;
    const q = Se(O),
      ne = [1, 2, 4, 8, 16, 32].find((fe) => fe * q >= 170) ?? 64,
      Z = Dc(O.gridOffset, O.pps),
      _ = [];
    for (
      let fe = Math.max(0, Math.ceil((428 - Z) / q / ne) * ne);
      Z + fe * q < 1600;
      fe += ne
    )
      _.push([Z + fe * q, String(fe + 1)]);
    return _;
  }
  function Oe(W, O, q) {
    const ne = a.getState();
    if (Y(ne))
      return `repeating-linear-gradient(90deg,${O} 0 1px,transparent 1px ${q}px)`;
    const Z = Se(ne) * W,
      _ = (((ne.gridOffset * ne.pps * W) % Z) + Z) % Z;
    return `repeating-linear-gradient(90deg,${O} ${_}px ${_ + 1}px,transparent ${_ + 1}px ${_ + Z}px)`;
  }
  return {
    TempoPanel: S,
    MarkerPanel: D,
    MarkerList: z,
    CycleZone: $,
    Countdown: ae,
    addMarker: V,
    rulerLabels: me,
    gridBackground: Oe,
    blocks: () => {
      const W = a.getState();
      return bm(W.markers, W, W.pps);
    },
  };
}
function K1(a) {
  const i = X1(() => {
      const f = a.getState();
      return {
        enabled: f.metronome,
        volume: f.clickVolume,
        bpm: f.bpm,
        gridOffset: f.gridOffset,
      };
    }),
    c = G1({ ...a, subscribe: (f) => a.subscribeStore(f) });
  function s() {
    const f = a.getState(),
      h = gm(a.position(), f),
      x = bm(f.markers, { bpm: 105, gridOffset: 0 }, 29 / pn(105)),
      b = x.reduce((z, $, ae) => (h >= $.x1 - 3 ? ae : z), 0),
      S = x[b]?.x1 ?? 428,
      C = x[b + 1]?.x1 ?? S + 8 * yt;
    let E = Math.max(0, Math.round((S - 428) / yt)),
      V = Math.max(E + 1, Math.round((C - 428) / yt));
    const D = a.duration();
    if (D > 0) {
      const z = Math.max(1, Math.ceil((D - f.gridOffset) / pn(f.bpm) - 0.05));
      (E >= z && (E = Math.max(0, z - 4)),
        (V = Math.max(E + 1, Math.min(V, z))));
    }
    return { cycleIn: E, cycleOut: V };
  }
  function p() {
    const f = a.getState();
    return !f.cycle || f.recording || f.cycleIn === null || f.cycleOut === null
      ? null
      : { a: Math.max(0, $i(f.cycleIn, f)), b: $i(f.cycleOut, f) };
  }
  a.subscribeStore((f, h) => {
    const x = (S) => f[S] !== h[S];
    if ((sd.some(x) && a.save(), f.cycle && f.cycleIn === null)) {
      a.setState(s());
      return;
    }
    if (
      f.playing &&
      h.playing &&
      !f.recording &&
      (x("cycle") ||
        (f.cycle &&
          (x("cycleIn") || x("cycleOut") || x("bpm") || x("gridOffset"))))
    ) {
      let S = i.position();
      const C = p();
      (C && S >= C.b && (S = C.a), a.restartPlayback(S));
    }
    (x("punchInOn") || x("punchIn") || x("punchOutOn") || x("punchOut")) &&
      !f.autoPunch &&
      !f.restoring &&
      !h.restoring &&
      a.notify("Cochez « Auto Punch » pour enregistrer entre ces points");
  });
  function m(f) {
    const h = a.getState();
    if (!h.autoPunch) return null;
    const x = Math.max(0, h.punchInOn ? Fc(h.punchIn, h) : f),
      b = h.punchOutOn ? Fc(h.punchOut, h) : 1 / 0;
    return b <= x + 0.05
      ? "Le punch out doit être après le punch in"
      : { inT: x, outT: b, recStart: Math.max(0, x - 2 * pn(h.bpm)) };
  }
  return {
    ui: c,
    transport: i,
    scheduleSource: ym,
    click: (f, h, x) => vm(f, h, x, a.getState().clickVolume),
    loopRange: p,
    playFrom(f) {
      const h = p();
      return h && (f < h.a - 0.01 || f >= h.b - 0.01) ? h.a : f;
    },
    planPunch: m,
    recordStart(f) {
      const h = a.getState();
      if (!h.countInBars) return f;
      const x = Math.floor((f - h.gridOffset) / pn(h.bpm) + 0.02);
      return Math.max(0, $i(x, h));
    },
    applyPunch: D1,
    restoreAfterDelete: (f, h) => B1(f, h),
    punchX: (f) => {
      const h = a.getState();
      return Vi(f, h, h.pps);
    },
    clampBpm: _c,
    defaults: id,
    restore: V1,
    serialize: H1,
  };
}
let je;
function Q1(a, i) {
  for (var c = 0; c < i.length; c++) {
    const s = i[c];
    if (typeof s != "string" && !Array.isArray(s)) {
      for (const p in s)
        if (p !== "default" && !(p in a)) {
          const m = Object.getOwnPropertyDescriptor(s, p);
          m &&
            Object.defineProperty(
              a,
              p,
              m.get ? m : { enumerable: !0, get: () => s[p] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(a, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) c(s);
  new MutationObserver((s) => {
    for (const p of s)
      if (p.type === "childList")
        for (const m of p.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && c(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(s) {
    const p = {};
    return (
      s.integrity && (p.integrity = s.integrity),
      s.referrerPolicy && (p.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (p.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (p.credentials = "omit")
          : (p.credentials = "same-origin"),
      p
    );
  }
  function c(s) {
    if (s.ep) return;
    s.ep = !0;
    const p = i(s);
    fetch(s.href, p);
  }
})();
function Y1(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default")
    ? a.default
    : a;
}
var N0 = { exports: {} },
  Ho = {},
  j0;
function J1() {
  if (j0) return Ho;
  j0 = 1;
  var a = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function c(s, p, m) {
    var f = null;
    if (
      (m !== void 0 && (f = "" + m),
      p.key !== void 0 && (f = "" + p.key),
      "key" in p)
    ) {
      m = {};
      for (var h in p) h !== "key" && (m[h] = p[h]);
    } else m = p;
    return (
      (p = m.ref),
      { $$typeof: a, type: s, key: f, ref: p !== void 0 ? p : null, props: m }
    );
  }
  return ((Ho.Fragment = i), (Ho.jsx = c), (Ho.jsxs = c), Ho);
}
var C0;
function Z1() {
  return (C0 || ((C0 = 1), (N0.exports = J1())), N0.exports);
}
var u = Z1(),
  M0 = { exports: {} },
  de = {},
  E0;
function ex() {
  if (E0) return de;
  E0 = 1;
  var a = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    c = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    p = Symbol.for("react.profiler"),
    m = Symbol.for("react.consumer"),
    f = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    x = Symbol.for("react.suspense"),
    b = Symbol.for("react.memo"),
    S = Symbol.for("react.lazy"),
    C = Symbol.for("react.activity"),
    E = Symbol.iterator;
  function V(w) {
    return w === null || typeof w != "object"
      ? null
      : ((w = (E && w[E]) || w["@@iterator"]),
        typeof w == "function" ? w : null);
  }
  var D = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    z = Object.assign,
    $ = {};
  function ae(w, A, U) {
    ((this.props = w),
      (this.context = A),
      (this.refs = $),
      (this.updater = U || D));
  }
  ((ae.prototype.isReactComponent = {}),
    (ae.prototype.setState = function (w, A) {
      if (typeof w != "object" && typeof w != "function" && w != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, w, A, "setState");
    }),
    (ae.prototype.forceUpdate = function (w) {
      this.updater.enqueueForceUpdate(this, w, "forceUpdate");
    }));
  function Se() {}
  Se.prototype = ae.prototype;
  function Y(w, A, U) {
    ((this.props = w),
      (this.context = A),
      (this.refs = $),
      (this.updater = U || D));
  }
  var me = (Y.prototype = new Se());
  ((me.constructor = Y), z(me, ae.prototype), (me.isPureReactComponent = !0));
  var Oe = Array.isArray;
  function W() {}
  var O = { H: null, A: null, T: null, S: null },
    q = Object.prototype.hasOwnProperty;
  function ne(w, A, U) {
    var X = U.ref;
    return {
      $$typeof: a,
      type: w,
      key: A,
      ref: X !== void 0 ? X : null,
      props: U,
    };
  }
  function Z(w, A) {
    return ne(w.type, A, w.props);
  }
  function _(w) {
    return typeof w == "object" && w !== null && w.$$typeof === a;
  }
  function fe(w) {
    var A = { "=": "=0", ":": "=2" };
    return (
      "$" +
      w.replace(/[=:]/g, function (U) {
        return A[U];
      })
    );
  }
  var Ue = /\/+/g;
  function qe(w, A) {
    return typeof w == "object" && w !== null && w.key != null
      ? fe("" + w.key)
      : A.toString(36);
  }
  function K(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (
          (typeof w.status == "string"
            ? w.then(W, W)
            : ((w.status = "pending"),
              w.then(
                function (A) {
                  w.status === "pending" &&
                    ((w.status = "fulfilled"), (w.value = A));
                },
                function (A) {
                  w.status === "pending" &&
                    ((w.status = "rejected"), (w.reason = A));
                },
              )),
          w.status)
        ) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function L(w, A, U, X, le) {
    var ce = typeof w;
    (ce === "undefined" || ce === "boolean") && (w = null);
    var Ne = !1;
    if (w === null) Ne = !0;
    else
      switch (ce) {
        case "bigint":
        case "string":
        case "number":
          Ne = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case a:
            case i:
              Ne = !0;
              break;
            case S:
              return ((Ne = w._init), L(Ne(w._payload), A, U, X, le));
          }
      }
    if (Ne)
      return (
        (le = le(w)),
        (Ne = X === "" ? "." + qe(w, 0) : X),
        Oe(le)
          ? ((U = ""),
            Ne != null && (U = Ne.replace(Ue, "$&/") + "/"),
            L(le, A, U, "", function (Fn) {
              return Fn;
            }))
          : le != null &&
            (_(le) &&
              (le = Z(
                le,
                U +
                  (le.key == null || (w && w.key === le.key)
                    ? ""
                    : ("" + le.key).replace(Ue, "$&/") + "/") +
                  Ne,
              )),
            A.push(le)),
        1
      );
    Ne = 0;
    var et = X === "" ? "." : X + ":";
    if (Oe(w))
      for (var De = 0; De < w.length; De++)
        ((X = w[De]), (ce = et + qe(X, De)), (Ne += L(X, A, U, ce, le)));
    else if (((De = V(w)), typeof De == "function"))
      for (w = De.call(w), De = 0; !(X = w.next()).done;)
        ((X = X.value), (ce = et + qe(X, De++)), (Ne += L(X, A, U, ce, le)));
    else if (ce === "object") {
      if (typeof w.then == "function") return L(K(w), A, U, X, le);
      throw (
        (A = String(w)),
        Error(
          "Objects are not valid as a React child (found: " +
            (A === "[object Object]"
              ? "object with keys {" + Object.keys(w).join(", ") + "}"
              : A) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return Ne;
  }
  function B(w, A, U) {
    if (w == null) return w;
    var X = [],
      le = 0;
    return (
      L(w, X, "", "", function (ce) {
        return A.call(U, ce, le++);
      }),
      X
    );
  }
  function ee(w) {
    if (w._status === -1) {
      var A = w._result;
      ((A = A()),
        A.then(
          function (U) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 1), (w._result = U));
          },
          function (U) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 2), (w._result = U));
          },
        ),
        w._status === -1 && ((w._status = 0), (w._result = A)));
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var ie =
      typeof reportError == "function"
        ? reportError
        : function (w) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var A = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof w == "object" &&
                  w !== null &&
                  typeof w.message == "string"
                    ? String(w.message)
                    : String(w),
                error: w,
              });
              if (!window.dispatchEvent(A)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", w);
              return;
            }
            console.error(w);
          },
    Ce = {
      map: B,
      forEach: function (w, A, U) {
        B(
          w,
          function () {
            A.apply(this, arguments);
          },
          U,
        );
      },
      count: function (w) {
        var A = 0;
        return (
          B(w, function () {
            A++;
          }),
          A
        );
      },
      toArray: function (w) {
        return (
          B(w, function (A) {
            return A;
          }) || []
        );
      },
      only: function (w) {
        if (!_(w))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return w;
      },
    };
  return (
    (de.Activity = C),
    (de.Children = Ce),
    (de.Component = ae),
    (de.Fragment = c),
    (de.Profiler = p),
    (de.PureComponent = Y),
    (de.StrictMode = s),
    (de.Suspense = x),
    (de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = O),
    (de.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (w) {
        return O.H.useMemoCache(w);
      },
    }),
    (de.cache = function (w) {
      return function () {
        return w.apply(null, arguments);
      };
    }),
    (de.cacheSignal = function () {
      return null;
    }),
    (de.cloneElement = function (w, A, U) {
      if (w == null)
        throw Error(
          "The argument must be a React element, but you passed " + w + ".",
        );
      var X = z({}, w.props),
        le = w.key;
      if (A != null)
        for (ce in (A.key !== void 0 && (le = "" + A.key), A))
          !q.call(A, ce) ||
            ce === "key" ||
            ce === "__self" ||
            ce === "__source" ||
            (ce === "ref" && A.ref === void 0) ||
            (X[ce] = A[ce]);
      var ce = arguments.length - 2;
      if (ce === 1) X.children = U;
      else if (1 < ce) {
        for (var Ne = Array(ce), et = 0; et < ce; et++)
          Ne[et] = arguments[et + 2];
        X.children = Ne;
      }
      return ne(w.type, le, X);
    }),
    (de.createContext = function (w) {
      return (
        (w = {
          $$typeof: f,
          _currentValue: w,
          _currentValue2: w,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (w.Provider = w),
        (w.Consumer = { $$typeof: m, _context: w }),
        w
      );
    }),
    (de.createElement = function (w, A, U) {
      var X,
        le = {},
        ce = null;
      if (A != null)
        for (X in (A.key !== void 0 && (ce = "" + A.key), A))
          q.call(A, X) &&
            X !== "key" &&
            X !== "__self" &&
            X !== "__source" &&
            (le[X] = A[X]);
      var Ne = arguments.length - 2;
      if (Ne === 1) le.children = U;
      else if (1 < Ne) {
        for (var et = Array(Ne), De = 0; De < Ne; De++)
          et[De] = arguments[De + 2];
        le.children = et;
      }
      if (w && w.defaultProps)
        for (X in ((Ne = w.defaultProps), Ne))
          le[X] === void 0 && (le[X] = Ne[X]);
      return ne(w, ce, le);
    }),
    (de.createRef = function () {
      return { current: null };
    }),
    (de.forwardRef = function (w) {
      return { $$typeof: h, render: w };
    }),
    (de.isValidElement = _),
    (de.lazy = function (w) {
      return { $$typeof: S, _payload: { _status: -1, _result: w }, _init: ee };
    }),
    (de.memo = function (w, A) {
      return { $$typeof: b, type: w, compare: A === void 0 ? null : A };
    }),
    (de.startTransition = function (w) {
      var A = O.T,
        U = {};
      O.T = U;
      try {
        var X = w(),
          le = O.S;
        (le !== null && le(U, X),
          typeof X == "object" &&
            X !== null &&
            typeof X.then == "function" &&
            X.then(W, ie));
      } catch (ce) {
        ie(ce);
      } finally {
        (A !== null && U.types !== null && (A.types = U.types), (O.T = A));
      }
    }),
    (de.unstable_useCacheRefresh = function () {
      return O.H.useCacheRefresh();
    }),
    (de.use = function (w) {
      return O.H.use(w);
    }),
    (de.useActionState = function (w, A, U) {
      return O.H.useActionState(w, A, U);
    }),
    (de.useCallback = function (w, A) {
      return O.H.useCallback(w, A);
    }),
    (de.useContext = function (w) {
      return O.H.useContext(w);
    }),
    (de.useDebugValue = function () {}),
    (de.useDeferredValue = function (w, A) {
      return O.H.useDeferredValue(w, A);
    }),
    (de.useEffect = function (w, A) {
      return O.H.useEffect(w, A);
    }),
    (de.useEffectEvent = function (w) {
      return O.H.useEffectEvent(w);
    }),
    (de.useId = function () {
      return O.H.useId();
    }),
    (de.useImperativeHandle = function (w, A, U) {
      return O.H.useImperativeHandle(w, A, U);
    }),
    (de.useInsertionEffect = function (w, A) {
      return O.H.useInsertionEffect(w, A);
    }),
    (de.useLayoutEffect = function (w, A) {
      return O.H.useLayoutEffect(w, A);
    }),
    (de.useMemo = function (w, A) {
      return O.H.useMemo(w, A);
    }),
    (de.useOptimistic = function (w, A) {
      return O.H.useOptimistic(w, A);
    }),
    (de.useReducer = function (w, A, U) {
      return O.H.useReducer(w, A, U);
    }),
    (de.useRef = function (w) {
      return O.H.useRef(w);
    }),
    (de.useState = function (w) {
      return O.H.useState(w);
    }),
    (de.useSyncExternalStore = function (w, A, U) {
      return O.H.useSyncExternalStore(w, A, U);
    }),
    (de.useTransition = function () {
      return O.H.useTransition();
    }),
    (de.version = "19.2.6"),
    de
  );
}
var P0;
function ud() {
  return (P0 || ((P0 = 1), (M0.exports = ex())), M0.exports);
}
var re = ud();
const tx = Y1(re),
  nx = Q1({ __proto__: null, default: tx }, [re]);
var jc = { exports: {} },
  Vo = {},
  z0 = { exports: {} },
  L0 = {},
  T0;
function rx() {
  return (
    T0 ||
      ((T0 = 1),
      (function (a) {
        function i(L, B) {
          var ee = L.length;
          L.push(B);
          e: for (; 0 < ee;) {
            var ie = (ee - 1) >>> 1,
              Ce = L[ie];
            if (0 < p(Ce, B)) ((L[ie] = B), (L[ee] = Ce), (ee = ie));
            else break e;
          }
        }
        function c(L) {
          return L.length === 0 ? null : L[0];
        }
        function s(L) {
          if (L.length === 0) return null;
          var B = L[0],
            ee = L.pop();
          if (ee !== B) {
            L[0] = ee;
            e: for (var ie = 0, Ce = L.length, w = Ce >>> 1; ie < w;) {
              var A = 2 * (ie + 1) - 1,
                U = L[A],
                X = A + 1,
                le = L[X];
              if (0 > p(U, ee))
                X < Ce && 0 > p(le, U)
                  ? ((L[ie] = le), (L[X] = ee), (ie = X))
                  : ((L[ie] = U), (L[A] = ee), (ie = A));
              else if (X < Ce && 0 > p(le, ee))
                ((L[ie] = le), (L[X] = ee), (ie = X));
              else break e;
            }
          }
          return B;
        }
        function p(L, B) {
          var ee = L.sortIndex - B.sortIndex;
          return ee !== 0 ? ee : L.id - B.id;
        }
        if (
          ((a.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var m = performance;
          a.unstable_now = function () {
            return m.now();
          };
        } else {
          var f = Date,
            h = f.now();
          a.unstable_now = function () {
            return f.now() - h;
          };
        }
        var x = [],
          b = [],
          S = 1,
          C = null,
          E = 3,
          V = !1,
          D = !1,
          z = !1,
          $ = !1,
          ae = typeof setTimeout == "function" ? setTimeout : null,
          Se = typeof clearTimeout == "function" ? clearTimeout : null,
          Y = typeof setImmediate < "u" ? setImmediate : null;
        function me(L) {
          for (var B = c(b); B !== null;) {
            if (B.callback === null) s(b);
            else if (B.startTime <= L)
              (s(b), (B.sortIndex = B.expirationTime), i(x, B));
            else break;
            B = c(b);
          }
        }
        function Oe(L) {
          if (((z = !1), me(L), !D))
            if (c(x) !== null) ((D = !0), W || ((W = !0), fe()));
            else {
              var B = c(b);
              B !== null && K(Oe, B.startTime - L);
            }
        }
        var W = !1,
          O = -1,
          q = 5,
          ne = -1;
        function Z() {
          return $ ? !0 : !(a.unstable_now() - ne < q);
        }
        function _() {
          if ((($ = !1), W)) {
            var L = a.unstable_now();
            ne = L;
            var B = !0;
            try {
              e: {
                ((D = !1), z && ((z = !1), Se(O), (O = -1)), (V = !0));
                var ee = E;
                try {
                  t: {
                    for (
                      me(L), C = c(x);
                      C !== null && !(C.expirationTime > L && Z());
                    ) {
                      var ie = C.callback;
                      if (typeof ie == "function") {
                        ((C.callback = null), (E = C.priorityLevel));
                        var Ce = ie(C.expirationTime <= L);
                        if (((L = a.unstable_now()), typeof Ce == "function")) {
                          ((C.callback = Ce), me(L), (B = !0));
                          break t;
                        }
                        (C === c(x) && s(x), me(L));
                      } else s(x);
                      C = c(x);
                    }
                    if (C !== null) B = !0;
                    else {
                      var w = c(b);
                      (w !== null && K(Oe, w.startTime - L), (B = !1));
                    }
                  }
                  break e;
                } finally {
                  ((C = null), (E = ee), (V = !1));
                }
                B = void 0;
              }
            } finally {
              B ? fe() : (W = !1);
            }
          }
        }
        var fe;
        if (typeof Y == "function")
          fe = function () {
            Y(_);
          };
        else if (typeof MessageChannel < "u") {
          var Ue = new MessageChannel(),
            qe = Ue.port2;
          ((Ue.port1.onmessage = _),
            (fe = function () {
              qe.postMessage(null);
            }));
        } else
          fe = function () {
            ae(_, 0);
          };
        function K(L, B) {
          O = ae(function () {
            L(a.unstable_now());
          }, B);
        }
        ((a.unstable_IdlePriority = 5),
          (a.unstable_ImmediatePriority = 1),
          (a.unstable_LowPriority = 4),
          (a.unstable_NormalPriority = 3),
          (a.unstable_Profiling = null),
          (a.unstable_UserBlockingPriority = 2),
          (a.unstable_cancelCallback = function (L) {
            L.callback = null;
          }),
          (a.unstable_forceFrameRate = function (L) {
            0 > L || 125 < L
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (q = 0 < L ? Math.floor(1e3 / L) : 5);
          }),
          (a.unstable_getCurrentPriorityLevel = function () {
            return E;
          }),
          (a.unstable_next = function (L) {
            switch (E) {
              case 1:
              case 2:
              case 3:
                var B = 3;
                break;
              default:
                B = E;
            }
            var ee = E;
            E = B;
            try {
              return L();
            } finally {
              E = ee;
            }
          }),
          (a.unstable_requestPaint = function () {
            $ = !0;
          }),
          (a.unstable_runWithPriority = function (L, B) {
            switch (L) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                L = 3;
            }
            var ee = E;
            E = L;
            try {
              return B();
            } finally {
              E = ee;
            }
          }),
          (a.unstable_scheduleCallback = function (L, B, ee) {
            var ie = a.unstable_now();
            switch (
              (typeof ee == "object" && ee !== null
                ? ((ee = ee.delay),
                  (ee = typeof ee == "number" && 0 < ee ? ie + ee : ie))
                : (ee = ie),
              L)
            ) {
              case 1:
                var Ce = -1;
                break;
              case 2:
                Ce = 250;
                break;
              case 5:
                Ce = 1073741823;
                break;
              case 4:
                Ce = 1e4;
                break;
              default:
                Ce = 5e3;
            }
            return (
              (Ce = ee + Ce),
              (L = {
                id: S++,
                callback: B,
                priorityLevel: L,
                startTime: ee,
                expirationTime: Ce,
                sortIndex: -1,
              }),
              ee > ie
                ? ((L.sortIndex = ee),
                  i(b, L),
                  c(x) === null &&
                    L === c(b) &&
                    (z ? (Se(O), (O = -1)) : (z = !0), K(Oe, ee - ie)))
                : ((L.sortIndex = Ce),
                  i(x, L),
                  D || V || ((D = !0), W || ((W = !0), fe()))),
              L
            );
          }),
          (a.unstable_shouldYield = Z),
          (a.unstable_wrapCallback = function (L) {
            var B = E;
            return function () {
              var ee = E;
              E = B;
              try {
                return L.apply(this, arguments);
              } finally {
                E = ee;
              }
            };
          }));
      })(L0)),
    L0
  );
}
var R0;
function ax() {
  return (R0 || ((R0 = 1), (z0.exports = rx())), z0.exports);
}
var Cc = { exports: {} },
  xt = {},
  A0;
function ox() {
  if (A0) return xt;
  A0 = 1;
  var a = ud();
  function i(x) {
    var b = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        b += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return (
      "Minified React error #" +
      x +
      "; visit " +
      b +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c() {}
  var s = {
      d: {
        f: c,
        r: function () {
          throw Error(i(522));
        },
        D: c,
        C: c,
        L: c,
        m: c,
        X: c,
        S: c,
        M: c,
      },
      p: 0,
      findDOMNode: null,
    },
    p = Symbol.for("react.portal");
  function m(x, b, S) {
    var C =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: C == null ? null : "" + C,
      children: x,
      containerInfo: b,
      implementation: S,
    };
  }
  var f = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(x, b) {
    if (x === "font") return "";
    if (typeof b == "string") return b === "use-credentials" ? b : "";
  }
  return (
    (xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (xt.createPortal = function (x, b) {
      var S =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!b || (b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11))
        throw Error(i(299));
      return m(x, b, null, S);
    }),
    (xt.flushSync = function (x) {
      var b = f.T,
        S = s.p;
      try {
        if (((f.T = null), (s.p = 2), x)) return x();
      } finally {
        ((f.T = b), (s.p = S), s.d.f());
      }
    }),
    (xt.preconnect = function (x, b) {
      typeof x == "string" &&
        (b
          ? ((b = b.crossOrigin),
            (b =
              typeof b == "string"
                ? b === "use-credentials"
                  ? b
                  : ""
                : void 0))
          : (b = null),
        s.d.C(x, b));
    }),
    (xt.prefetchDNS = function (x) {
      typeof x == "string" && s.d.D(x);
    }),
    (xt.preinit = function (x, b) {
      if (typeof x == "string" && b && typeof b.as == "string") {
        var S = b.as,
          C = h(S, b.crossOrigin),
          E = typeof b.integrity == "string" ? b.integrity : void 0,
          V = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
        S === "style"
          ? s.d.S(x, typeof b.precedence == "string" ? b.precedence : void 0, {
              crossOrigin: C,
              integrity: E,
              fetchPriority: V,
            })
          : S === "script" &&
            s.d.X(x, {
              crossOrigin: C,
              integrity: E,
              fetchPriority: V,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
      }
    }),
    (xt.preinitModule = function (x, b) {
      if (typeof x == "string")
        if (typeof b == "object" && b !== null) {
          if (b.as == null || b.as === "script") {
            var S = h(b.as, b.crossOrigin);
            s.d.M(x, {
              crossOrigin: S,
              integrity: typeof b.integrity == "string" ? b.integrity : void 0,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
          }
        } else b == null && s.d.M(x);
    }),
    (xt.preload = function (x, b) {
      if (
        typeof x == "string" &&
        typeof b == "object" &&
        b !== null &&
        typeof b.as == "string"
      ) {
        var S = b.as,
          C = h(S, b.crossOrigin);
        s.d.L(x, S, {
          crossOrigin: C,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          type: typeof b.type == "string" ? b.type : void 0,
          fetchPriority:
            typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
          referrerPolicy:
            typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
          imageSrcSet:
            typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
          imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
          media: typeof b.media == "string" ? b.media : void 0,
        });
      }
    }),
    (xt.preloadModule = function (x, b) {
      if (typeof x == "string")
        if (b) {
          var S = h(b.as, b.crossOrigin);
          s.d.m(x, {
            as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
            crossOrigin: S,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          });
        } else s.d.m(x);
    }),
    (xt.requestFormReset = function (x) {
      s.d.r(x);
    }),
    (xt.unstable_batchedUpdates = function (x, b) {
      return x(b);
    }),
    (xt.useFormState = function (x, b, S) {
      return f.H.useFormState(x, b, S);
    }),
    (xt.useFormStatus = function () {
      return f.H.useHostTransitionStatus();
    }),
    (xt.version = "19.2.6"),
    xt
  );
}
var I0;
function wm() {
  if (I0) return Cc.exports;
  I0 = 1;
  function a() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return (a(), (Cc.exports = ox()), Cc.exports);
}
var $0;
function lx() {
  if ($0) return Vo;
  $0 = 1;
  var a = ax(),
    i = ud(),
    c = wm();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function p(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function m(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function f(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (m(e) !== e) throw Error(s(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = m(e)), t === null)) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ;) {
      var o = n.return;
      if (o === null) break;
      var l = o.alternate;
      if (l === null) {
        if (((r = o.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (o.child === l.child) {
        for (l = o.child; l;) {
          if (l === n) return (x(o), e);
          if (l === r) return (x(o), t);
          l = l.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) ((n = o), (r = l));
      else {
        for (var d = !1, g = o.child; g;) {
          if (g === n) {
            ((d = !0), (n = o), (r = l));
            break;
          }
          if (g === r) {
            ((d = !0), (r = o), (n = l));
            break;
          }
          g = g.sibling;
        }
        if (!d) {
          for (g = l.child; g;) {
            if (g === n) {
              ((d = !0), (n = l), (r = o));
              break;
            }
            if (g === r) {
              ((d = !0), (r = l), (n = o));
              break;
            }
            g = g.sibling;
          }
          if (!d) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = S(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var C = Object.assign,
    E = Symbol.for("react.element"),
    V = Symbol.for("react.transitional.element"),
    D = Symbol.for("react.portal"),
    z = Symbol.for("react.fragment"),
    $ = Symbol.for("react.strict_mode"),
    ae = Symbol.for("react.profiler"),
    Se = Symbol.for("react.consumer"),
    Y = Symbol.for("react.context"),
    me = Symbol.for("react.forward_ref"),
    Oe = Symbol.for("react.suspense"),
    W = Symbol.for("react.suspense_list"),
    O = Symbol.for("react.memo"),
    q = Symbol.for("react.lazy"),
    ne = Symbol.for("react.activity"),
    Z = Symbol.for("react.memo_cache_sentinel"),
    _ = Symbol.iterator;
  function fe(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (_ && e[_]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Ue = Symbol.for("react.client.reference");
  function qe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ue ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case z:
        return "Fragment";
      case ae:
        return "Profiler";
      case $:
        return "StrictMode";
      case Oe:
        return "Suspense";
      case W:
        return "SuspenseList";
      case ne:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case D:
          return "Portal";
        case Y:
          return e.displayName || "Context";
        case Se:
          return (e._context.displayName || "Context") + ".Consumer";
        case me:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case O:
          return (
            (t = e.displayName || null),
            t !== null ? t : qe(e.type) || "Memo"
          );
        case q:
          ((t = e._payload), (e = e._init));
          try {
            return qe(e(t));
          } catch {}
      }
    return null;
  }
  var K = Array.isArray,
    L = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    B = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ee = { pending: !1, data: null, method: null, action: null },
    ie = [],
    Ce = -1;
  function w(e) {
    return { current: e };
  }
  function A(e) {
    0 > Ce || ((e.current = ie[Ce]), (ie[Ce] = null), Ce--);
  }
  function U(e, t) {
    (Ce++, (ie[Ce] = e.current), (e.current = t));
  }
  var X = w(null),
    le = w(null),
    ce = w(null),
    Ne = w(null);
  function et(e, t) {
    switch ((U(ce, t), U(le, e), U(X, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Wh(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Wh(t)), (e = Xh(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (A(X), U(X, e));
  }
  function De() {
    (A(X), A(le), A(ce));
  }
  function Fn(e) {
    e.memoizedState !== null && U(Ne, e);
    var t = X.current,
      n = Xh(t, e.type);
    t !== n && (U(le, e), U(X, n));
  }
  function gr(e) {
    (le.current === e && (A(X), A(le)),
      Ne.current === e && (A(Ne), (_o._currentValue = ee)));
  }
  var Wa, hl;
  function ln(e) {
    if (Wa === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        ((Wa = (t && t[1]) || ""),
          (hl =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Wa +
      e +
      hl
    );
  }
  var Xa = !1;
  function Ga(e, t) {
    if (!e || Xa) return "";
    Xa = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var I = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(I.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(I, []);
                } catch (P) {
                  var M = P;
                }
                Reflect.construct(e, [], I);
              } else {
                try {
                  I.call();
                } catch (P) {
                  M = P;
                }
                e.call(I.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (P) {
                M = P;
              }
              (I = e()) &&
                typeof I.catch == "function" &&
                I.catch(function () {});
            }
          } catch (P) {
            if (P && M && typeof P.stack == "string") return [P.stack, M.stack];
          }
          return [null, null];
        },
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name",
      );
      o &&
        o.configurable &&
        Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var l = r.DetermineComponentFrameRoot(),
        d = l[0],
        g = l[1];
      if (d && g) {
        var v = d.split(`
`),
          j = g.split(`
`);
        for (
          o = r = 0;
          r < v.length && !v[r].includes("DetermineComponentFrameRoot");
        )
          r++;
        for (; o < j.length && !j[o].includes("DetermineComponentFrameRoot");)
          o++;
        if (r === v.length || o === j.length)
          for (
            r = v.length - 1, o = j.length - 1;
            1 <= r && 0 <= o && v[r] !== j[o];
          )
            o--;
        for (; 1 <= r && 0 <= o; r--, o--)
          if (v[r] !== j[o]) {
            if (r !== 1 || o !== 1)
              do
                if ((r--, o--, 0 > o || v[r] !== j[o])) {
                  var T =
                    `
` + v[r].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      T.includes("<anonymous>") &&
                      (T = T.replace("<anonymous>", e.displayName)),
                    T
                  );
                }
              while (1 <= r && 0 <= o);
            break;
          }
      }
    } finally {
      ((Xa = !1), (Error.prepareStackTrace = n));
    }
    return (n = e ? e.displayName || e.name : "") ? ln(n) : "";
  }
  function fs(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ln(e.type);
      case 16:
        return ln("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? ln("Suspense Fallback")
          : ln("Suspense");
      case 19:
        return ln("SuspenseList");
      case 0:
      case 15:
        return Ga(e.type, !1);
      case 11:
        return Ga(e.type.render, !1);
      case 1:
        return Ga(e.type, !0);
      case 31:
        return ln("Activity");
      default:
        return "";
    }
  }
  function Dn(e) {
    try {
      var t = "",
        n = null;
      do ((t += fs(e, n)), (n = e), (e = e.return));
      while (e);
      return t;
    } catch (r) {
      return (
        `
Error generating stack: ` +
        r.message +
        `
` +
        r.stack
      );
    }
  }
  var F = Object.prototype.hasOwnProperty,
    se = a.unstable_scheduleCallback,
    ze = a.unstable_cancelCallback,
    Ye = a.unstable_shouldYield,
    mn = a.unstable_requestPaint,
    bt = a.unstable_now,
    bg = a.unstable_getCurrentPriorityLevel,
    Sd = a.unstable_ImmediatePriority,
    Nd = a.unstable_UserBlockingPriority,
    ml = a.unstable_NormalPriority,
    xg = a.unstable_LowPriority,
    jd = a.unstable_IdlePriority,
    vg = a.log,
    yg = a.unstable_setDisableYieldValue,
    Ka = null,
    Lt = null;
  function Bn(e) {
    if (
      (typeof vg == "function" && yg(e),
      Lt && typeof Lt.setStrictMode == "function")
    )
      try {
        Lt.setStrictMode(Ka, e);
      } catch {}
  }
  var Tt = Math.clz32 ? Math.clz32 : Sg,
    wg = Math.log,
    kg = Math.LN2;
  function Sg(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((wg(e) / kg) | 0)) | 0);
  }
  var gl = 256,
    bl = 262144,
    xl = 4194304;
  function br(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function vl(e, t, n) {
    var r = e.pendingLanes;
    if (r === 0) return 0;
    var o = 0,
      l = e.suspendedLanes,
      d = e.pingedLanes;
    e = e.warmLanes;
    var g = r & 134217727;
    return (
      g !== 0
        ? ((r = g & ~l),
          r !== 0
            ? (o = br(r))
            : ((d &= g),
              d !== 0
                ? (o = br(d))
                : n || ((n = g & ~e), n !== 0 && (o = br(n)))))
        : ((g = r & ~l),
          g !== 0
            ? (o = br(g))
            : d !== 0
              ? (o = br(d))
              : n || ((n = r & ~e), n !== 0 && (o = br(n)))),
      o === 0
        ? 0
        : t !== 0 &&
            t !== o &&
            (t & l) === 0 &&
            ((l = o & -o),
            (n = t & -t),
            l >= n || (l === 32 && (n & 4194048) !== 0))
          ? t
          : o
    );
  }
  function Qa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ng(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Cd() {
    var e = xl;
    return ((xl <<= 1), (xl & 62914560) === 0 && (xl = 4194304), e);
  }
  function ps(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ya(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function jg(e, t, n, r, o, l) {
    var d = e.pendingLanes;
    ((e.pendingLanes = n),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= n),
      (e.entangledLanes &= n),
      (e.errorRecoveryDisabledLanes &= n),
      (e.shellSuspendCounter = 0));
    var g = e.entanglements,
      v = e.expirationTimes,
      j = e.hiddenUpdates;
    for (n = d & ~n; 0 < n;) {
      var T = 31 - Tt(n),
        I = 1 << T;
      ((g[T] = 0), (v[T] = -1));
      var M = j[T];
      if (M !== null)
        for (j[T] = null, T = 0; T < M.length; T++) {
          var P = M[T];
          P !== null && (P.lane &= -536870913);
        }
      n &= ~I;
    }
    (r !== 0 && Md(e, r, 0),
      l !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= l & ~(d & ~t)));
  }
  function Md(e, t, n) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var r = 31 - Tt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
  }
  function Ed(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n;) {
      var r = 31 - Tt(n),
        o = 1 << r;
      ((o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o));
    }
  }
  function Pd(e, t) {
    var n = t & -t;
    return (
      (n = (n & 42) !== 0 ? 1 : hs(n)),
      (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    );
  }
  function hs(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function ms(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function zd() {
    var e = B.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : g0(e.type));
  }
  function Ld(e, t) {
    var n = B.p;
    try {
      return ((B.p = e), t());
    } finally {
      B.p = n;
    }
  }
  var Hn = Math.random().toString(36).slice(2),
    ft = "__reactFiber$" + Hn,
    kt = "__reactProps$" + Hn,
    qr = "__reactContainer$" + Hn,
    gs = "__reactEvents$" + Hn,
    Cg = "__reactListeners$" + Hn,
    Mg = "__reactHandles$" + Hn,
    Td = "__reactResources$" + Hn,
    Ja = "__reactMarker$" + Hn;
  function bs(e) {
    (delete e[ft], delete e[kt], delete e[gs], delete e[Cg], delete e[Mg]);
  }
  function Wr(e) {
    var t = e[ft];
    if (t) return t;
    for (var n = e.parentNode; n;) {
      if ((t = n[qr] || n[ft])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = e0(e); e !== null;) {
            if ((n = e[ft])) return n;
            e = e0(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function Xr(e) {
    if ((e = e[ft] || e[qr])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Za(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Gr(e) {
    var t = e[Td];
    return (
      t ||
        (t = e[Td] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function ut(e) {
    e[Ja] = !0;
  }
  var Rd = new Set(),
    Ad = {};
  function xr(e, t) {
    (Kr(e, t), Kr(e + "Capture", t));
  }
  function Kr(e, t) {
    for (Ad[e] = t, e = 0; e < t.length; e++) Rd.add(t[e]);
  }
  var Eg = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Id = {},
    $d = {};
  function Pg(e) {
    return F.call($d, e)
      ? !0
      : F.call(Id, e)
        ? !1
        : Eg.test(e)
          ? ($d[e] = !0)
          : ((Id[e] = !0), !1);
  }
  function yl(e, t, n) {
    if (Pg(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var r = t.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + n);
      }
  }
  function wl(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + n);
    }
  }
  function gn(e, t, n, r) {
    if (r === null) e.removeAttribute(n);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, "" + r);
    }
  }
  function Bt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Od(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function zg(e, t, n) {
    var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof r < "u" &&
      typeof r.get == "function" &&
      typeof r.set == "function"
    ) {
      var o = r.get,
        l = r.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return o.call(this);
          },
          set: function (d) {
            ((n = "" + d), l.call(this, d));
          },
        }),
        Object.defineProperty(e, t, { enumerable: r.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (d) {
            n = "" + d;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function xs(e) {
    if (!e._valueTracker) {
      var t = Od(e) ? "checked" : "value";
      e._valueTracker = zg(e, t, "" + e[t]);
    }
  }
  function _d(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = Od(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function kl(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Lg = /[\n"\\]/g;
  function Jt(e) {
    return e.replace(Lg, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function vs(e, t, n, r, o, l, d, g) {
    ((e.name = ""),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (e.type = d)
        : e.removeAttribute("type"),
      t != null
        ? d === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Bt(t))
          : e.value !== "" + Bt(t) && (e.value = "" + Bt(t))
        : (d !== "submit" && d !== "reset") || e.removeAttribute("value"),
      t != null
        ? ys(e, d, Bt(t))
        : n != null
          ? ys(e, d, Bt(n))
          : r != null && e.removeAttribute("value"),
      o == null && l != null && (e.defaultChecked = !!l),
      o != null &&
        (e.checked = o && typeof o != "function" && typeof o != "symbol"),
      g != null &&
      typeof g != "function" &&
      typeof g != "symbol" &&
      typeof g != "boolean"
        ? (e.name = "" + Bt(g))
        : e.removeAttribute("name"));
  }
  function Fd(e, t, n, r, o, l, d, g) {
    if (
      (l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        typeof l != "boolean" &&
        (e.type = l),
      t != null || n != null)
    ) {
      if (!((l !== "submit" && l !== "reset") || t != null)) {
        xs(e);
        return;
      }
      ((n = n != null ? "" + Bt(n) : ""),
        (t = t != null ? "" + Bt(t) : n),
        g || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((r = r ?? o),
      (r = typeof r != "function" && typeof r != "symbol" && !!r),
      (e.checked = g ? e.checked : !!r),
      (e.defaultChecked = !!r),
      d != null &&
        typeof d != "function" &&
        typeof d != "symbol" &&
        typeof d != "boolean" &&
        (e.name = d),
      xs(e));
  }
  function ys(e, t, n) {
    (t === "number" && kl(e.ownerDocument) === e) ||
      e.defaultValue === "" + n ||
      (e.defaultValue = "" + n);
  }
  function Qr(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        ((o = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== o && (e[n].selected = o),
          o && r && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + Bt(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          ((e[o].selected = !0), r && (e[o].defaultSelected = !0));
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Dd(e, t, n) {
    if (
      t != null &&
      ((t = "" + Bt(t)), t !== e.value && (e.value = t), n == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Bt(n) : "";
  }
  function Bd(e, t, n, r) {
    if (t == null) {
      if (r != null) {
        if (n != null) throw Error(s(92));
        if (K(r)) {
          if (1 < r.length) throw Error(s(93));
          r = r[0];
        }
        n = r;
      }
      (n == null && (n = ""), (t = n));
    }
    ((n = Bt(t)),
      (e.defaultValue = n),
      (r = e.textContent),
      r === n && r !== "" && r !== null && (e.value = r),
      xs(e));
  }
  function Yr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Tg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Hd(e, t, n) {
    var r = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? r
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : r
        ? e.setProperty(t, n)
        : typeof n != "number" || n === 0 || Tg.has(t)
          ? t === "float"
            ? (e.cssFloat = n)
            : (e[t] = ("" + n).trim())
          : (e[t] = n + "px");
  }
  function Vd(e, t, n) {
    if (t != null && typeof t != "object") throw Error(s(62));
    if (((e = e.style), n != null)) {
      for (var r in n)
        !n.hasOwnProperty(r) ||
          (t != null && t.hasOwnProperty(r)) ||
          (r.indexOf("--") === 0
            ? e.setProperty(r, "")
            : r === "float"
              ? (e.cssFloat = "")
              : (e[r] = ""));
      for (var o in t)
        ((r = t[o]), t.hasOwnProperty(o) && n[o] !== r && Hd(e, o, r));
    } else for (var l in t) t.hasOwnProperty(l) && Hd(e, l, t[l]);
  }
  function ws(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Rg = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Ag =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sl(e) {
    return Ag.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function bn() {}
  var ks = null;
  function Ss(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Jr = null,
    Zr = null;
  function Ud(e) {
    var t = Xr(e);
    if (t && (e = t.stateNode)) {
      var n = e[kt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (vs(
              e,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name,
            ),
            (t = n.name),
            n.type === "radio" && t != null)
          ) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + Jt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var o = r[kt] || null;
                if (!o) throw Error(s(90));
                vs(
                  r,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name,
                );
              }
            }
            for (t = 0; t < n.length; t++)
              ((r = n[t]), r.form === e.form && _d(r));
          }
          break e;
        case "textarea":
          Dd(e, n.value, n.defaultValue);
          break e;
        case "select":
          ((t = n.value), t != null && Qr(e, !!n.multiple, t, !1));
      }
    }
  }
  var Ns = !1;
  function qd(e, t, n) {
    if (Ns) return e(t, n);
    Ns = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (
        ((Ns = !1),
        (Jr !== null || Zr !== null) &&
          (ci(), Jr && ((t = Jr), (e = Zr), (Zr = Jr = null), Ud(t), e)))
      )
        for (t = 0; t < e.length; t++) Ud(e[t]);
    }
  }
  function eo(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = n[kt] || null;
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var xn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    js = !1;
  if (xn)
    try {
      var to = {};
      (Object.defineProperty(to, "passive", {
        get: function () {
          js = !0;
        },
      }),
        window.addEventListener("test", to, to),
        window.removeEventListener("test", to, to));
    } catch {
      js = !1;
    }
  var Vn = null,
    Cs = null,
    Nl = null;
  function Wd() {
    if (Nl) return Nl;
    var e,
      t = Cs,
      n = t.length,
      r,
      o = "value" in Vn ? Vn.value : Vn.textContent,
      l = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++);
    var d = n - e;
    for (r = 1; r <= d && t[n - r] === o[l - r]; r++);
    return (Nl = o.slice(e, 1 < r ? 1 - r : void 0));
  }
  function jl(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Cl() {
    return !0;
  }
  function Xd() {
    return !1;
  }
  function St(e) {
    function t(n, r, o, l, d) {
      ((this._reactName = n),
        (this._targetInst = o),
        (this.type = r),
        (this.nativeEvent = l),
        (this.target = d),
        (this.currentTarget = null));
      for (var g in e)
        e.hasOwnProperty(g) && ((n = e[g]), (this[g] = n ? n(l) : l[g]));
      return (
        (this.isDefaultPrevented = (
          l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1
        )
          ? Cl
          : Xd),
        (this.isPropagationStopped = Xd),
        this
      );
    }
    return (
      C(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Cl));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Cl));
        },
        persist: function () {},
        isPersistent: Cl,
      }),
      t
    );
  }
  var vr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ml = St(vr),
    no = C({}, vr, { view: 0, detail: 0 }),
    Ig = St(no),
    Ms,
    Es,
    ro,
    El = C({}, no, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: zs,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== ro &&
              (ro && e.type === "mousemove"
                ? ((Ms = e.screenX - ro.screenX), (Es = e.screenY - ro.screenY))
                : (Es = Ms = 0),
              (ro = e)),
            Ms);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Es;
      },
    }),
    Gd = St(El),
    $g = C({}, El, { dataTransfer: 0 }),
    Og = St($g),
    _g = C({}, no, { relatedTarget: 0 }),
    Ps = St(_g),
    Fg = C({}, vr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Dg = St(Fg),
    Bg = C({}, vr, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Hg = St(Bg),
    Vg = C({}, vr, { data: 0 }),
    Kd = St(Vg),
    Ug = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    qg = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Wg = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Xg(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Wg[e])
        ? !!t[e]
        : !1;
  }
  function zs() {
    return Xg;
  }
  var Gg = C({}, no, {
      key: function (e) {
        if (e.key) {
          var t = Ug[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = jl(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? qg[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: zs,
      charCode: function (e) {
        return e.type === "keypress" ? jl(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? jl(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Kg = St(Gg),
    Qg = C({}, El, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Qd = St(Qg),
    Yg = C({}, no, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: zs,
    }),
    Jg = St(Yg),
    Zg = C({}, vr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    eb = St(Zg),
    tb = C({}, El, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    nb = St(tb),
    rb = C({}, vr, { newState: 0, oldState: 0 }),
    ab = St(rb),
    ob = [9, 13, 27, 32],
    Ls = xn && "CompositionEvent" in window,
    ao = null;
  xn && "documentMode" in document && (ao = document.documentMode);
  var lb = xn && "TextEvent" in window && !ao,
    Yd = xn && (!Ls || (ao && 8 < ao && 11 >= ao)),
    Jd = " ",
    Zd = !1;
  function ef(e, t) {
    switch (e) {
      case "keyup":
        return ob.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function tf(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var ea = !1;
  function ib(e, t) {
    switch (e) {
      case "compositionend":
        return tf(t);
      case "keypress":
        return t.which !== 32 ? null : ((Zd = !0), Jd);
      case "textInput":
        return ((e = t.data), e === Jd && Zd ? null : e);
      default:
        return null;
    }
  }
  function sb(e, t) {
    if (ea)
      return e === "compositionend" || (!Ls && ef(e, t))
        ? ((e = Wd()), (Nl = Cs = Vn = null), (ea = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Yd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ub = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function nf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ub[e.type] : t === "textarea";
  }
  function rf(e, t, n, r) {
    (Jr ? (Zr ? Zr.push(r) : (Zr = [r])) : (Jr = r),
      (t = bi(t, "onChange")),
      0 < t.length &&
        ((n = new Ml("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t })));
  }
  var oo = null,
    lo = null;
  function cb(e) {
    Dh(e, 0);
  }
  function Pl(e) {
    var t = Za(e);
    if (_d(t)) return e;
  }
  function af(e, t) {
    if (e === "change") return t;
  }
  var of = !1;
  if (xn) {
    var Ts;
    if (xn) {
      var Rs = "oninput" in document;
      if (!Rs) {
        var lf = document.createElement("div");
        (lf.setAttribute("oninput", "return;"),
          (Rs = typeof lf.oninput == "function"));
      }
      Ts = Rs;
    } else Ts = !1;
    of = Ts && (!document.documentMode || 9 < document.documentMode);
  }
  function sf() {
    oo && (oo.detachEvent("onpropertychange", uf), (lo = oo = null));
  }
  function uf(e) {
    if (e.propertyName === "value" && Pl(lo)) {
      var t = [];
      (rf(t, lo, e, Ss(e)), qd(cb, t));
    }
  }
  function db(e, t, n) {
    e === "focusin"
      ? (sf(), (oo = t), (lo = n), oo.attachEvent("onpropertychange", uf))
      : e === "focusout" && sf();
  }
  function fb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Pl(lo);
  }
  function pb(e, t) {
    if (e === "click") return Pl(t);
  }
  function hb(e, t) {
    if (e === "input" || e === "change") return Pl(t);
  }
  function mb(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Rt = typeof Object.is == "function" ? Object.is : mb;
  function io(e, t) {
    if (Rt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var o = n[r];
      if (!F.call(t, o) || !Rt(e[o], t[o])) return !1;
    }
    return !0;
  }
  function cf(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function df(e, t) {
    var n = cf(e);
    e = 0;
    for (var r; n;) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = cf(n);
    }
  }
  function ff(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? ff(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function pf(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = kl(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = kl(e.document);
    }
    return t;
  }
  function As(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var gb = xn && "documentMode" in document && 11 >= document.documentMode,
    ta = null,
    Is = null,
    so = null,
    $s = !1;
  function hf(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    $s ||
      ta == null ||
      ta !== kl(r) ||
      ((r = ta),
      "selectionStart" in r && As(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (so && io(so, r)) ||
        ((so = r),
        (r = bi(Is, "onSelect")),
        0 < r.length &&
          ((t = new Ml("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = ta))));
  }
  function yr(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var na = {
      animationend: yr("Animation", "AnimationEnd"),
      animationiteration: yr("Animation", "AnimationIteration"),
      animationstart: yr("Animation", "AnimationStart"),
      transitionrun: yr("Transition", "TransitionRun"),
      transitionstart: yr("Transition", "TransitionStart"),
      transitioncancel: yr("Transition", "TransitionCancel"),
      transitionend: yr("Transition", "TransitionEnd"),
    },
    Os = {},
    mf = {};
  xn &&
    ((mf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete na.animationend.animation,
      delete na.animationiteration.animation,
      delete na.animationstart.animation),
    "TransitionEvent" in window || delete na.transitionend.transition);
  function wr(e) {
    if (Os[e]) return Os[e];
    if (!na[e]) return e;
    var t = na[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in mf) return (Os[e] = t[n]);
    return e;
  }
  var gf = wr("animationend"),
    bf = wr("animationiteration"),
    xf = wr("animationstart"),
    bb = wr("transitionrun"),
    xb = wr("transitionstart"),
    vb = wr("transitioncancel"),
    vf = wr("transitionend"),
    yf = new Map(),
    _s =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  _s.push("scrollEnd");
  function Zt(e, t) {
    (yf.set(e, t), xr(t, [e]));
  }
  var zl =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    Ht = [],
    ra = 0,
    Fs = 0;
  function Ll() {
    for (var e = ra, t = (Fs = ra = 0); t < e;) {
      var n = Ht[t];
      Ht[t++] = null;
      var r = Ht[t];
      Ht[t++] = null;
      var o = Ht[t];
      Ht[t++] = null;
      var l = Ht[t];
      if (((Ht[t++] = null), r !== null && o !== null)) {
        var d = r.pending;
        (d === null ? (o.next = o) : ((o.next = d.next), (d.next = o)),
          (r.pending = o));
      }
      l !== 0 && wf(n, o, l);
    }
  }
  function Tl(e, t, n, r) {
    ((Ht[ra++] = e),
      (Ht[ra++] = t),
      (Ht[ra++] = n),
      (Ht[ra++] = r),
      (Fs |= r),
      (e.lanes |= r),
      (e = e.alternate),
      e !== null && (e.lanes |= r));
  }
  function Ds(e, t, n, r) {
    return (Tl(e, t, n, r), Rl(e));
  }
  function kr(e, t) {
    return (Tl(e, null, null, t), Rl(e));
  }
  function wf(e, t, n) {
    e.lanes |= n;
    var r = e.alternate;
    r !== null && (r.lanes |= n);
    for (var o = !1, l = e.return; l !== null;)
      ((l.childLanes |= n),
        (r = l.alternate),
        r !== null && (r.childLanes |= n),
        l.tag === 22 &&
          ((e = l.stateNode), e === null || e._visibility & 1 || (o = !0)),
        (e = l),
        (l = l.return));
    return e.tag === 3
      ? ((l = e.stateNode),
        o &&
          t !== null &&
          ((o = 31 - Tt(n)),
          (e = l.hiddenUpdates),
          (r = e[o]),
          r === null ? (e[o] = [t]) : r.push(t),
          (t.lane = n | 536870912)),
        l)
      : null;
  }
  function Rl(e) {
    if (50 < Lo) throw ((Lo = 0), (Ku = null), Error(s(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var aa = {};
  function yb(e, t, n, r) {
    ((this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function At(e, t, n, r) {
    return new yb(e, t, n, r);
  }
  function Bs(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function vn(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = At(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 65011712),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      (n.refCleanup = e.refCleanup),
      n
    );
  }
  function kf(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return (
      n === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = n.childLanes),
          (e.lanes = n.lanes),
          (e.child = n.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = n.memoizedProps),
          (e.memoizedState = n.memoizedState),
          (e.updateQueue = n.updateQueue),
          (e.type = n.type),
          (t = n.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Al(e, t, n, r, o, l) {
    var d = 0;
    if (((r = e), typeof e == "function")) Bs(e) && (d = 1);
    else if (typeof e == "string")
      d = j1(e, n, X.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case ne:
          return (
            (e = At(31, n, t, o)),
            (e.elementType = ne),
            (e.lanes = l),
            e
          );
        case z:
          return Sr(n.children, o, l, t);
        case $:
          ((d = 8), (o |= 24));
          break;
        case ae:
          return (
            (e = At(12, n, t, o | 2)),
            (e.elementType = ae),
            (e.lanes = l),
            e
          );
        case Oe:
          return (
            (e = At(13, n, t, o)),
            (e.elementType = Oe),
            (e.lanes = l),
            e
          );
        case W:
          return ((e = At(19, n, t, o)), (e.elementType = W), (e.lanes = l), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Y:
                d = 10;
                break e;
              case Se:
                d = 9;
                break e;
              case me:
                d = 11;
                break e;
              case O:
                d = 14;
                break e;
              case q:
                ((d = 16), (r = null));
                break e;
            }
          ((d = 29),
            (n = Error(s(130, e === null ? "null" : typeof e, ""))),
            (r = null));
      }
    return (
      (t = At(d, n, t, o)),
      (t.elementType = e),
      (t.type = r),
      (t.lanes = l),
      t
    );
  }
  function Sr(e, t, n, r) {
    return ((e = At(7, e, r, t)), (e.lanes = n), e);
  }
  function Hs(e, t, n) {
    return ((e = At(6, e, null, t)), (e.lanes = n), e);
  }
  function Sf(e) {
    var t = At(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function Vs(e, t, n) {
    return (
      (t = At(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Nf = new WeakMap();
  function Vt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Nf.get(e);
      return n !== void 0
        ? n
        : ((t = { value: e, source: t, stack: Dn(t) }), Nf.set(e, t), t);
    }
    return { value: e, source: t, stack: Dn(t) };
  }
  var oa = [],
    la = 0,
    Il = null,
    uo = 0,
    Ut = [],
    qt = 0,
    Un = null,
    sn = 1,
    un = "";
  function yn(e, t) {
    ((oa[la++] = uo), (oa[la++] = Il), (Il = e), (uo = t));
  }
  function jf(e, t, n) {
    ((Ut[qt++] = sn), (Ut[qt++] = un), (Ut[qt++] = Un), (Un = e));
    var r = sn;
    e = un;
    var o = 32 - Tt(r) - 1;
    ((r &= ~(1 << o)), (n += 1));
    var l = 32 - Tt(t) + o;
    if (30 < l) {
      var d = o - (o % 5);
      ((l = (r & ((1 << d) - 1)).toString(32)),
        (r >>= d),
        (o -= d),
        (sn = (1 << (32 - Tt(t) + o)) | (n << o) | r),
        (un = l + e));
    } else ((sn = (1 << l) | (n << o) | r), (un = e));
  }
  function Us(e) {
    e.return !== null && (yn(e, 1), jf(e, 1, 0));
  }
  function qs(e) {
    for (; e === Il;)
      ((Il = oa[--la]), (oa[la] = null), (uo = oa[--la]), (oa[la] = null));
    for (; e === Un;)
      ((Un = Ut[--qt]),
        (Ut[qt] = null),
        (un = Ut[--qt]),
        (Ut[qt] = null),
        (sn = Ut[--qt]),
        (Ut[qt] = null));
  }
  function Cf(e, t) {
    ((Ut[qt++] = sn),
      (Ut[qt++] = un),
      (Ut[qt++] = Un),
      (sn = t.id),
      (un = t.overflow),
      (Un = e));
  }
  var pt = null,
    Be = null,
    ke = !1,
    qn = null,
    Wt = !1,
    Ws = Error(s(519));
  function Wn(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (co(Vt(t, e)), Ws);
  }
  function Mf(e) {
    var t = e.stateNode,
      n = e.type,
      r = e.memoizedProps;
    switch (((t[ft] = e), (t[kt] = r), n)) {
      case "dialog":
        (be("cancel", t), be("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        be("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ro.length; n++) be(Ro[n], t);
        break;
      case "source":
        be("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (be("error", t), be("load", t));
        break;
      case "details":
        be("toggle", t);
        break;
      case "input":
        (be("invalid", t),
          Fd(
            t,
            r.value,
            r.defaultValue,
            r.checked,
            r.defaultChecked,
            r.type,
            r.name,
            !0,
          ));
        break;
      case "select":
        be("invalid", t);
        break;
      case "textarea":
        (be("invalid", t), Bd(t, r.value, r.defaultValue, r.children));
    }
    ((n = r.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      t.textContent === "" + n ||
      r.suppressHydrationWarning === !0 ||
      Uh(t.textContent, n)
        ? (r.popover != null && (be("beforetoggle", t), be("toggle", t)),
          r.onScroll != null && be("scroll", t),
          r.onScrollEnd != null && be("scrollend", t),
          r.onClick != null && (t.onclick = bn),
          (t = !0))
        : (t = !1),
      t || Wn(e, !0));
  }
  function Ef(e) {
    for (pt = e.return; pt;)
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          Wt = !1;
          return;
        case 27:
        case 3:
          Wt = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function ia(e) {
    if (e !== pt) return !1;
    if (!ke) return (Ef(e), (ke = !0), !1);
    var t = e.tag,
      n;
    if (
      ((n = t !== 3 && t !== 27) &&
        ((n = t === 5) &&
          ((n = e.type),
          (n =
            !(n !== "form" && n !== "button") || cc(e.type, e.memoizedProps))),
        (n = !n)),
      n && Be && Wn(e),
      Ef(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(s(317));
      Be = Zh(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(s(317));
      Be = Zh(e);
    } else
      t === 27
        ? ((t = Be), lr(e.type) ? ((e = mc), (mc = null), (Be = e)) : (Be = t))
        : (Be = pt ? Xt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Nr() {
    ((Be = pt = null), (ke = !1));
  }
  function Xs() {
    var e = qn;
    return (
      e !== null &&
        (Mt === null ? (Mt = e) : Mt.push.apply(Mt, e), (qn = null)),
      e
    );
  }
  function co(e) {
    qn === null ? (qn = [e]) : qn.push(e);
  }
  var Gs = w(null),
    jr = null,
    wn = null;
  function Xn(e, t, n) {
    (U(Gs, t._currentValue), (t._currentValue = n));
  }
  function kn(e) {
    ((e._currentValue = Gs.current), A(Gs));
  }
  function Ks(e, t, n) {
    for (; e !== null;) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Qs(e, t, n, r) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null;) {
      var l = o.dependencies;
      if (l !== null) {
        var d = o.child;
        l = l.firstContext;
        e: for (; l !== null;) {
          var g = l;
          l = o;
          for (var v = 0; v < t.length; v++)
            if (g.context === t[v]) {
              ((l.lanes |= n),
                (g = l.alternate),
                g !== null && (g.lanes |= n),
                Ks(l.return, n, e),
                r || (d = null));
              break e;
            }
          l = g.next;
        }
      } else if (o.tag === 18) {
        if (((d = o.return), d === null)) throw Error(s(341));
        ((d.lanes |= n),
          (l = d.alternate),
          l !== null && (l.lanes |= n),
          Ks(d, n, e),
          (d = null));
      } else d = o.child;
      if (d !== null) d.return = o;
      else
        for (d = o; d !== null;) {
          if (d === e) {
            d = null;
            break;
          }
          if (((o = d.sibling), o !== null)) {
            ((o.return = d.return), (d = o));
            break;
          }
          d = d.return;
        }
      o = d;
    }
  }
  function sa(e, t, n, r) {
    e = null;
    for (var o = t, l = !1; o !== null;) {
      if (!l) {
        if ((o.flags & 524288) !== 0) l = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var d = o.alternate;
        if (d === null) throw Error(s(387));
        if (((d = d.memoizedProps), d !== null)) {
          var g = o.type;
          Rt(o.pendingProps.value, d.value) ||
            (e !== null ? e.push(g) : (e = [g]));
        }
      } else if (o === Ne.current) {
        if (((d = o.alternate), d === null)) throw Error(s(387));
        d.memoizedState.memoizedState !== o.memoizedState.memoizedState &&
          (e !== null ? e.push(_o) : (e = [_o]));
      }
      o = o.return;
    }
    (e !== null && Qs(t, e, n, r), (t.flags |= 262144));
  }
  function $l(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Rt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Cr(e) {
    ((jr = e),
      (wn = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function ht(e) {
    return Pf(jr, e);
  }
  function Ol(e, t) {
    return (jr === null && Cr(e), Pf(e, t));
  }
  function Pf(e, t) {
    var n = t._currentValue;
    if (((t = { context: t, memoizedValue: n, next: null }), wn === null)) {
      if (e === null) throw Error(s(308));
      ((wn = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else wn = wn.next = t;
    return n;
  }
  var wb =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (n, r) {
                  e.push(r);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (n) {
                  return n();
                }));
            };
          },
    kb = a.unstable_scheduleCallback,
    Sb = a.unstable_NormalPriority,
    tt = {
      $$typeof: Y,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ys() {
    return { controller: new wb(), data: new Map(), refCount: 0 };
  }
  function fo(e) {
    (e.refCount--,
      e.refCount === 0 &&
        kb(Sb, function () {
          e.controller.abort();
        }));
  }
  var po = null,
    Js = 0,
    ua = 0,
    ca = null;
  function Nb(e, t) {
    if (po === null) {
      var n = (po = []);
      ((Js = 0),
        (ua = tc()),
        (ca = {
          status: "pending",
          value: void 0,
          then: function (r) {
            n.push(r);
          },
        }));
    }
    return (Js++, t.then(zf, zf), t);
  }
  function zf() {
    if (--Js === 0 && po !== null) {
      ca !== null && (ca.status = "fulfilled");
      var e = po;
      ((po = null), (ua = 0), (ca = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function jb(e, t) {
    var n = [],
      r = {
        status: "pending",
        value: null,
        reason: null,
        then: function (o) {
          n.push(o);
        },
      };
    return (
      e.then(
        function () {
          ((r.status = "fulfilled"), (r.value = t));
          for (var o = 0; o < n.length; o++) (0, n[o])(t);
        },
        function (o) {
          for (r.status = "rejected", r.reason = o, o = 0; o < n.length; o++)
            (0, n[o])(void 0);
        },
      ),
      r
    );
  }
  var Lf = L.S;
  L.S = function (e, t) {
    ((hh = bt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Nb(e, t),
      Lf !== null && Lf(e, t));
  };
  var Mr = w(null);
  function Zs() {
    var e = Mr.current;
    return e !== null ? e : _e.pooledCache;
  }
  function _l(e, t) {
    t === null ? U(Mr, Mr.current) : U(Mr, t.pool);
  }
  function Tf() {
    var e = Zs();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var da = Error(s(460)),
    eu = Error(s(474)),
    Fl = Error(s(542)),
    Dl = { then: function () {} };
  function Rf(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function Af(e, t, n) {
    switch (
      ((n = e[n]),
      n === void 0 ? e.push(t) : n !== t && (t.then(bn, bn), (t = n)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), $f(e), e);
      default:
        if (typeof t.status == "string") t.then(bn, bn);
        else {
          if (((e = _e), e !== null && 100 < e.shellSuspendCounter))
            throw Error(s(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (r) {
                if (t.status === "pending") {
                  var o = t;
                  ((o.status = "fulfilled"), (o.value = r));
                }
              },
              function (r) {
                if (t.status === "pending") {
                  var o = t;
                  ((o.status = "rejected"), (o.reason = r));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), $f(e), e);
        }
        throw ((Pr = t), da);
    }
  }
  function Er(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((Pr = n), da)
        : n;
    }
  }
  var Pr = null;
  function If() {
    if (Pr === null) throw Error(s(459));
    var e = Pr;
    return ((Pr = null), e);
  }
  function $f(e) {
    if (e === da || e === Fl) throw Error(s(483));
  }
  var fa = null,
    ho = 0;
  function Bl(e) {
    var t = ho;
    return ((ho += 1), fa === null && (fa = []), Af(fa, e, t));
  }
  function mo(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Hl(e, t) {
    throw t.$$typeof === E
      ? Error(s(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          s(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function Of(e) {
    function t(k, y) {
      if (e) {
        var N = k.deletions;
        N === null ? ((k.deletions = [y]), (k.flags |= 16)) : N.push(y);
      }
    }
    function n(k, y) {
      if (!e) return null;
      for (; y !== null;) (t(k, y), (y = y.sibling));
      return null;
    }
    function r(k) {
      for (var y = new Map(); k !== null;)
        (k.key !== null ? y.set(k.key, k) : y.set(k.index, k), (k = k.sibling));
      return y;
    }
    function o(k, y) {
      return ((k = vn(k, y)), (k.index = 0), (k.sibling = null), k);
    }
    function l(k, y, N) {
      return (
        (k.index = N),
        e
          ? ((N = k.alternate),
            N !== null
              ? ((N = N.index), N < y ? ((k.flags |= 67108866), y) : N)
              : ((k.flags |= 67108866), y))
          : ((k.flags |= 1048576), y)
      );
    }
    function d(k) {
      return (e && k.alternate === null && (k.flags |= 67108866), k);
    }
    function g(k, y, N, R) {
      return y === null || y.tag !== 6
        ? ((y = Hs(N, k.mode, R)), (y.return = k), y)
        : ((y = o(y, N)), (y.return = k), y);
    }
    function v(k, y, N, R) {
      var te = N.type;
      return te === z
        ? T(k, y, N.props.children, R, N.key)
        : y !== null &&
            (y.elementType === te ||
              (typeof te == "object" &&
                te !== null &&
                te.$$typeof === q &&
                Er(te) === y.type))
          ? ((y = o(y, N.props)), mo(y, N), (y.return = k), y)
          : ((y = Al(N.type, N.key, N.props, null, k.mode, R)),
            mo(y, N),
            (y.return = k),
            y);
    }
    function j(k, y, N, R) {
      return y === null ||
        y.tag !== 4 ||
        y.stateNode.containerInfo !== N.containerInfo ||
        y.stateNode.implementation !== N.implementation
        ? ((y = Vs(N, k.mode, R)), (y.return = k), y)
        : ((y = o(y, N.children || [])), (y.return = k), y);
    }
    function T(k, y, N, R, te) {
      return y === null || y.tag !== 7
        ? ((y = Sr(N, k.mode, R, te)), (y.return = k), y)
        : ((y = o(y, N)), (y.return = k), y);
    }
    function I(k, y, N) {
      if (
        (typeof y == "string" && y !== "") ||
        typeof y == "number" ||
        typeof y == "bigint"
      )
        return ((y = Hs("" + y, k.mode, N)), (y.return = k), y);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case V:
            return (
              (N = Al(y.type, y.key, y.props, null, k.mode, N)),
              mo(N, y),
              (N.return = k),
              N
            );
          case D:
            return ((y = Vs(y, k.mode, N)), (y.return = k), y);
          case q:
            return ((y = Er(y)), I(k, y, N));
        }
        if (K(y) || fe(y))
          return ((y = Sr(y, k.mode, N, null)), (y.return = k), y);
        if (typeof y.then == "function") return I(k, Bl(y), N);
        if (y.$$typeof === Y) return I(k, Ol(k, y), N);
        Hl(k, y);
      }
      return null;
    }
    function M(k, y, N, R) {
      var te = y !== null ? y.key : null;
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return te !== null ? null : g(k, y, "" + N, R);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case V:
            return N.key === te ? v(k, y, N, R) : null;
          case D:
            return N.key === te ? j(k, y, N, R) : null;
          case q:
            return ((N = Er(N)), M(k, y, N, R));
        }
        if (K(N) || fe(N)) return te !== null ? null : T(k, y, N, R, null);
        if (typeof N.then == "function") return M(k, y, Bl(N), R);
        if (N.$$typeof === Y) return M(k, y, Ol(k, N), R);
        Hl(k, N);
      }
      return null;
    }
    function P(k, y, N, R, te) {
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return ((k = k.get(N) || null), g(y, k, "" + R, te));
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return (
              (k = k.get(R.key === null ? N : R.key) || null),
              v(y, k, R, te)
            );
          case D:
            return (
              (k = k.get(R.key === null ? N : R.key) || null),
              j(y, k, R, te)
            );
          case q:
            return ((R = Er(R)), P(k, y, N, R, te));
        }
        if (K(R) || fe(R))
          return ((k = k.get(N) || null), T(y, k, R, te, null));
        if (typeof R.then == "function") return P(k, y, N, Bl(R), te);
        if (R.$$typeof === Y) return P(k, y, N, Ol(y, R), te);
        Hl(y, R);
      }
      return null;
    }
    function G(k, y, N, R) {
      for (
        var te = null, Me = null, Q = y, he = (y = 0), we = null;
        Q !== null && he < N.length;
        he++
      ) {
        Q.index > he ? ((we = Q), (Q = null)) : (we = Q.sibling);
        var Ee = M(k, Q, N[he], R);
        if (Ee === null) {
          Q === null && (Q = we);
          break;
        }
        (e && Q && Ee.alternate === null && t(k, Q),
          (y = l(Ee, y, he)),
          Me === null ? (te = Ee) : (Me.sibling = Ee),
          (Me = Ee),
          (Q = we));
      }
      if (he === N.length) return (n(k, Q), ke && yn(k, he), te);
      if (Q === null) {
        for (; he < N.length; he++)
          ((Q = I(k, N[he], R)),
            Q !== null &&
              ((y = l(Q, y, he)),
              Me === null ? (te = Q) : (Me.sibling = Q),
              (Me = Q)));
        return (ke && yn(k, he), te);
      }
      for (Q = r(Q); he < N.length; he++)
        ((we = P(Q, k, he, N[he], R)),
          we !== null &&
            (e &&
              we.alternate !== null &&
              Q.delete(we.key === null ? he : we.key),
            (y = l(we, y, he)),
            Me === null ? (te = we) : (Me.sibling = we),
            (Me = we)));
      return (
        e &&
          Q.forEach(function (dr) {
            return t(k, dr);
          }),
        ke && yn(k, he),
        te
      );
    }
    function oe(k, y, N, R) {
      if (N == null) throw Error(s(151));
      for (
        var te = null, Me = null, Q = y, he = (y = 0), we = null, Ee = N.next();
        Q !== null && !Ee.done;
        he++, Ee = N.next()
      ) {
        Q.index > he ? ((we = Q), (Q = null)) : (we = Q.sibling);
        var dr = M(k, Q, Ee.value, R);
        if (dr === null) {
          Q === null && (Q = we);
          break;
        }
        (e && Q && dr.alternate === null && t(k, Q),
          (y = l(dr, y, he)),
          Me === null ? (te = dr) : (Me.sibling = dr),
          (Me = dr),
          (Q = we));
      }
      if (Ee.done) return (n(k, Q), ke && yn(k, he), te);
      if (Q === null) {
        for (; !Ee.done; he++, Ee = N.next())
          ((Ee = I(k, Ee.value, R)),
            Ee !== null &&
              ((y = l(Ee, y, he)),
              Me === null ? (te = Ee) : (Me.sibling = Ee),
              (Me = Ee)));
        return (ke && yn(k, he), te);
      }
      for (Q = r(Q); !Ee.done; he++, Ee = N.next())
        ((Ee = P(Q, k, he, Ee.value, R)),
          Ee !== null &&
            (e &&
              Ee.alternate !== null &&
              Q.delete(Ee.key === null ? he : Ee.key),
            (y = l(Ee, y, he)),
            Me === null ? (te = Ee) : (Me.sibling = Ee),
            (Me = Ee)));
      return (
        e &&
          Q.forEach(function ($1) {
            return t(k, $1);
          }),
        ke && yn(k, he),
        te
      );
    }
    function $e(k, y, N, R) {
      if (
        (typeof N == "object" &&
          N !== null &&
          N.type === z &&
          N.key === null &&
          (N = N.props.children),
        typeof N == "object" && N !== null)
      ) {
        switch (N.$$typeof) {
          case V:
            e: {
              for (var te = N.key; y !== null;) {
                if (y.key === te) {
                  if (((te = N.type), te === z)) {
                    if (y.tag === 7) {
                      (n(k, y.sibling),
                        (R = o(y, N.props.children)),
                        (R.return = k),
                        (k = R));
                      break e;
                    }
                  } else if (
                    y.elementType === te ||
                    (typeof te == "object" &&
                      te !== null &&
                      te.$$typeof === q &&
                      Er(te) === y.type)
                  ) {
                    (n(k, y.sibling),
                      (R = o(y, N.props)),
                      mo(R, N),
                      (R.return = k),
                      (k = R));
                    break e;
                  }
                  n(k, y);
                  break;
                } else t(k, y);
                y = y.sibling;
              }
              N.type === z
                ? ((R = Sr(N.props.children, k.mode, R, N.key)),
                  (R.return = k),
                  (k = R))
                : ((R = Al(N.type, N.key, N.props, null, k.mode, R)),
                  mo(R, N),
                  (R.return = k),
                  (k = R));
            }
            return d(k);
          case D:
            e: {
              for (te = N.key; y !== null;) {
                if (y.key === te)
                  if (
                    y.tag === 4 &&
                    y.stateNode.containerInfo === N.containerInfo &&
                    y.stateNode.implementation === N.implementation
                  ) {
                    (n(k, y.sibling),
                      (R = o(y, N.children || [])),
                      (R.return = k),
                      (k = R));
                    break e;
                  } else {
                    n(k, y);
                    break;
                  }
                else t(k, y);
                y = y.sibling;
              }
              ((R = Vs(N, k.mode, R)), (R.return = k), (k = R));
            }
            return d(k);
          case q:
            return ((N = Er(N)), $e(k, y, N, R));
        }
        if (K(N)) return G(k, y, N, R);
        if (fe(N)) {
          if (((te = fe(N)), typeof te != "function")) throw Error(s(150));
          return ((N = te.call(N)), oe(k, y, N, R));
        }
        if (typeof N.then == "function") return $e(k, y, Bl(N), R);
        if (N.$$typeof === Y) return $e(k, y, Ol(k, N), R);
        Hl(k, N);
      }
      return (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
        ? ((N = "" + N),
          y !== null && y.tag === 6
            ? (n(k, y.sibling), (R = o(y, N)), (R.return = k), (k = R))
            : (n(k, y), (R = Hs(N, k.mode, R)), (R.return = k), (k = R)),
          d(k))
        : n(k, y);
    }
    return function (k, y, N, R) {
      try {
        ho = 0;
        var te = $e(k, y, N, R);
        return ((fa = null), te);
      } catch (Q) {
        if (Q === da || Q === Fl) throw Q;
        var Me = At(29, Q, null, k.mode);
        return ((Me.lanes = R), (Me.return = k), Me);
      }
    };
  }
  var zr = Of(!0),
    _f = Of(!1),
    Gn = !1;
  function tu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function nu(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Kn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Qn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (Pe & 2) !== 0)) {
      var o = r.pending;
      return (
        o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
        (r.pending = t),
        (t = Rl(e)),
        wf(e, null, n),
        t
      );
    }
    return (Tl(e, r, t, n), Rl(e));
  }
  function go(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194048) !== 0))
    ) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ed(e, n));
    }
  }
  function ru(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var o = null,
        l = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          (l === null ? (o = l = d) : (l = l.next = d), (n = n.next));
        } while (n !== null);
        l === null ? (o = l = t) : (l = l.next = t);
      } else o = l = t;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: l,
        shared: r.shared,
        callbacks: r.callbacks,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  var au = !1;
  function bo() {
    if (au) {
      var e = ca;
      if (e !== null) throw e;
    }
  }
  function xo(e, t, n, r) {
    au = !1;
    var o = e.updateQueue;
    Gn = !1;
    var l = o.firstBaseUpdate,
      d = o.lastBaseUpdate,
      g = o.shared.pending;
    if (g !== null) {
      o.shared.pending = null;
      var v = g,
        j = v.next;
      ((v.next = null), d === null ? (l = j) : (d.next = j), (d = v));
      var T = e.alternate;
      T !== null &&
        ((T = T.updateQueue),
        (g = T.lastBaseUpdate),
        g !== d &&
          (g === null ? (T.firstBaseUpdate = j) : (g.next = j),
          (T.lastBaseUpdate = v)));
    }
    if (l !== null) {
      var I = o.baseState;
      ((d = 0), (T = j = v = null), (g = l));
      do {
        var M = g.lane & -536870913,
          P = M !== g.lane;
        if (P ? (ye & M) === M : (r & M) === M) {
          (M !== 0 && M === ua && (au = !0),
            T !== null &&
              (T = T.next =
                {
                  lane: 0,
                  tag: g.tag,
                  payload: g.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var G = e,
              oe = g;
            M = t;
            var $e = n;
            switch (oe.tag) {
              case 1:
                if (((G = oe.payload), typeof G == "function")) {
                  I = G.call($e, I, M);
                  break e;
                }
                I = G;
                break e;
              case 3:
                G.flags = (G.flags & -65537) | 128;
              case 0:
                if (
                  ((G = oe.payload),
                  (M = typeof G == "function" ? G.call($e, I, M) : G),
                  M == null)
                )
                  break e;
                I = C({}, I, M);
                break e;
              case 2:
                Gn = !0;
            }
          }
          ((M = g.callback),
            M !== null &&
              ((e.flags |= 64),
              P && (e.flags |= 8192),
              (P = o.callbacks),
              P === null ? (o.callbacks = [M]) : P.push(M)));
        } else
          ((P = {
            lane: M,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null,
          }),
            T === null ? ((j = T = P), (v = I)) : (T = T.next = P),
            (d |= M));
        if (((g = g.next), g === null)) {
          if (((g = o.shared.pending), g === null)) break;
          ((P = g),
            (g = P.next),
            (P.next = null),
            (o.lastBaseUpdate = P),
            (o.shared.pending = null));
        }
      } while (!0);
      (T === null && (v = I),
        (o.baseState = v),
        (o.firstBaseUpdate = j),
        (o.lastBaseUpdate = T),
        l === null && (o.shared.lanes = 0),
        (tr |= d),
        (e.lanes = d),
        (e.memoizedState = I));
    }
  }
  function Ff(e, t) {
    if (typeof e != "function") throw Error(s(191, e));
    e.call(t);
  }
  function Df(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++) Ff(n[e], t);
  }
  var pa = w(null),
    Vl = w(0);
  function Bf(e, t) {
    ((e = Ln), U(Vl, e), U(pa, t), (Ln = e | t.baseLanes));
  }
  function ou() {
    (U(Vl, Ln), U(pa, pa.current));
  }
  function lu() {
    ((Ln = Vl.current), A(pa), A(Vl));
  }
  var It = w(null),
    en = null;
  function Yn(e) {
    var t = e.alternate;
    (U(Je, Je.current & 1),
      U(It, e),
      en === null &&
        (t === null || pa.current !== null || t.memoizedState !== null) &&
        (en = e));
  }
  function iu(e) {
    (U(Je, Je.current), U(It, e), en === null && (en = e));
  }
  function Hf(e) {
    e.tag === 22
      ? (U(Je, Je.current), U(It, e), en === null && (en = e))
      : Jn();
  }
  function Jn() {
    (U(Je, Je.current), U(It, It.current));
  }
  function $t(e) {
    (A(It), en === e && (en = null), A(Je));
  }
  var Je = w(0);
  function Ul(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || pc(n) || hc(n)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Sn = 0,
    pe = null,
    Ae = null,
    nt = null,
    ql = !1,
    ha = !1,
    Lr = !1,
    Wl = 0,
    vo = 0,
    ma = null,
    Cb = 0;
  function Ge() {
    throw Error(s(321));
  }
  function su(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Rt(e[n], t[n])) return !1;
    return !0;
  }
  function uu(e, t, n, r, o, l) {
    return (
      (Sn = l),
      (pe = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (L.H = e === null || e.memoizedState === null ? jp : Nu),
      (Lr = !1),
      (l = n(r, o)),
      (Lr = !1),
      ha && (l = Uf(t, n, r, o)),
      Vf(e),
      l
    );
  }
  function Vf(e) {
    L.H = ko;
    var t = Ae !== null && Ae.next !== null;
    if (((Sn = 0), (nt = Ae = pe = null), (ql = !1), (vo = 0), (ma = null), t))
      throw Error(s(300));
    e === null ||
      rt ||
      ((e = e.dependencies), e !== null && $l(e) && (rt = !0));
  }
  function Uf(e, t, n, r) {
    pe = e;
    var o = 0;
    do {
      if ((ha && (ma = null), (vo = 0), (ha = !1), 25 <= o))
        throw Error(s(301));
      if (((o += 1), (nt = Ae = null), e.updateQueue != null)) {
        var l = e.updateQueue;
        ((l.lastEffect = null),
          (l.events = null),
          (l.stores = null),
          l.memoCache != null && (l.memoCache.index = 0));
      }
      ((L.H = Cp), (l = t(n, r)));
    } while (ha);
    return l;
  }
  function Mb() {
    var e = L.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? yo(t) : t),
      (e = e.useState()[0]),
      (Ae !== null ? Ae.memoizedState : null) !== e && (pe.flags |= 1024),
      t
    );
  }
  function cu() {
    var e = Wl !== 0;
    return ((Wl = 0), e);
  }
  function du(e, t, n) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
  }
  function fu(e) {
    if (ql) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      ql = !1;
    }
    ((Sn = 0), (nt = Ae = pe = null), (ha = !1), (vo = Wl = 0), (ma = null));
  }
  function vt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (nt === null ? (pe.memoizedState = nt = e) : (nt = nt.next = e), nt);
  }
  function Ze() {
    if (Ae === null) {
      var e = pe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ae.next;
    var t = nt === null ? pe.memoizedState : nt.next;
    if (t !== null) ((nt = t), (Ae = e));
    else {
      if (e === null)
        throw pe.alternate === null ? Error(s(467)) : Error(s(310));
      ((Ae = e),
        (e = {
          memoizedState: Ae.memoizedState,
          baseState: Ae.baseState,
          baseQueue: Ae.baseQueue,
          queue: Ae.queue,
          next: null,
        }),
        nt === null ? (pe.memoizedState = nt = e) : (nt = nt.next = e));
    }
    return nt;
  }
  function Xl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function yo(e) {
    var t = vo;
    return (
      (vo += 1),
      ma === null && (ma = []),
      (e = Af(ma, e, t)),
      (t = pe),
      (nt === null ? t.memoizedState : nt.next) === null &&
        ((t = t.alternate),
        (L.H = t === null || t.memoizedState === null ? jp : Nu)),
      e
    );
  }
  function Gl(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return yo(e);
      if (e.$$typeof === Y) return ht(e);
    }
    throw Error(s(438, String(e)));
  }
  function pu(e) {
    var t = null,
      n = pe.updateQueue;
    if ((n !== null && (t = n.memoCache), t == null)) {
      var r = pe.alternate;
      r !== null &&
        ((r = r.updateQueue),
        r !== null &&
          ((r = r.memoCache),
          r != null &&
            (t = {
              data: r.data.map(function (o) {
                return o.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      n === null && ((n = Xl()), (pe.updateQueue = n)),
      (n.memoCache = t),
      (n = t.data[t.index]),
      n === void 0)
    )
      for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Z;
    return (t.index++, n);
  }
  function Nn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Kl(e) {
    var t = Ze();
    return hu(t, Ae, e);
  }
  function hu(e, t, n) {
    var r = e.queue;
    if (r === null) throw Error(s(311));
    r.lastRenderedReducer = n;
    var o = e.baseQueue,
      l = r.pending;
    if (l !== null) {
      if (o !== null) {
        var d = o.next;
        ((o.next = l.next), (l.next = d));
      }
      ((t.baseQueue = o = l), (r.pending = null));
    }
    if (((l = e.baseState), o === null)) e.memoizedState = l;
    else {
      t = o.next;
      var g = (d = null),
        v = null,
        j = t,
        T = !1;
      do {
        var I = j.lane & -536870913;
        if (I !== j.lane ? (ye & I) === I : (Sn & I) === I) {
          var M = j.revertLane;
          if (M === 0)
            (v !== null &&
              (v = v.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: j.action,
                  hasEagerState: j.hasEagerState,
                  eagerState: j.eagerState,
                  next: null,
                }),
              I === ua && (T = !0));
          else if ((Sn & M) === M) {
            ((j = j.next), M === ua && (T = !0));
            continue;
          } else
            ((I = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null,
            }),
              v === null ? ((g = v = I), (d = l)) : (v = v.next = I),
              (pe.lanes |= M),
              (tr |= M));
          ((I = j.action),
            Lr && n(l, I),
            (l = j.hasEagerState ? j.eagerState : n(l, I)));
        } else
          ((M = {
            lane: I,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null,
          }),
            v === null ? ((g = v = M), (d = l)) : (v = v.next = M),
            (pe.lanes |= I),
            (tr |= I));
        j = j.next;
      } while (j !== null && j !== t);
      if (
        (v === null ? (d = l) : (v.next = g),
        !Rt(l, e.memoizedState) && ((rt = !0), T && ((n = ca), n !== null)))
      )
        throw n;
      ((e.memoizedState = l),
        (e.baseState = d),
        (e.baseQueue = v),
        (r.lastRenderedState = l));
    }
    return (o === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
  }
  function mu(e) {
    var t = Ze(),
      n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      o = n.pending,
      l = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var d = (o = o.next);
      do ((l = e(l, d.action)), (d = d.next));
      while (d !== o);
      (Rt(l, t.memoizedState) || (rt = !0),
        (t.memoizedState = l),
        t.baseQueue === null && (t.baseState = l),
        (n.lastRenderedState = l));
    }
    return [l, r];
  }
  function qf(e, t, n) {
    var r = pe,
      o = Ze(),
      l = ke;
    if (l) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var d = !Rt((Ae || o).memoizedState, n);
    if (
      (d && ((o.memoizedState = n), (rt = !0)),
      (o = o.queue),
      xu(Gf.bind(null, r, o, e), [e]),
      o.getSnapshot !== t || d || (nt !== null && nt.memoizedState.tag & 1))
    ) {
      if (
        ((r.flags |= 2048),
        ga(9, { destroy: void 0 }, Xf.bind(null, r, o, n, t), null),
        _e === null)
      )
        throw Error(s(349));
      l || (Sn & 127) !== 0 || Wf(r, t, n);
    }
    return n;
  }
  function Wf(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = pe.updateQueue),
      t === null
        ? ((t = Xl()), (pe.updateQueue = t), (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function Xf(e, t, n, r) {
    ((t.value = n), (t.getSnapshot = r), Kf(t) && Qf(e));
  }
  function Gf(e, t, n) {
    return n(function () {
      Kf(t) && Qf(e);
    });
  }
  function Kf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Rt(e, n);
    } catch {
      return !0;
    }
  }
  function Qf(e) {
    var t = kr(e, 2);
    t !== null && Et(t, e, 2);
  }
  function gu(e) {
    var t = vt();
    if (typeof e == "function") {
      var n = e;
      if (((e = n()), Lr)) {
        Bn(!0);
        try {
          n();
        } finally {
          Bn(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Nn,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Yf(e, t, n, r) {
    return ((e.baseState = n), hu(e, Ae, typeof r == "function" ? r : Nn));
  }
  function Eb(e, t, n, r, o) {
    if (Jl(e)) throw Error(s(485));
    if (((e = t.action), e !== null)) {
      var l = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (d) {
          l.listeners.push(d);
        },
      };
      (L.T !== null ? n(!0) : (l.isTransition = !1),
        r(l),
        (n = t.pending),
        n === null
          ? ((l.next = t.pending = l), Jf(t, l))
          : ((l.next = n.next), (t.pending = n.next = l)));
    }
  }
  function Jf(e, t) {
    var n = t.action,
      r = t.payload,
      o = e.state;
    if (t.isTransition) {
      var l = L.T,
        d = {};
      L.T = d;
      try {
        var g = n(o, r),
          v = L.S;
        (v !== null && v(d, g), Zf(e, t, g));
      } catch (j) {
        bu(e, t, j);
      } finally {
        (l !== null && d.types !== null && (l.types = d.types), (L.T = l));
      }
    } else
      try {
        ((l = n(o, r)), Zf(e, t, l));
      } catch (j) {
        bu(e, t, j);
      }
  }
  function Zf(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (r) {
            ep(e, t, r);
          },
          function (r) {
            return bu(e, t, r);
          },
        )
      : ep(e, t, n);
  }
  function ep(e, t, n) {
    ((t.status = "fulfilled"),
      (t.value = n),
      tp(t),
      (e.state = n),
      (t = e.pending),
      t !== null &&
        ((n = t.next),
        n === t ? (e.pending = null) : ((n = n.next), (t.next = n), Jf(e, n))));
  }
  function bu(e, t, n) {
    var r = e.pending;
    if (((e.pending = null), r !== null)) {
      r = r.next;
      do ((t.status = "rejected"), (t.reason = n), tp(t), (t = t.next));
      while (t !== r);
    }
    e.action = null;
  }
  function tp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function np(e, t) {
    return t;
  }
  function rp(e, t) {
    if (ke) {
      var n = _e.formState;
      if (n !== null) {
        e: {
          var r = pe;
          if (ke) {
            if (Be) {
              t: {
                for (var o = Be, l = Wt; o.nodeType !== 8;) {
                  if (!l) {
                    o = null;
                    break t;
                  }
                  if (((o = Xt(o.nextSibling)), o === null)) {
                    o = null;
                    break t;
                  }
                }
                ((l = o.data), (o = l === "F!" || l === "F" ? o : null));
              }
              if (o) {
                ((Be = Xt(o.nextSibling)), (r = o.data === "F!"));
                break e;
              }
            }
            Wn(r);
          }
          r = !1;
        }
        r && (t = n[0]);
      }
    }
    return (
      (n = vt()),
      (n.memoizedState = n.baseState = t),
      (r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: np,
        lastRenderedState: t,
      }),
      (n.queue = r),
      (n = kp.bind(null, pe, r)),
      (r.dispatch = n),
      (r = gu(!1)),
      (l = Su.bind(null, pe, !1, r.queue)),
      (r = vt()),
      (o = { state: t, dispatch: null, action: e, pending: null }),
      (r.queue = o),
      (n = Eb.bind(null, pe, o, l, n)),
      (o.dispatch = n),
      (r.memoizedState = e),
      [t, n, !1]
    );
  }
  function ap(e) {
    var t = Ze();
    return op(t, Ae, e);
  }
  function op(e, t, n) {
    if (
      ((t = hu(e, t, np)[0]),
      (e = Kl(Nn)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var r = yo(t);
      } catch (d) {
        throw d === da ? Fl : d;
      }
    else r = t;
    t = Ze();
    var o = t.queue,
      l = o.dispatch;
    return (
      n !== t.memoizedState &&
        ((pe.flags |= 2048),
        ga(9, { destroy: void 0 }, Pb.bind(null, o, n), null)),
      [r, l, e]
    );
  }
  function Pb(e, t) {
    e.action = t;
  }
  function lp(e) {
    var t = Ze(),
      n = Ae;
    if (n !== null) return op(t, n, e);
    (Ze(), (t = t.memoizedState), (n = Ze()));
    var r = n.queue.dispatch;
    return ((n.memoizedState = e), [t, r, !1]);
  }
  function ga(e, t, n, r) {
    return (
      (e = { tag: e, create: n, deps: r, inst: t, next: null }),
      (t = pe.updateQueue),
      t === null && ((t = Xl()), (pe.updateQueue = t)),
      (n = t.lastEffect),
      n === null
        ? (t.lastEffect = e.next = e)
        : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
      e
    );
  }
  function ip() {
    return Ze().memoizedState;
  }
  function Ql(e, t, n, r) {
    var o = vt();
    ((pe.flags |= e),
      (o.memoizedState = ga(
        1 | t,
        { destroy: void 0 },
        n,
        r === void 0 ? null : r,
      )));
  }
  function Yl(e, t, n, r) {
    var o = Ze();
    r = r === void 0 ? null : r;
    var l = o.memoizedState.inst;
    Ae !== null && r !== null && su(r, Ae.memoizedState.deps)
      ? (o.memoizedState = ga(t, l, n, r))
      : ((pe.flags |= e), (o.memoizedState = ga(1 | t, l, n, r)));
  }
  function sp(e, t) {
    Ql(8390656, 8, e, t);
  }
  function xu(e, t) {
    Yl(2048, 8, e, t);
  }
  function zb(e) {
    pe.flags |= 4;
    var t = pe.updateQueue;
    if (t === null) ((t = Xl()), (pe.updateQueue = t), (t.events = [e]));
    else {
      var n = t.events;
      n === null ? (t.events = [e]) : n.push(e);
    }
  }
  function up(e) {
    var t = Ze().memoizedState;
    return (
      zb({ ref: t, nextImpl: e }),
      function () {
        if ((Pe & 2) !== 0) throw Error(s(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function cp(e, t) {
    return Yl(4, 2, e, t);
  }
  function dp(e, t) {
    return Yl(4, 4, e, t);
  }
  function fp(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function () {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function pp(e, t, n) {
    ((n = n != null ? n.concat([e]) : null), Yl(4, 4, fp.bind(null, t, e), n));
  }
  function vu() {}
  function hp(e, t) {
    var n = Ze();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return t !== null && su(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
  }
  function mp(e, t) {
    var n = Ze();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    if (t !== null && su(t, r[1])) return r[0];
    if (((r = e()), Lr)) {
      Bn(!0);
      try {
        e();
      } finally {
        Bn(!1);
      }
    }
    return ((n.memoizedState = [r, t]), r);
  }
  function yu(e, t, n) {
    return n === void 0 || ((Sn & 1073741824) !== 0 && (ye & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = n), (e = gh()), (pe.lanes |= e), (tr |= e), n);
  }
  function gp(e, t, n, r) {
    return Rt(n, t)
      ? n
      : pa.current !== null
        ? ((e = yu(e, n, r)), Rt(e, t) || (rt = !0), e)
        : (Sn & 42) === 0 || ((Sn & 1073741824) !== 0 && (ye & 261930) === 0)
          ? ((rt = !0), (e.memoizedState = n))
          : ((e = gh()), (pe.lanes |= e), (tr |= e), t);
  }
  function bp(e, t, n, r, o) {
    var l = B.p;
    B.p = l !== 0 && 8 > l ? l : 8;
    var d = L.T,
      g = {};
    ((L.T = g), Su(e, !1, t, n));
    try {
      var v = o(),
        j = L.S;
      if (
        (j !== null && j(g, v),
        v !== null && typeof v == "object" && typeof v.then == "function")
      ) {
        var T = jb(v, r);
        wo(e, t, T, Ft(e));
      } else wo(e, t, r, Ft(e));
    } catch (I) {
      wo(e, t, { then: function () {}, status: "rejected", reason: I }, Ft());
    } finally {
      ((B.p = l),
        d !== null && g.types !== null && (d.types = g.types),
        (L.T = d));
    }
  }
  function Lb() {}
  function wu(e, t, n, r) {
    if (e.tag !== 5) throw Error(s(476));
    var o = xp(e).queue;
    bp(
      e,
      o,
      t,
      ee,
      n === null
        ? Lb
        : function () {
            return (vp(e), n(r));
          },
    );
  }
  function xp(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Nn,
        lastRenderedState: ee,
      },
      next: null,
    };
    var n = {};
    return (
      (t.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Nn,
          lastRenderedState: n,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function vp(e) {
    var t = xp(e);
    (t.next === null && (t = e.alternate.memoizedState),
      wo(e, t.next.queue, {}, Ft()));
  }
  function ku() {
    return ht(_o);
  }
  function yp() {
    return Ze().memoizedState;
  }
  function wp() {
    return Ze().memoizedState;
  }
  function Tb(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Ft();
          e = Kn(n);
          var r = Qn(t, e, n);
          (r !== null && (Et(r, t, n), go(r, t, n)),
            (t = { cache: Ys() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Rb(e, t, n) {
    var r = Ft();
    ((n = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Jl(e)
        ? Sp(t, n)
        : ((n = Ds(e, t, n, r)), n !== null && (Et(n, e, r), Np(n, t, r))));
  }
  function kp(e, t, n) {
    var r = Ft();
    wo(e, t, n, r);
  }
  function wo(e, t, n, r) {
    var o = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Jl(e)) Sp(t, o);
    else {
      var l = e.alternate;
      if (
        e.lanes === 0 &&
        (l === null || l.lanes === 0) &&
        ((l = t.lastRenderedReducer), l !== null)
      )
        try {
          var d = t.lastRenderedState,
            g = l(d, n);
          if (((o.hasEagerState = !0), (o.eagerState = g), Rt(g, d)))
            return (Tl(e, t, o, 0), _e === null && Ll(), !1);
        } catch {}
      if (((n = Ds(e, t, o, r)), n !== null))
        return (Et(n, e, r), Np(n, t, r), !0);
    }
    return !1;
  }
  function Su(e, t, n, r) {
    if (
      ((r = {
        lane: 2,
        revertLane: tc(),
        gesture: null,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Jl(e))
    ) {
      if (t) throw Error(s(479));
    } else ((t = Ds(e, n, r, 2)), t !== null && Et(t, e, 2));
  }
  function Jl(e) {
    var t = e.alternate;
    return e === pe || (t !== null && t === pe);
  }
  function Sp(e, t) {
    ha = ql = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function Np(e, t, n) {
    if ((n & 4194048) !== 0) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ed(e, n));
    }
  }
  var ko = {
    readContext: ht,
    use: Gl,
    useCallback: Ge,
    useContext: Ge,
    useEffect: Ge,
    useImperativeHandle: Ge,
    useLayoutEffect: Ge,
    useInsertionEffect: Ge,
    useMemo: Ge,
    useReducer: Ge,
    useRef: Ge,
    useState: Ge,
    useDebugValue: Ge,
    useDeferredValue: Ge,
    useTransition: Ge,
    useSyncExternalStore: Ge,
    useId: Ge,
    useHostTransitionStatus: Ge,
    useFormState: Ge,
    useActionState: Ge,
    useOptimistic: Ge,
    useMemoCache: Ge,
    useCacheRefresh: Ge,
  };
  ko.useEffectEvent = Ge;
  var jp = {
      readContext: ht,
      use: Gl,
      useCallback: function (e, t) {
        return ((vt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: ht,
      useEffect: sp,
      useImperativeHandle: function (e, t, n) {
        ((n = n != null ? n.concat([e]) : null),
          Ql(4194308, 4, fp.bind(null, t, e), n));
      },
      useLayoutEffect: function (e, t) {
        return Ql(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Ql(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = vt();
        t = t === void 0 ? null : t;
        var r = e();
        if (Lr) {
          Bn(!0);
          try {
            e();
          } finally {
            Bn(!1);
          }
        }
        return ((n.memoizedState = [r, t]), r);
      },
      useReducer: function (e, t, n) {
        var r = vt();
        if (n !== void 0) {
          var o = n(t);
          if (Lr) {
            Bn(!0);
            try {
              n(t);
            } finally {
              Bn(!1);
            }
          }
        } else o = t;
        return (
          (r.memoizedState = r.baseState = o),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: o,
          }),
          (r.queue = e),
          (e = e.dispatch = Rb.bind(null, pe, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = vt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = gu(e);
        var t = e.queue,
          n = kp.bind(null, pe, t);
        return ((t.dispatch = n), [e.memoizedState, n]);
      },
      useDebugValue: vu,
      useDeferredValue: function (e, t) {
        var n = vt();
        return yu(n, e, t);
      },
      useTransition: function () {
        var e = gu(!1);
        return (
          (e = bp.bind(null, pe, e.queue, !0, !1)),
          (vt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, n) {
        var r = pe,
          o = vt();
        if (ke) {
          if (n === void 0) throw Error(s(407));
          n = n();
        } else {
          if (((n = t()), _e === null)) throw Error(s(349));
          (ye & 127) !== 0 || Wf(r, t, n);
        }
        o.memoizedState = n;
        var l = { value: n, getSnapshot: t };
        return (
          (o.queue = l),
          sp(Gf.bind(null, r, l, e), [e]),
          (r.flags |= 2048),
          ga(9, { destroy: void 0 }, Xf.bind(null, r, l, n, t), null),
          n
        );
      },
      useId: function () {
        var e = vt(),
          t = _e.identifierPrefix;
        if (ke) {
          var n = un,
            r = sn;
          ((n = (r & ~(1 << (32 - Tt(r) - 1))).toString(32) + n),
            (t = "_" + t + "R_" + n),
            (n = Wl++),
            0 < n && (t += "H" + n.toString(32)),
            (t += "_"));
        } else ((n = Cb++), (t = "_" + t + "r_" + n.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: ku,
      useFormState: rp,
      useActionState: rp,
      useOptimistic: function (e) {
        var t = vt();
        t.memoizedState = t.baseState = e;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = n),
          (t = Su.bind(null, pe, !0, n)),
          (n.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: pu,
      useCacheRefresh: function () {
        return (vt().memoizedState = Tb.bind(null, pe));
      },
      useEffectEvent: function (e) {
        var t = vt(),
          n = { impl: e };
        return (
          (t.memoizedState = n),
          function () {
            if ((Pe & 2) !== 0) throw Error(s(440));
            return n.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Nu = {
      readContext: ht,
      use: Gl,
      useCallback: hp,
      useContext: ht,
      useEffect: xu,
      useImperativeHandle: pp,
      useInsertionEffect: cp,
      useLayoutEffect: dp,
      useMemo: mp,
      useReducer: Kl,
      useRef: ip,
      useState: function () {
        return Kl(Nn);
      },
      useDebugValue: vu,
      useDeferredValue: function (e, t) {
        var n = Ze();
        return gp(n, Ae.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Kl(Nn)[0],
          t = Ze().memoizedState;
        return [typeof e == "boolean" ? e : yo(e), t];
      },
      useSyncExternalStore: qf,
      useId: yp,
      useHostTransitionStatus: ku,
      useFormState: ap,
      useActionState: ap,
      useOptimistic: function (e, t) {
        var n = Ze();
        return Yf(n, Ae, e, t);
      },
      useMemoCache: pu,
      useCacheRefresh: wp,
    };
  Nu.useEffectEvent = up;
  var Cp = {
    readContext: ht,
    use: Gl,
    useCallback: hp,
    useContext: ht,
    useEffect: xu,
    useImperativeHandle: pp,
    useInsertionEffect: cp,
    useLayoutEffect: dp,
    useMemo: mp,
    useReducer: mu,
    useRef: ip,
    useState: function () {
      return mu(Nn);
    },
    useDebugValue: vu,
    useDeferredValue: function (e, t) {
      var n = Ze();
      return Ae === null ? yu(n, e, t) : gp(n, Ae.memoizedState, e, t);
    },
    useTransition: function () {
      var e = mu(Nn)[0],
        t = Ze().memoizedState;
      return [typeof e == "boolean" ? e : yo(e), t];
    },
    useSyncExternalStore: qf,
    useId: yp,
    useHostTransitionStatus: ku,
    useFormState: lp,
    useActionState: lp,
    useOptimistic: function (e, t) {
      var n = Ze();
      return Ae !== null
        ? Yf(n, Ae, e, t)
        : ((n.baseState = e), [e, n.queue.dispatch]);
    },
    useMemoCache: pu,
    useCacheRefresh: wp,
  };
  Cp.useEffectEvent = up;
  function ju(e, t, n, r) {
    ((t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : C({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var Cu = {
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = Ft(),
        o = Kn(r);
      ((o.payload = t),
        n != null && (o.callback = n),
        (t = Qn(e, o, r)),
        t !== null && (Et(t, e, r), go(t, e, r)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = Ft(),
        o = Kn(r);
      ((o.tag = 1),
        (o.payload = t),
        n != null && (o.callback = n),
        (t = Qn(e, o, r)),
        t !== null && (Et(t, e, r), go(t, e, r)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Ft(),
        r = Kn(n);
      ((r.tag = 2),
        t != null && (r.callback = t),
        (t = Qn(e, r, n)),
        t !== null && (Et(t, e, n), go(t, e, n)));
    },
  };
  function Mp(e, t, n, r, o, l, d) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, l, d)
        : t.prototype && t.prototype.isPureReactComponent
          ? !io(n, r) || !io(o, l)
          : !0
    );
  }
  function Ep(e, t, n, r) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Cu.enqueueReplaceState(t, t.state, null));
  }
  function Tr(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var r in t) r !== "ref" && (n[r] = t[r]);
    }
    if ((e = e.defaultProps)) {
      n === t && (n = C({}, n));
      for (var o in e) n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function Pp(e) {
    zl(e);
  }
  function zp(e) {
    console.error(e);
  }
  function Lp(e) {
    zl(e);
  }
  function Zl(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function Tp(e, t, n) {
    try {
      var r = e.onCaughtError;
      r(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (o) {
      setTimeout(function () {
        throw o;
      });
    }
  }
  function Mu(e, t, n) {
    return (
      (n = Kn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        Zl(e, t);
      }),
      n
    );
  }
  function Rp(e) {
    return ((e = Kn(e)), (e.tag = 3), e);
  }
  function Ap(e, t, n, r) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var l = r.value;
      ((e.payload = function () {
        return o(l);
      }),
        (e.callback = function () {
          Tp(t, n, r);
        }));
    }
    var d = n.stateNode;
    d !== null &&
      typeof d.componentDidCatch == "function" &&
      (e.callback = function () {
        (Tp(t, n, r),
          typeof o != "function" &&
            (nr === null ? (nr = new Set([this])) : nr.add(this)));
        var g = r.stack;
        this.componentDidCatch(r.value, {
          componentStack: g !== null ? g : "",
        });
      });
  }
  function Ab(e, t, n, r, o) {
    if (
      ((n.flags |= 32768),
      r !== null && typeof r == "object" && typeof r.then == "function")
    ) {
      if (
        ((t = n.alternate),
        t !== null && sa(t, n, o, !0),
        (n = It.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
            return (
              en === null ? di() : n.alternate === null && Ke === 0 && (Ke = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = o),
              r === Dl
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                  Ju(e, r, o)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              r === Dl
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([r]),
                      }),
                      (n.updateQueue = t))
                    : ((n = t.retryQueue),
                      n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                  Ju(e, r, o)),
              !1
            );
        }
        throw Error(s(435, n.tag));
      }
      return (Ju(e, r, o), di(), !1);
    }
    if (ke)
      return (
        (t = It.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = o),
            r !== Ws && ((e = Error(s(422), { cause: r })), co(Vt(e, n))))
          : (r !== Ws && ((t = Error(s(423), { cause: r })), co(Vt(t, n))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (o &= -o),
            (e.lanes |= o),
            (r = Vt(r, n)),
            (o = Mu(e.stateNode, r, o)),
            ru(e, o),
            Ke !== 4 && (Ke = 2)),
        !1
      );
    var l = Error(s(520), { cause: r });
    if (
      ((l = Vt(l, n)),
      zo === null ? (zo = [l]) : zo.push(l),
      Ke !== 4 && (Ke = 2),
      t === null)
    )
      return !0;
    ((r = Vt(r, n)), (n = t));
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (e = o & -o),
            (n.lanes |= e),
            (e = Mu(n.stateNode, r, e)),
            ru(n, e),
            !1
          );
        case 1:
          if (
            ((t = n.type),
            (l = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (l !== null &&
                  typeof l.componentDidCatch == "function" &&
                  (nr === null || !nr.has(l)))))
          )
            return (
              (n.flags |= 65536),
              (o &= -o),
              (n.lanes |= o),
              (o = Rp(o)),
              Ap(o, e, n, r),
              ru(n, o),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Eu = Error(s(461)),
    rt = !1;
  function mt(e, t, n, r) {
    t.child = e === null ? _f(t, null, n, r) : zr(t, e.child, n, r);
  }
  function Ip(e, t, n, r, o) {
    n = n.render;
    var l = t.ref;
    if ("ref" in r) {
      var d = {};
      for (var g in r) g !== "ref" && (d[g] = r[g]);
    } else d = r;
    return (
      Cr(t),
      (r = uu(e, t, n, d, l, o)),
      (g = cu()),
      e !== null && !rt
        ? (du(e, t, o), jn(e, t, o))
        : (ke && g && Us(t), (t.flags |= 1), mt(e, t, r, o), t.child)
    );
  }
  function $p(e, t, n, r, o) {
    if (e === null) {
      var l = n.type;
      return typeof l == "function" &&
        !Bs(l) &&
        l.defaultProps === void 0 &&
        n.compare === null
        ? ((t.tag = 15), (t.type = l), Op(e, t, l, r, o))
        : ((e = Al(n.type, null, r, t, t.mode, o)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((l = e.child), !$u(e, o))) {
      var d = l.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : io), n(d, r) && e.ref === t.ref)
      )
        return jn(e, t, o);
    }
    return (
      (t.flags |= 1),
      (e = vn(l, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Op(e, t, n, r, o) {
    if (e !== null) {
      var l = e.memoizedProps;
      if (io(l, r) && e.ref === t.ref)
        if (((rt = !1), (t.pendingProps = r = l), $u(e, o)))
          (e.flags & 131072) !== 0 && (rt = !0);
        else return ((t.lanes = e.lanes), jn(e, t, o));
    }
    return Pu(e, t, n, r, o);
  }
  function _p(e, t, n, r) {
    var o = r.children,
      l = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      r.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((l = l !== null ? l.baseLanes | n : n), e !== null)) {
          for (r = t.child = e.child, o = 0; r !== null;)
            ((o = o | r.lanes | r.childLanes), (r = r.sibling));
          r = o & ~l;
        } else ((r = 0), (t.child = null));
        return Fp(e, t, l, n, r);
      }
      if ((n & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && _l(t, l !== null ? l.cachePool : null),
          l !== null ? Bf(t, l) : ou(),
          Hf(t));
      else
        return (
          (r = t.lanes = 536870912),
          Fp(e, t, l !== null ? l.baseLanes | n : n, n, r)
        );
    } else
      l !== null
        ? (_l(t, l.cachePool), Bf(t, l), Jn(), (t.memoizedState = null))
        : (e !== null && _l(t, null), ou(), Jn());
    return (mt(e, t, o, n), t.child);
  }
  function So(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function Fp(e, t, n, r, o) {
    var l = Zs();
    return (
      (l = l === null ? null : { parent: tt._currentValue, pool: l }),
      (t.memoizedState = { baseLanes: n, cachePool: l }),
      e !== null && _l(t, null),
      ou(),
      Hf(t),
      e !== null && sa(e, t, r, !0),
      (t.childLanes = o),
      null
    );
  }
  function ei(e, t) {
    return (
      (t = ni({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Dp(e, t, n) {
    return (
      zr(t, e.child, null, n),
      (e = ei(t, t.pendingProps)),
      (e.flags |= 2),
      $t(t),
      (t.memoizedState = null),
      e
    );
  }
  function Ib(e, t, n) {
    var r = t.pendingProps,
      o = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (ke) {
        if (r.mode === "hidden")
          return ((e = ei(t, r)), (t.lanes = 536870912), So(null, e));
        if (
          (iu(t),
          (e = Be)
            ? ((e = Jh(e, Wt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Un !== null ? { id: sn, overflow: un } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = Sf(e)),
                (n.return = t),
                (t.child = n),
                (pt = t),
                (Be = null)))
            : (e = null),
          e === null)
        )
          throw Wn(t);
        return ((t.lanes = 536870912), null);
      }
      return ei(t, r);
    }
    var l = e.memoizedState;
    if (l !== null) {
      var d = l.dehydrated;
      if ((iu(t), o))
        if (t.flags & 256) ((t.flags &= -257), (t = Dp(e, t, n)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(s(558));
      else if (
        (rt || sa(e, t, n, !1), (o = (n & e.childLanes) !== 0), rt || o)
      ) {
        if (
          ((r = _e),
          r !== null && ((d = Pd(r, n)), d !== 0 && d !== l.retryLane))
        )
          throw ((l.retryLane = d), kr(e, d), Et(r, e, d), Eu);
        (di(), (t = Dp(e, t, n)));
      } else
        ((e = l.treeContext),
          (Be = Xt(d.nextSibling)),
          (pt = t),
          (ke = !0),
          (qn = null),
          (Wt = !1),
          e !== null && Cf(t, e),
          (t = ei(t, r)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = vn(e.child, { mode: r.mode, children: r.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function ti(e, t) {
    var n = t.ref;
    if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Pu(e, t, n, r, o) {
    return (
      Cr(t),
      (n = uu(e, t, n, r, void 0, o)),
      (r = cu()),
      e !== null && !rt
        ? (du(e, t, o), jn(e, t, o))
        : (ke && r && Us(t), (t.flags |= 1), mt(e, t, n, o), t.child)
    );
  }
  function Bp(e, t, n, r, o, l) {
    return (
      Cr(t),
      (t.updateQueue = null),
      (n = Uf(t, r, n, o)),
      Vf(e),
      (r = cu()),
      e !== null && !rt
        ? (du(e, t, l), jn(e, t, l))
        : (ke && r && Us(t), (t.flags |= 1), mt(e, t, n, l), t.child)
    );
  }
  function Hp(e, t, n, r, o) {
    if ((Cr(t), t.stateNode === null)) {
      var l = aa,
        d = n.contextType;
      (typeof d == "object" && d !== null && (l = ht(d)),
        (l = new n(r, l)),
        (t.memoizedState =
          l.state !== null && l.state !== void 0 ? l.state : null),
        (l.updater = Cu),
        (t.stateNode = l),
        (l._reactInternals = t),
        (l = t.stateNode),
        (l.props = r),
        (l.state = t.memoizedState),
        (l.refs = {}),
        tu(t),
        (d = n.contextType),
        (l.context = typeof d == "object" && d !== null ? ht(d) : aa),
        (l.state = t.memoizedState),
        (d = n.getDerivedStateFromProps),
        typeof d == "function" && (ju(t, n, d, r), (l.state = t.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function" ||
          (typeof l.UNSAFE_componentWillMount != "function" &&
            typeof l.componentWillMount != "function") ||
          ((d = l.state),
          typeof l.componentWillMount == "function" && l.componentWillMount(),
          typeof l.UNSAFE_componentWillMount == "function" &&
            l.UNSAFE_componentWillMount(),
          d !== l.state && Cu.enqueueReplaceState(l, l.state, null),
          xo(t, r, l, o),
          bo(),
          (l.state = t.memoizedState)),
        typeof l.componentDidMount == "function" && (t.flags |= 4194308),
        (r = !0));
    } else if (e === null) {
      l = t.stateNode;
      var g = t.memoizedProps,
        v = Tr(n, g);
      l.props = v;
      var j = l.context,
        T = n.contextType;
      ((d = aa), typeof T == "object" && T !== null && (d = ht(T)));
      var I = n.getDerivedStateFromProps;
      ((T =
        typeof I == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function"),
        (g = t.pendingProps !== g),
        T ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((g || j !== d) && Ep(t, l, r, d)),
        (Gn = !1));
      var M = t.memoizedState;
      ((l.state = M),
        xo(t, r, l, o),
        bo(),
        (j = t.memoizedState),
        g || M !== j || Gn
          ? (typeof I == "function" && (ju(t, n, I, r), (j = t.memoizedState)),
            (v = Gn || Mp(t, n, v, r, M, j, d))
              ? (T ||
                  (typeof l.UNSAFE_componentWillMount != "function" &&
                    typeof l.componentWillMount != "function") ||
                  (typeof l.componentWillMount == "function" &&
                    l.componentWillMount(),
                  typeof l.UNSAFE_componentWillMount == "function" &&
                    l.UNSAFE_componentWillMount()),
                typeof l.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof l.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = j)),
            (l.props = r),
            (l.state = j),
            (l.context = d),
            (r = v))
          : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1)));
    } else {
      ((l = t.stateNode),
        nu(e, t),
        (d = t.memoizedProps),
        (T = Tr(n, d)),
        (l.props = T),
        (I = t.pendingProps),
        (M = l.context),
        (j = n.contextType),
        (v = aa),
        typeof j == "object" && j !== null && (v = ht(j)),
        (g = n.getDerivedStateFromProps),
        (j =
          typeof g == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function") ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((d !== I || M !== v) && Ep(t, l, r, v)),
        (Gn = !1),
        (M = t.memoizedState),
        (l.state = M),
        xo(t, r, l, o),
        bo());
      var P = t.memoizedState;
      d !== I ||
      M !== P ||
      Gn ||
      (e !== null && e.dependencies !== null && $l(e.dependencies))
        ? (typeof g == "function" && (ju(t, n, g, r), (P = t.memoizedState)),
          (T =
            Gn ||
            Mp(t, n, T, r, M, P, v) ||
            (e !== null && e.dependencies !== null && $l(e.dependencies)))
            ? (j ||
                (typeof l.UNSAFE_componentWillUpdate != "function" &&
                  typeof l.componentWillUpdate != "function") ||
                (typeof l.componentWillUpdate == "function" &&
                  l.componentWillUpdate(r, P, v),
                typeof l.UNSAFE_componentWillUpdate == "function" &&
                  l.UNSAFE_componentWillUpdate(r, P, v)),
              typeof l.componentDidUpdate == "function" && (t.flags |= 4),
              typeof l.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof l.componentDidUpdate != "function" ||
                (d === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 4),
              typeof l.getSnapshotBeforeUpdate != "function" ||
                (d === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = P)),
          (l.props = r),
          (l.state = P),
          (l.context = v),
          (r = T))
        : (typeof l.componentDidUpdate != "function" ||
            (d === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 4),
          typeof l.getSnapshotBeforeUpdate != "function" ||
            (d === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return (
      (l = r),
      ti(e, t),
      (r = (t.flags & 128) !== 0),
      l || r
        ? ((l = t.stateNode),
          (n =
            r && typeof n.getDerivedStateFromError != "function"
              ? null
              : l.render()),
          (t.flags |= 1),
          e !== null && r
            ? ((t.child = zr(t, e.child, null, o)),
              (t.child = zr(t, null, n, o)))
            : mt(e, t, n, o),
          (t.memoizedState = l.state),
          (e = t.child))
        : (e = jn(e, t, o)),
      e
    );
  }
  function Vp(e, t, n, r) {
    return (Nr(), (t.flags |= 256), mt(e, t, n, r), t.child);
  }
  var zu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Lu(e) {
    return { baseLanes: e, cachePool: Tf() };
  }
  function Tu(e, t, n) {
    return ((e = e !== null ? e.childLanes & ~n : 0), t && (e |= _t), e);
  }
  function Up(e, t, n) {
    var r = t.pendingProps,
      o = !1,
      l = (t.flags & 128) !== 0,
      d;
    if (
      ((d = l) ||
        (d =
          e !== null && e.memoizedState === null ? !1 : (Je.current & 2) !== 0),
      d && ((o = !0), (t.flags &= -129)),
      (d = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (ke) {
        if (
          (o ? Yn(t) : Jn(),
          (e = Be)
            ? ((e = Jh(e, Wt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Un !== null ? { id: sn, overflow: un } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = Sf(e)),
                (n.return = t),
                (t.child = n),
                (pt = t),
                (Be = null)))
            : (e = null),
          e === null)
        )
          throw Wn(t);
        return (hc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var g = r.children;
      return (
        (r = r.fallback),
        o
          ? (Jn(),
            (o = t.mode),
            (g = ni({ mode: "hidden", children: g }, o)),
            (r = Sr(r, o, n, null)),
            (g.return = t),
            (r.return = t),
            (g.sibling = r),
            (t.child = g),
            (r = t.child),
            (r.memoizedState = Lu(n)),
            (r.childLanes = Tu(e, d, n)),
            (t.memoizedState = zu),
            So(null, r))
          : (Yn(t), Ru(t, g))
      );
    }
    var v = e.memoizedState;
    if (v !== null && ((g = v.dehydrated), g !== null)) {
      if (l)
        t.flags & 256
          ? (Yn(t), (t.flags &= -257), (t = Au(e, t, n)))
          : t.memoizedState !== null
            ? (Jn(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (Jn(),
              (g = r.fallback),
              (o = t.mode),
              (r = ni({ mode: "visible", children: r.children }, o)),
              (g = Sr(g, o, n, null)),
              (g.flags |= 2),
              (r.return = t),
              (g.return = t),
              (r.sibling = g),
              (t.child = r),
              zr(t, e.child, null, n),
              (r = t.child),
              (r.memoizedState = Lu(n)),
              (r.childLanes = Tu(e, d, n)),
              (t.memoizedState = zu),
              (t = So(null, r)));
      else if ((Yn(t), hc(g))) {
        if (((d = g.nextSibling && g.nextSibling.dataset), d)) var j = d.dgst;
        ((d = j),
          (r = Error(s(419))),
          (r.stack = ""),
          (r.digest = d),
          co({ value: r, source: null, stack: null }),
          (t = Au(e, t, n)));
      } else if (
        (rt || sa(e, t, n, !1), (d = (n & e.childLanes) !== 0), rt || d)
      ) {
        if (
          ((d = _e),
          d !== null && ((r = Pd(d, n)), r !== 0 && r !== v.retryLane))
        )
          throw ((v.retryLane = r), kr(e, r), Et(d, e, r), Eu);
        (pc(g) || di(), (t = Au(e, t, n)));
      } else
        pc(g)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = v.treeContext),
            (Be = Xt(g.nextSibling)),
            (pt = t),
            (ke = !0),
            (qn = null),
            (Wt = !1),
            e !== null && Cf(t, e),
            (t = Ru(t, r.children)),
            (t.flags |= 4096));
      return t;
    }
    return o
      ? (Jn(),
        (g = r.fallback),
        (o = t.mode),
        (v = e.child),
        (j = v.sibling),
        (r = vn(v, { mode: "hidden", children: r.children })),
        (r.subtreeFlags = v.subtreeFlags & 65011712),
        j !== null ? (g = vn(j, g)) : ((g = Sr(g, o, n, null)), (g.flags |= 2)),
        (g.return = t),
        (r.return = t),
        (r.sibling = g),
        (t.child = r),
        So(null, r),
        (r = t.child),
        (g = e.child.memoizedState),
        g === null
          ? (g = Lu(n))
          : ((o = g.cachePool),
            o !== null
              ? ((v = tt._currentValue),
                (o = o.parent !== v ? { parent: v, pool: v } : o))
              : (o = Tf()),
            (g = { baseLanes: g.baseLanes | n, cachePool: o })),
        (r.memoizedState = g),
        (r.childLanes = Tu(e, d, n)),
        (t.memoizedState = zu),
        So(e.child, r))
      : (Yn(t),
        (n = e.child),
        (e = n.sibling),
        (n = vn(n, { mode: "visible", children: r.children })),
        (n.return = t),
        (n.sibling = null),
        e !== null &&
          ((d = t.deletions),
          d === null ? ((t.deletions = [e]), (t.flags |= 16)) : d.push(e)),
        (t.child = n),
        (t.memoizedState = null),
        n);
  }
  function Ru(e, t) {
    return (
      (t = ni({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function ni(e, t) {
    return ((e = At(22, e, null, t)), (e.lanes = 0), e);
  }
  function Au(e, t, n) {
    return (
      zr(t, e.child, null, n),
      (e = Ru(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function qp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    (r !== null && (r.lanes |= t), Ks(e.return, t, n));
  }
  function Iu(e, t, n, r, o, l) {
    var d = e.memoizedState;
    d === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: o,
          treeForkCount: l,
        })
      : ((d.isBackwards = t),
        (d.rendering = null),
        (d.renderingStartTime = 0),
        (d.last = r),
        (d.tail = n),
        (d.tailMode = o),
        (d.treeForkCount = l));
  }
  function Wp(e, t, n) {
    var r = t.pendingProps,
      o = r.revealOrder,
      l = r.tail;
    r = r.children;
    var d = Je.current,
      g = (d & 2) !== 0;
    if (
      (g ? ((d = (d & 1) | 2), (t.flags |= 128)) : (d &= 1),
      U(Je, d),
      mt(e, t, r, n),
      (r = ke ? uo : 0),
      !g && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && qp(e, n, t);
        else if (e.tag === 19) qp(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null;)
          ((e = n.alternate),
            e !== null && Ul(e) === null && (o = n),
            (n = n.sibling));
        ((n = o),
          n === null
            ? ((o = t.child), (t.child = null))
            : ((o = n.sibling), (n.sibling = null)),
          Iu(t, !1, o, n, l, r));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null;) {
          if (((e = o.alternate), e !== null && Ul(e) === null)) {
            t.child = o;
            break;
          }
          ((e = o.sibling), (o.sibling = n), (n = o), (o = e));
        }
        Iu(t, !0, n, null, l, r);
        break;
      case "together":
        Iu(t, !1, null, null, void 0, r);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function jn(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (tr |= t.lanes),
      (n & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((sa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (
        e = t.child, n = vn(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = vn(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function $u(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && $l(e)));
  }
  function $b(e, t, n) {
    switch (t.tag) {
      case 3:
        (et(t, t.stateNode.containerInfo),
          Xn(t, tt, e.memoizedState.cache),
          Nr());
        break;
      case 27:
      case 5:
        Fn(t);
        break;
      case 4:
        et(t, t.stateNode.containerInfo);
        break;
      case 10:
        Xn(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), iu(t), null);
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null
            ? (Yn(t), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? Up(e, t, n)
              : (Yn(t), (e = jn(e, t, n)), e !== null ? e.sibling : null);
        Yn(t);
        break;
      case 19:
        var o = (e.flags & 128) !== 0;
        if (
          ((r = (n & t.childLanes) !== 0),
          r || (sa(e, t, n, !1), (r = (n & t.childLanes) !== 0)),
          o)
        ) {
          if (r) return Wp(e, t, n);
          t.flags |= 128;
        }
        if (
          ((o = t.memoizedState),
          o !== null &&
            ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
          U(Je, Je.current),
          r)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), _p(e, t, n, t.pendingProps));
      case 24:
        Xn(t, tt, e.memoizedState.cache);
    }
    return jn(e, t, n);
  }
  function Xp(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) rt = !0;
      else {
        if (!$u(e, n) && (t.flags & 128) === 0) return ((rt = !1), $b(e, t, n));
        rt = (e.flags & 131072) !== 0;
      }
    else ((rt = !1), ke && (t.flags & 1048576) !== 0 && jf(t, uo, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (((e = Er(t.elementType)), (t.type = e), typeof e == "function"))
            Bs(e)
              ? ((r = Tr(e, r)), (t.tag = 1), (t = Hp(null, t, e, r, n)))
              : ((t.tag = 0), (t = Pu(null, t, e, r, n)));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === me) {
                ((t.tag = 11), (t = Ip(null, t, e, r, n)));
                break e;
              } else if (o === O) {
                ((t.tag = 14), (t = $p(null, t, e, r, n)));
                break e;
              }
            }
            throw ((t = qe(e) || e), Error(s(306, t, "")));
          }
        }
        return t;
      case 0:
        return Pu(e, t, t.type, t.pendingProps, n);
      case 1:
        return ((r = t.type), (o = Tr(r, t.pendingProps)), Hp(e, t, r, o, n));
      case 3:
        e: {
          if ((et(t, t.stateNode.containerInfo), e === null))
            throw Error(s(387));
          r = t.pendingProps;
          var l = t.memoizedState;
          ((o = l.element), nu(e, t), xo(t, r, null, n));
          var d = t.memoizedState;
          if (
            ((r = d.cache),
            Xn(t, tt, r),
            r !== l.cache && Qs(t, [tt], n, !0),
            bo(),
            (r = d.element),
            l.isDehydrated)
          )
            if (
              ((l = { element: r, isDehydrated: !1, cache: d.cache }),
              (t.updateQueue.baseState = l),
              (t.memoizedState = l),
              t.flags & 256)
            ) {
              t = Vp(e, t, r, n);
              break e;
            } else if (r !== o) {
              ((o = Vt(Error(s(424)), t)), co(o), (t = Vp(e, t, r, n)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  Be = Xt(e.firstChild),
                  pt = t,
                  ke = !0,
                  qn = null,
                  Wt = !0,
                  n = _f(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Nr(), r === o)) {
              t = jn(e, t, n);
              break e;
            }
            mt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          ti(e, t),
          e === null
            ? (n = a0(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = n)
              : ke ||
                ((n = t.type),
                (e = t.pendingProps),
                (r = xi(ce.current).createElement(n)),
                (r[ft] = t),
                (r[kt] = e),
                gt(r, n, e),
                ut(r),
                (t.stateNode = r))
            : (t.memoizedState = a0(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Fn(t),
          e === null &&
            ke &&
            ((r = t.stateNode = t0(t.type, t.pendingProps, ce.current)),
            (pt = t),
            (Wt = !0),
            (o = Be),
            lr(t.type) ? ((mc = o), (Be = Xt(r.firstChild))) : (Be = o)),
          mt(e, t, t.pendingProps.children, n),
          ti(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            ke &&
            ((o = r = Be) &&
              ((r = f1(r, t.type, t.pendingProps, Wt)),
              r !== null
                ? ((t.stateNode = r),
                  (pt = t),
                  (Be = Xt(r.firstChild)),
                  (Wt = !1),
                  (o = !0))
                : (o = !1)),
            o || Wn(t)),
          Fn(t),
          (o = t.type),
          (l = t.pendingProps),
          (d = e !== null ? e.memoizedProps : null),
          (r = l.children),
          cc(o, l) ? (r = null) : d !== null && cc(o, d) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((o = uu(e, t, Mb, null, null, n)), (_o._currentValue = o)),
          ti(e, t),
          mt(e, t, r, n),
          t.child
        );
      case 6:
        return (
          e === null &&
            ke &&
            ((e = n = Be) &&
              ((n = p1(n, t.pendingProps, Wt)),
              n !== null
                ? ((t.stateNode = n), (pt = t), (Be = null), (e = !0))
                : (e = !1)),
            e || Wn(t)),
          null
        );
      case 13:
        return Up(e, t, n);
      case 4:
        return (
          et(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = zr(t, null, r, n)) : mt(e, t, r, n),
          t.child
        );
      case 11:
        return Ip(e, t, t.type, t.pendingProps, n);
      case 7:
        return (mt(e, t, t.pendingProps, n), t.child);
      case 8:
        return (mt(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (mt(e, t, t.pendingProps.children, n), t.child);
      case 10:
        return (
          (r = t.pendingProps),
          Xn(t, t.type, r.value),
          mt(e, t, r.children, n),
          t.child
        );
      case 9:
        return (
          (o = t.type._context),
          (r = t.pendingProps.children),
          Cr(t),
          (o = ht(o)),
          (r = r(o)),
          (t.flags |= 1),
          mt(e, t, r, n),
          t.child
        );
      case 14:
        return $p(e, t, t.type, t.pendingProps, n);
      case 15:
        return Op(e, t, t.type, t.pendingProps, n);
      case 19:
        return Wp(e, t, n);
      case 31:
        return Ib(e, t, n);
      case 22:
        return _p(e, t, n, t.pendingProps);
      case 24:
        return (
          Cr(t),
          (r = ht(tt)),
          e === null
            ? ((o = Zs()),
              o === null &&
                ((o = _e),
                (l = Ys()),
                (o.pooledCache = l),
                l.refCount++,
                l !== null && (o.pooledCacheLanes |= n),
                (o = l)),
              (t.memoizedState = { parent: r, cache: o }),
              tu(t),
              Xn(t, tt, o))
            : ((e.lanes & n) !== 0 && (nu(e, t), xo(t, null, null, n), bo()),
              (o = e.memoizedState),
              (l = t.memoizedState),
              o.parent !== r
                ? ((o = { parent: r, cache: r }),
                  (t.memoizedState = o),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = o),
                  Xn(t, tt, r))
                : ((r = l.cache),
                  Xn(t, tt, r),
                  r !== o.cache && Qs(t, [tt], n, !0))),
          mt(e, t, t.pendingProps.children, n),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function Cn(e) {
    e.flags |= 4;
  }
  function Ou(e, t, n, r, o) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (o & 335544128) === o))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (yh()) e.flags |= 8192;
        else throw ((Pr = Dl), eu);
    } else e.flags &= -16777217;
  }
  function Gp(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !u0(t)))
      if (yh()) e.flags |= 8192;
      else throw ((Pr = Dl), eu);
  }
  function ri(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? Cd() : 536870912), (e.lanes |= t), (ya |= t)));
  }
  function No(e, t) {
    if (!ke)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null;)
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null;)
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function He(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var o = e.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags & 65011712),
          (r |= o.flags & 65011712),
          (o.return = e),
          (o = o.sibling));
    else
      for (o = e.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags),
          (r |= o.flags),
          (o.return = e),
          (o = o.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = n), t);
  }
  function Ob(e, t, n) {
    var r = t.pendingProps;
    switch ((qs(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (He(t), null);
      case 1:
        return (He(t), null);
      case 3:
        return (
          (n = t.stateNode),
          (r = null),
          e !== null && (r = e.memoizedState.cache),
          t.memoizedState.cache !== r && (t.flags |= 2048),
          kn(tt),
          De(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (e === null || e.child === null) &&
            (ia(t)
              ? Cn(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Xs())),
          He(t),
          null
        );
      case 26:
        var o = t.type,
          l = t.memoizedState;
        return (
          e === null
            ? (Cn(t),
              l !== null ? (He(t), Gp(t, l)) : (He(t), Ou(t, o, null, r, n)))
            : l
              ? l !== e.memoizedState
                ? (Cn(t), He(t), Gp(t, l))
                : (He(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== r && Cn(t),
                He(t),
                Ou(t, o, e, r, n)),
          null
        );
      case 27:
        if (
          (gr(t),
          (n = ce.current),
          (o = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== r && Cn(t);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return (He(t), null);
          }
          ((e = X.current),
            ia(t) ? Mf(t) : ((e = t0(o, r, n)), (t.stateNode = e), Cn(t)));
        }
        return (He(t), null);
      case 5:
        if ((gr(t), (o = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== r && Cn(t);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return (He(t), null);
          }
          if (((l = X.current), ia(t))) Mf(t);
          else {
            var d = xi(ce.current);
            switch (l) {
              case 1:
                l = d.createElementNS("http://www.w3.org/2000/svg", o);
                break;
              case 2:
                l = d.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                break;
              default:
                switch (o) {
                  case "svg":
                    l = d.createElementNS("http://www.w3.org/2000/svg", o);
                    break;
                  case "math":
                    l = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o,
                    );
                    break;
                  case "script":
                    ((l = d.createElement("div")),
                      (l.innerHTML = "<script><\/script>"),
                      (l = l.removeChild(l.firstChild)));
                    break;
                  case "select":
                    ((l =
                      typeof r.is == "string"
                        ? d.createElement("select", { is: r.is })
                        : d.createElement("select")),
                      r.multiple
                        ? (l.multiple = !0)
                        : r.size && (l.size = r.size));
                    break;
                  default:
                    l =
                      typeof r.is == "string"
                        ? d.createElement(o, { is: r.is })
                        : d.createElement(o);
                }
            }
            ((l[ft] = t), (l[kt] = r));
            e: for (d = t.child; d !== null;) {
              if (d.tag === 5 || d.tag === 6) l.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                ((d.child.return = d), (d = d.child));
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null;) {
                if (d.return === null || d.return === t) break e;
                d = d.return;
              }
              ((d.sibling.return = d.return), (d = d.sibling));
            }
            t.stateNode = l;
            e: switch ((gt(l, o, r), o)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
            r && Cn(t);
          }
        }
        return (
          He(t),
          Ou(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== r && Cn(t);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (((e = ce.current), ia(t))) {
            if (
              ((e = t.stateNode),
              (n = t.memoizedProps),
              (r = null),
              (o = pt),
              o !== null)
            )
              switch (o.tag) {
                case 27:
                case 5:
                  r = o.memoizedProps;
              }
            ((e[ft] = t),
              (e = !!(
                e.nodeValue === n ||
                (r !== null && r.suppressHydrationWarning === !0) ||
                Uh(e.nodeValue, n)
              )),
              e || Wn(t, !0));
          } else
            ((e = xi(e).createTextNode(r)), (e[ft] = t), (t.stateNode = e));
        }
        return (He(t), null);
      case 31:
        if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((r = ia(t)), n !== null)) {
            if (e === null) {
              if (!r) throw Error(s(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(s(557));
              e[ft] = t;
            } else
              (Nr(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (He(t), (e = !1));
          } else
            ((n = Xs()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (e = !0));
          if (!e) return t.flags & 256 ? ($t(t), t) : ($t(t), null);
          if ((t.flags & 128) !== 0) throw Error(s(558));
        }
        return (He(t), null);
      case 13:
        if (
          ((r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((o = ia(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (
                ((o = t.memoizedState),
                (o = o !== null ? o.dehydrated : null),
                !o)
              )
                throw Error(s(317));
              o[ft] = t;
            } else
              (Nr(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (He(t), (o = !1));
          } else
            ((o = Xs()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = o),
              (o = !0));
          if (!o) return t.flags & 256 ? ($t(t), t) : ($t(t), null);
        }
        return (
          $t(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = n), t)
            : ((n = r !== null),
              (e = e !== null && e.memoizedState !== null),
              n &&
                ((r = t.child),
                (o = null),
                r.alternate !== null &&
                  r.alternate.memoizedState !== null &&
                  r.alternate.memoizedState.cachePool !== null &&
                  (o = r.alternate.memoizedState.cachePool.pool),
                (l = null),
                r.memoizedState !== null &&
                  r.memoizedState.cachePool !== null &&
                  (l = r.memoizedState.cachePool.pool),
                l !== o && (r.flags |= 2048)),
              n !== e && n && (t.child.flags |= 8192),
              ri(t, t.updateQueue),
              He(t),
              null)
        );
      case 4:
        return (De(), e === null && oc(t.stateNode.containerInfo), He(t), null);
      case 10:
        return (kn(t.type), He(t), null);
      case 19:
        if ((A(Je), (r = t.memoizedState), r === null)) return (He(t), null);
        if (((o = (t.flags & 128) !== 0), (l = r.rendering), l === null))
          if (o) No(r, !1);
          else {
            if (Ke !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((l = Ul(e)), l !== null)) {
                  for (
                    t.flags |= 128,
                      No(r, !1),
                      e = l.updateQueue,
                      t.updateQueue = e,
                      ri(t, e),
                      t.subtreeFlags = 0,
                      e = n,
                      n = t.child;
                    n !== null;
                  )
                    (kf(n, e), (n = n.sibling));
                  return (
                    U(Je, (Je.current & 1) | 2),
                    ke && yn(t, r.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            r.tail !== null &&
              bt() > si &&
              ((t.flags |= 128), (o = !0), No(r, !1), (t.lanes = 4194304));
          }
        else {
          if (!o)
            if (((e = Ul(l)), e !== null)) {
              if (
                ((t.flags |= 128),
                (o = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                ri(t, e),
                No(r, !0),
                r.tail === null &&
                  r.tailMode === "hidden" &&
                  !l.alternate &&
                  !ke)
              )
                return (He(t), null);
            } else
              2 * bt() - r.renderingStartTime > si &&
                n !== 536870912 &&
                ((t.flags |= 128), (o = !0), No(r, !1), (t.lanes = 4194304));
          r.isBackwards
            ? ((l.sibling = t.child), (t.child = l))
            : ((e = r.last),
              e !== null ? (e.sibling = l) : (t.child = l),
              (r.last = l));
        }
        return r.tail !== null
          ? ((e = r.tail),
            (r.rendering = e),
            (r.tail = e.sibling),
            (r.renderingStartTime = bt()),
            (e.sibling = null),
            (n = Je.current),
            U(Je, o ? (n & 1) | 2 : n & 1),
            ke && yn(t, r.treeForkCount),
            e)
          : (He(t), null);
      case 22:
      case 23:
        return (
          $t(t),
          lu(),
          (r = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== r && (t.flags |= 8192)
            : r && (t.flags |= 8192),
          r
            ? (n & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (He(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : He(t),
          (n = t.updateQueue),
          n !== null && ri(t, n.retryQueue),
          (n = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          (r = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (r = t.memoizedState.cachePool.pool),
          r !== n && (t.flags |= 2048),
          e !== null && A(Mr),
          null
        );
      case 24:
        return (
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          kn(tt),
          He(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function _b(e, t) {
    switch ((qs(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          kn(tt),
          De(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (gr(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if (($t(t), t.alternate === null)) throw Error(s(340));
          Nr();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          ($t(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(s(340));
          Nr();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (A(Je), null);
      case 4:
        return (De(), null);
      case 10:
        return (kn(t.type), null);
      case 22:
      case 23:
        return (
          $t(t),
          lu(),
          e !== null && A(Mr),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (kn(tt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kp(e, t) {
    switch ((qs(t), t.tag)) {
      case 3:
        (kn(tt), De());
        break;
      case 26:
      case 27:
      case 5:
        gr(t);
        break;
      case 4:
        De();
        break;
      case 31:
        t.memoizedState !== null && $t(t);
        break;
      case 13:
        $t(t);
        break;
      case 19:
        A(Je);
        break;
      case 10:
        kn(t.type);
        break;
      case 22:
      case 23:
        ($t(t), lu(), e !== null && A(Mr));
        break;
      case 24:
        kn(tt);
    }
  }
  function jo(e, t) {
    try {
      var n = t.updateQueue,
        r = n !== null ? n.lastEffect : null;
      if (r !== null) {
        var o = r.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            r = void 0;
            var l = n.create,
              d = n.inst;
            ((r = l()), (d.destroy = r));
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (g) {
      Te(t, t.return, g);
    }
  }
  function Zn(e, t, n) {
    try {
      var r = t.updateQueue,
        o = r !== null ? r.lastEffect : null;
      if (o !== null) {
        var l = o.next;
        r = l;
        do {
          if ((r.tag & e) === e) {
            var d = r.inst,
              g = d.destroy;
            if (g !== void 0) {
              ((d.destroy = void 0), (o = t));
              var v = n,
                j = g;
              try {
                j();
              } catch (T) {
                Te(o, v, T);
              }
            }
          }
          r = r.next;
        } while (r !== l);
      }
    } catch (T) {
      Te(t, t.return, T);
    }
  }
  function Qp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Df(t, n);
      } catch (r) {
        Te(e, e.return, r);
      }
    }
  }
  function Yp(e, t, n) {
    ((n.props = Tr(e.type, e.memoizedProps)), (n.state = e.memoizedState));
    try {
      n.componentWillUnmount();
    } catch (r) {
      Te(e, t, r);
    }
  }
  function Co(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var r = e.stateNode;
            break;
          case 30:
            r = e.stateNode;
            break;
          default:
            r = e.stateNode;
        }
        typeof n == "function" ? (e.refCleanup = n(r)) : (n.current = r);
      }
    } catch (o) {
      Te(e, t, o);
    }
  }
  function cn(e, t) {
    var n = e.ref,
      r = e.refCleanup;
    if (n !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (o) {
          Te(e, t, o);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Te(e, t, o);
        }
      else n.current = null;
  }
  function Jp(e) {
    var t = e.type,
      n = e.memoizedProps,
      r = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && r.focus();
          break e;
        case "img":
          n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
      }
    } catch (o) {
      Te(e, e.return, o);
    }
  }
  function _u(e, t, n) {
    try {
      var r = e.stateNode;
      (l1(r, e.type, n, t), (r[kt] = t));
    } catch (o) {
      Te(e, e.return, o);
    }
  }
  function Zp(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && lr(e.type)) ||
      e.tag === 4
    );
  }
  function Fu(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Zp(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && lr(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Du(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        t
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n
            ).insertBefore(e, t)
          : ((t =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                  ? n.ownerDocument.body
                  : n),
            t.appendChild(e),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = bn)));
    else if (
      r !== 4 &&
      (r === 27 && lr(e.type) && ((n = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Du(e, t, n), e = e.sibling; e !== null;)
        (Du(e, t, n), (e = e.sibling));
  }
  function ai(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (
      r !== 4 &&
      (r === 27 && lr(e.type) && (n = e.stateNode), (e = e.child), e !== null)
    )
      for (ai(e, t, n), e = e.sibling; e !== null;)
        (ai(e, t, n), (e = e.sibling));
  }
  function eh(e) {
    var t = e.stateNode,
      n = e.memoizedProps;
    try {
      for (var r = e.type, o = t.attributes; o.length;)
        t.removeAttributeNode(o[0]);
      (gt(t, r, n), (t[ft] = e), (t[kt] = n));
    } catch (l) {
      Te(e, e.return, l);
    }
  }
  var Mn = !1,
    at = !1,
    Bu = !1,
    th = typeof WeakSet == "function" ? WeakSet : Set,
    ct = null;
  function Fb(e, t) {
    if (((e = e.containerInfo), (sc = ji), (e = pf(e)), As(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var o = r.anchorOffset,
              l = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, l.nodeType);
            } catch {
              n = null;
              break e;
            }
            var d = 0,
              g = -1,
              v = -1,
              j = 0,
              T = 0,
              I = e,
              M = null;
            t: for (;;) {
              for (
                var P;
                I !== n || (o !== 0 && I.nodeType !== 3) || (g = d + o),
                  I !== l || (r !== 0 && I.nodeType !== 3) || (v = d + r),
                  I.nodeType === 3 && (d += I.nodeValue.length),
                  (P = I.firstChild) !== null;
              )
                ((M = I), (I = P));
              for (;;) {
                if (I === e) break t;
                if (
                  (M === n && ++j === o && (g = d),
                  M === l && ++T === r && (v = d),
                  (P = I.nextSibling) !== null)
                )
                  break;
                ((I = M), (M = I.parentNode));
              }
              I = P;
            }
            n = g === -1 || v === -1 ? null : { start: g, end: v };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      uc = { focusedElem: e, selectionRange: n }, ji = !1, ct = t;
      ct !== null;
    )
      if (
        ((t = ct), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (ct = e));
      else
        for (; ct !== null;) {
          switch (((t = ct), (l = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (n = 0; n < e.length; n++)
                  ((o = e[n]), (o.ref.impl = o.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && l !== null) {
                ((e = void 0),
                  (n = t),
                  (o = l.memoizedProps),
                  (l = l.memoizedState),
                  (r = n.stateNode));
                try {
                  var G = Tr(n.type, o);
                  ((e = r.getSnapshotBeforeUpdate(G, l)),
                    (r.__reactInternalSnapshotBeforeUpdate = e));
                } catch (oe) {
                  Te(n, n.return, oe);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                )
                  fc(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      fc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(s(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (ct = e));
            break;
          }
          ct = t.return;
        }
  }
  function nh(e, t, n) {
    var r = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        (Pn(e, n), r & 4 && jo(5, n));
        break;
      case 1:
        if ((Pn(e, n), r & 4))
          if (((e = n.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (d) {
              Te(n, n.return, d);
            }
          else {
            var o = Tr(n.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(o, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (d) {
              Te(n, n.return, d);
            }
          }
        (r & 64 && Qp(n), r & 512 && Co(n, n.return));
        break;
      case 3:
        if ((Pn(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
          if (((t = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Df(e, t);
          } catch (d) {
            Te(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && r & 4 && eh(n);
      case 26:
      case 5:
        (Pn(e, n), t === null && r & 4 && Jp(n), r & 512 && Co(n, n.return));
        break;
      case 12:
        Pn(e, n);
        break;
      case 31:
        (Pn(e, n), r & 4 && oh(e, n));
        break;
      case 13:
        (Pn(e, n),
          r & 4 && lh(e, n),
          r & 64 &&
            ((e = n.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((n = Gb.bind(null, n)), h1(e, n)))));
        break;
      case 22:
        if (((r = n.memoizedState !== null || Mn), !r)) {
          ((t = (t !== null && t.memoizedState !== null) || at), (o = Mn));
          var l = at;
          ((Mn = r),
            (at = t) && !l ? zn(e, n, (n.subtreeFlags & 8772) !== 0) : Pn(e, n),
            (Mn = o),
            (at = l));
        }
        break;
      case 30:
        break;
      default:
        Pn(e, n);
    }
  }
  function rh(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), rh(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && bs(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Ve = null,
    Nt = !1;
  function En(e, t, n) {
    for (n = n.child; n !== null;) (ah(e, t, n), (n = n.sibling));
  }
  function ah(e, t, n) {
    if (Lt && typeof Lt.onCommitFiberUnmount == "function")
      try {
        Lt.onCommitFiberUnmount(Ka, n);
      } catch {}
    switch (n.tag) {
      case 26:
        (at || cn(n, t),
          En(e, t, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n)));
        break;
      case 27:
        at || cn(n, t);
        var r = Ve,
          o = Nt;
        (lr(n.type) && ((Ve = n.stateNode), (Nt = !1)),
          En(e, t, n),
          Io(n.stateNode),
          (Ve = r),
          (Nt = o));
        break;
      case 5:
        at || cn(n, t);
      case 6:
        if (
          ((r = Ve),
          (o = Nt),
          (Ve = null),
          En(e, t, n),
          (Ve = r),
          (Nt = o),
          Ve !== null)
        )
          if (Nt)
            try {
              (Ve.nodeType === 9
                ? Ve.body
                : Ve.nodeName === "HTML"
                  ? Ve.ownerDocument.body
                  : Ve
              ).removeChild(n.stateNode);
            } catch (l) {
              Te(n, t, l);
            }
          else
            try {
              Ve.removeChild(n.stateNode);
            } catch (l) {
              Te(n, t, l);
            }
        break;
      case 18:
        Ve !== null &&
          (Nt
            ? ((e = Ve),
              Qh(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                n.stateNode,
              ),
              Ea(e))
            : Qh(Ve, n.stateNode));
        break;
      case 4:
        ((r = Ve),
          (o = Nt),
          (Ve = n.stateNode.containerInfo),
          (Nt = !0),
          En(e, t, n),
          (Ve = r),
          (Nt = o));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Zn(2, n, t), at || Zn(4, n, t), En(e, t, n));
        break;
      case 1:
        (at ||
          (cn(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function" && Yp(n, t, r)),
          En(e, t, n));
        break;
      case 21:
        En(e, t, n);
        break;
      case 22:
        ((at = (r = at) || n.memoizedState !== null), En(e, t, n), (at = r));
        break;
      default:
        En(e, t, n);
    }
  }
  function oh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Ea(e);
      } catch (n) {
        Te(t, t.return, n);
      }
    }
  }
  function lh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Ea(e);
      } catch (n) {
        Te(t, t.return, n);
      }
  }
  function Db(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new th()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new th()),
          t
        );
      default:
        throw Error(s(435, e.tag));
    }
  }
  function oi(e, t) {
    var n = Db(e);
    t.forEach(function (r) {
      if (!n.has(r)) {
        n.add(r);
        var o = Kb.bind(null, e, r);
        r.then(o, o);
      }
    });
  }
  function jt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var o = n[r],
          l = e,
          d = t,
          g = d;
        e: for (; g !== null;) {
          switch (g.tag) {
            case 27:
              if (lr(g.type)) {
                ((Ve = g.stateNode), (Nt = !1));
                break e;
              }
              break;
            case 5:
              ((Ve = g.stateNode), (Nt = !1));
              break e;
            case 3:
            case 4:
              ((Ve = g.stateNode.containerInfo), (Nt = !0));
              break e;
          }
          g = g.return;
        }
        if (Ve === null) throw Error(s(160));
        (ah(l, d, o),
          (Ve = null),
          (Nt = !1),
          (l = o.alternate),
          l !== null && (l.return = null),
          (o.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (ih(t, e), (t = t.sibling));
  }
  var tn = null;
  function ih(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (jt(t, e),
          Ct(e),
          r & 4 && (Zn(3, e, e.return), jo(3, e), Zn(5, e, e.return)));
        break;
      case 1:
        (jt(t, e),
          Ct(e),
          r & 512 && (at || n === null || cn(n, n.return)),
          r & 64 &&
            Mn &&
            ((e = e.updateQueue),
            e !== null &&
              ((r = e.callbacks),
              r !== null &&
                ((n = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = n === null ? r : n.concat(r))))));
        break;
      case 26:
        var o = tn;
        if (
          (jt(t, e),
          Ct(e),
          r & 512 && (at || n === null || cn(n, n.return)),
          r & 4)
        ) {
          var l = n !== null ? n.memoizedState : null;
          if (((r = e.memoizedState), n === null))
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  ((r = e.type),
                    (n = e.memoizedProps),
                    (o = o.ownerDocument || o));
                  t: switch (r) {
                    case "title":
                      ((l = o.getElementsByTagName("title")[0]),
                        (!l ||
                          l[Ja] ||
                          l[ft] ||
                          l.namespaceURI === "http://www.w3.org/2000/svg" ||
                          l.hasAttribute("itemprop")) &&
                          ((l = o.createElement(r)),
                          o.head.insertBefore(
                            l,
                            o.querySelector("head > title"),
                          )),
                        gt(l, r, n),
                        (l[ft] = e),
                        ut(l),
                        (r = l));
                      break e;
                    case "link":
                      var d = i0("link", "href", o).get(r + (n.href || ""));
                      if (d) {
                        for (var g = 0; g < d.length; g++)
                          if (
                            ((l = d[g]),
                            l.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              l.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              l.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              l.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            d.splice(g, 1);
                            break t;
                          }
                      }
                      ((l = o.createElement(r)),
                        gt(l, r, n),
                        o.head.appendChild(l));
                      break;
                    case "meta":
                      if (
                        (d = i0("meta", "content", o).get(
                          r + (n.content || ""),
                        ))
                      ) {
                        for (g = 0; g < d.length; g++)
                          if (
                            ((l = d[g]),
                            l.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              l.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              l.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              l.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              l.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            d.splice(g, 1);
                            break t;
                          }
                      }
                      ((l = o.createElement(r)),
                        gt(l, r, n),
                        o.head.appendChild(l));
                      break;
                    default:
                      throw Error(s(468, r));
                  }
                  ((l[ft] = e), ut(l), (r = l));
                }
                e.stateNode = r;
              } else s0(o, e.type, e.stateNode);
            else e.stateNode = l0(o, r, e.memoizedProps);
          else
            l !== r
              ? (l === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : l.count--,
                r === null
                  ? s0(o, e.type, e.stateNode)
                  : l0(o, r, e.memoizedProps))
              : r === null &&
                e.stateNode !== null &&
                _u(e, e.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        (jt(t, e),
          Ct(e),
          r & 512 && (at || n === null || cn(n, n.return)),
          n !== null && r & 4 && _u(e, e.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          (jt(t, e),
          Ct(e),
          r & 512 && (at || n === null || cn(n, n.return)),
          e.flags & 32)
        ) {
          o = e.stateNode;
          try {
            Yr(o, "");
          } catch (G) {
            Te(e, e.return, G);
          }
        }
        (r & 4 &&
          e.stateNode != null &&
          ((o = e.memoizedProps), _u(e, o, n !== null ? n.memoizedProps : o)),
          r & 1024 && (Bu = !0));
        break;
      case 6:
        if ((jt(t, e), Ct(e), r & 4)) {
          if (e.stateNode === null) throw Error(s(162));
          ((r = e.memoizedProps), (n = e.stateNode));
          try {
            n.nodeValue = r;
          } catch (G) {
            Te(e, e.return, G);
          }
        }
        break;
      case 3:
        if (
          ((wi = null),
          (o = tn),
          (tn = vi(t.containerInfo)),
          jt(t, e),
          (tn = o),
          Ct(e),
          r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Ea(t.containerInfo);
          } catch (G) {
            Te(e, e.return, G);
          }
        Bu && ((Bu = !1), sh(e));
        break;
      case 4:
        ((r = tn),
          (tn = vi(e.stateNode.containerInfo)),
          jt(t, e),
          Ct(e),
          (tn = r));
        break;
      case 12:
        (jt(t, e), Ct(e));
        break;
      case 31:
        (jt(t, e),
          Ct(e),
          r & 4 &&
            ((r = e.updateQueue),
            r !== null && ((e.updateQueue = null), oi(e, r))));
        break;
      case 13:
        (jt(t, e),
          Ct(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (ii = bt()),
          r & 4 &&
            ((r = e.updateQueue),
            r !== null && ((e.updateQueue = null), oi(e, r))));
        break;
      case 22:
        o = e.memoizedState !== null;
        var v = n !== null && n.memoizedState !== null,
          j = Mn,
          T = at;
        if (
          ((Mn = j || o),
          (at = T || v),
          jt(t, e),
          (at = T),
          (Mn = j),
          Ct(e),
          r & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = o ? t._visibility & -2 : t._visibility | 1,
              o && (n === null || v || Mn || at || Rr(e)),
              n = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                v = n = t;
                try {
                  if (((l = v.stateNode), o))
                    ((d = l.style),
                      typeof d.setProperty == "function"
                        ? d.setProperty("display", "none", "important")
                        : (d.display = "none"));
                  else {
                    g = v.stateNode;
                    var I = v.memoizedProps.style,
                      M =
                        I != null && I.hasOwnProperty("display")
                          ? I.display
                          : null;
                    g.style.display =
                      M == null || typeof M == "boolean" ? "" : ("" + M).trim();
                  }
                } catch (G) {
                  Te(v, v.return, G);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = o ? "" : v.memoizedProps;
                } catch (G) {
                  Te(v, v.return, G);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                v = t;
                try {
                  var P = v.stateNode;
                  o ? Yh(P, !0) : Yh(v.stateNode, !1);
                } catch (G) {
                  Te(v, v.return, G);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (n === t && (n = null), (t = t.return));
            }
            (n === t && (n = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        r & 4 &&
          ((r = e.updateQueue),
          r !== null &&
            ((n = r.retryQueue),
            n !== null && ((r.retryQueue = null), oi(e, n))));
        break;
      case 19:
        (jt(t, e),
          Ct(e),
          r & 4 &&
            ((r = e.updateQueue),
            r !== null && ((e.updateQueue = null), oi(e, r))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (jt(t, e), Ct(e));
    }
  }
  function Ct(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, r = e.return; r !== null;) {
          if (Zp(r)) {
            n = r;
            break;
          }
          r = r.return;
        }
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var o = n.stateNode,
              l = Fu(e);
            ai(e, l, o);
            break;
          case 5:
            var d = n.stateNode;
            n.flags & 32 && (Yr(d, ""), (n.flags &= -33));
            var g = Fu(e);
            ai(e, g, d);
            break;
          case 3:
          case 4:
            var v = n.stateNode.containerInfo,
              j = Fu(e);
            Du(e, j, v);
            break;
          default:
            throw Error(s(161));
        }
      } catch (T) {
        Te(e, e.return, T);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function sh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (sh(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function Pn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (nh(e, t.alternate, t), (t = t.sibling));
  }
  function Rr(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Zn(4, t, t.return), Rr(t));
          break;
        case 1:
          cn(t, t.return);
          var n = t.stateNode;
          (typeof n.componentWillUnmount == "function" && Yp(t, t.return, n),
            Rr(t));
          break;
        case 27:
          Io(t.stateNode);
        case 26:
        case 5:
          (cn(t, t.return), Rr(t));
          break;
        case 22:
          t.memoizedState === null && Rr(t);
          break;
        case 30:
          Rr(t);
          break;
        default:
          Rr(t);
      }
      e = e.sibling;
    }
  }
  function zn(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var r = t.alternate,
        o = e,
        l = t,
        d = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (zn(o, l, n), jo(4, l));
          break;
        case 1:
          if (
            (zn(o, l, n),
            (r = l),
            (o = r.stateNode),
            typeof o.componentDidMount == "function")
          )
            try {
              o.componentDidMount();
            } catch (j) {
              Te(r, r.return, j);
            }
          if (((r = l), (o = r.updateQueue), o !== null)) {
            var g = r.stateNode;
            try {
              var v = o.shared.hiddenCallbacks;
              if (v !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < v.length; o++)
                  Ff(v[o], g);
            } catch (j) {
              Te(r, r.return, j);
            }
          }
          (n && d & 64 && Qp(l), Co(l, l.return));
          break;
        case 27:
          eh(l);
        case 26:
        case 5:
          (zn(o, l, n), n && r === null && d & 4 && Jp(l), Co(l, l.return));
          break;
        case 12:
          zn(o, l, n);
          break;
        case 31:
          (zn(o, l, n), n && d & 4 && oh(o, l));
          break;
        case 13:
          (zn(o, l, n), n && d & 4 && lh(o, l));
          break;
        case 22:
          (l.memoizedState === null && zn(o, l, n), Co(l, l.return));
          break;
        case 30:
          break;
        default:
          zn(o, l, n);
      }
      t = t.sibling;
    }
  }
  function Hu(e, t) {
    var n = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (n = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== n && (e != null && e.refCount++, n != null && fo(n)));
  }
  function Vu(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && fo(e)));
  }
  function nn(e, t, n, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (uh(e, t, n, r), (t = t.sibling));
  }
  function uh(e, t, n, r) {
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (nn(e, t, n, r), o & 2048 && jo(9, t));
        break;
      case 1:
        nn(e, t, n, r);
        break;
      case 3:
        (nn(e, t, n, r),
          o & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && fo(e))));
        break;
      case 12:
        if (o & 2048) {
          (nn(e, t, n, r), (e = t.stateNode));
          try {
            var l = t.memoizedProps,
              d = l.id,
              g = l.onPostCommit;
            typeof g == "function" &&
              g(
                d,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (v) {
            Te(t, t.return, v);
          }
        } else nn(e, t, n, r);
        break;
      case 31:
        nn(e, t, n, r);
        break;
      case 13:
        nn(e, t, n, r);
        break;
      case 23:
        break;
      case 22:
        ((l = t.stateNode),
          (d = t.alternate),
          t.memoizedState !== null
            ? l._visibility & 2
              ? nn(e, t, n, r)
              : Mo(e, t)
            : l._visibility & 2
              ? nn(e, t, n, r)
              : ((l._visibility |= 2),
                ba(e, t, n, r, (t.subtreeFlags & 10256) !== 0 || !1)),
          o & 2048 && Hu(d, t));
        break;
      case 24:
        (nn(e, t, n, r), o & 2048 && Vu(t.alternate, t));
        break;
      default:
        nn(e, t, n, r);
    }
  }
  function ba(e, t, n, r, o) {
    for (
      o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var l = e,
        d = t,
        g = n,
        v = r,
        j = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          (ba(l, d, g, v, o), jo(8, d));
          break;
        case 23:
          break;
        case 22:
          var T = d.stateNode;
          (d.memoizedState !== null
            ? T._visibility & 2
              ? ba(l, d, g, v, o)
              : Mo(l, d)
            : ((T._visibility |= 2), ba(l, d, g, v, o)),
            o && j & 2048 && Hu(d.alternate, d));
          break;
        case 24:
          (ba(l, d, g, v, o), o && j & 2048 && Vu(d.alternate, d));
          break;
        default:
          ba(l, d, g, v, o);
      }
      t = t.sibling;
    }
  }
  function Mo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var n = e,
          r = t,
          o = r.flags;
        switch (r.tag) {
          case 22:
            (Mo(n, r), o & 2048 && Hu(r.alternate, r));
            break;
          case 24:
            (Mo(n, r), o & 2048 && Vu(r.alternate, r));
            break;
          default:
            Mo(n, r);
        }
        t = t.sibling;
      }
  }
  var Eo = 8192;
  function xa(e, t, n) {
    if (e.subtreeFlags & Eo)
      for (e = e.child; e !== null;) (ch(e, t, n), (e = e.sibling));
  }
  function ch(e, t, n) {
    switch (e.tag) {
      case 26:
        (xa(e, t, n),
          e.flags & Eo &&
            e.memoizedState !== null &&
            C1(n, tn, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        xa(e, t, n);
        break;
      case 3:
      case 4:
        var r = tn;
        ((tn = vi(e.stateNode.containerInfo)), xa(e, t, n), (tn = r));
        break;
      case 22:
        e.memoizedState === null &&
          ((r = e.alternate),
          r !== null && r.memoizedState !== null
            ? ((r = Eo), (Eo = 16777216), xa(e, t, n), (Eo = r))
            : xa(e, t, n));
        break;
      default:
        xa(e, t, n);
    }
  }
  function dh(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Po(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          ((ct = r), ph(r, e));
        }
      dh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (fh(e), (e = e.sibling));
  }
  function fh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Po(e), e.flags & 2048 && Zn(9, e, e.return));
        break;
      case 3:
        Po(e);
        break;
      case 12:
        Po(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), li(e))
          : Po(e);
        break;
      default:
        Po(e);
    }
  }
  function li(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          ((ct = r), ph(r, e));
        }
      dh(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Zn(8, t, t.return), li(t));
          break;
        case 22:
          ((n = t.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), li(t)));
          break;
        default:
          li(t);
      }
      e = e.sibling;
    }
  }
  function ph(e, t) {
    for (; ct !== null;) {
      var n = ct;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Zn(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var r = n.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          fo(n.memoizedState.cache);
      }
      if (((r = n.child), r !== null)) ((r.return = n), (ct = r));
      else
        e: for (n = e; ct !== null;) {
          r = ct;
          var o = r.sibling,
            l = r.return;
          if ((rh(r), r === n)) {
            ct = null;
            break e;
          }
          if (o !== null) {
            ((o.return = l), (ct = o));
            break e;
          }
          ct = l;
        }
    }
  }
  var Bb = {
      getCacheForType: function (e) {
        var t = ht(tt),
          n = t.data.get(e);
        return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
      },
      cacheSignal: function () {
        return ht(tt).controller.signal;
      },
    },
    Hb = typeof WeakMap == "function" ? WeakMap : Map,
    Pe = 0,
    _e = null,
    ge = null,
    ye = 0,
    Le = 0,
    Ot = null,
    er = !1,
    va = !1,
    Uu = !1,
    Ln = 0,
    Ke = 0,
    tr = 0,
    Ar = 0,
    qu = 0,
    _t = 0,
    ya = 0,
    zo = null,
    Mt = null,
    Wu = !1,
    ii = 0,
    hh = 0,
    si = 1 / 0,
    ui = null,
    nr = null,
    st = 0,
    rr = null,
    wa = null,
    Tn = 0,
    Xu = 0,
    Gu = null,
    mh = null,
    Lo = 0,
    Ku = null;
  function Ft() {
    return (Pe & 2) !== 0 && ye !== 0 ? ye & -ye : L.T !== null ? tc() : zd();
  }
  function gh() {
    if (_t === 0)
      if ((ye & 536870912) === 0 || ke) {
        var e = bl;
        ((bl <<= 1), (bl & 3932160) === 0 && (bl = 262144), (_t = e));
      } else _t = 536870912;
    return ((e = It.current), e !== null && (e.flags |= 32), _t);
  }
  function Et(e, t, n) {
    (((e === _e && (Le === 2 || Le === 9)) || e.cancelPendingCommit !== null) &&
      (ka(e, 0), ar(e, ye, _t, !1)),
      Ya(e, n),
      ((Pe & 2) === 0 || e !== _e) &&
        (e === _e &&
          ((Pe & 2) === 0 && (Ar |= n), Ke === 4 && ar(e, ye, _t, !1)),
        dn(e)));
  }
  function bh(e, t, n) {
    if ((Pe & 6) !== 0) throw Error(s(327));
    var r = (!n && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Qa(e, t),
      o = r ? qb(e, t) : Yu(e, t, !0),
      l = r;
    do {
      if (o === 0) {
        va && !r && ar(e, t, 0, !1);
        break;
      } else {
        if (((n = e.current.alternate), l && !Vb(n))) {
          ((o = Yu(e, t, !1)), (l = !1));
          continue;
        }
        if (o === 2) {
          if (((l = t), e.errorRecoveryDisabledLanes & l)) var d = 0;
          else
            ((d = e.pendingLanes & -536870913),
              (d = d !== 0 ? d : d & 536870912 ? 536870912 : 0));
          if (d !== 0) {
            t = d;
            e: {
              var g = e;
              o = zo;
              var v = g.current.memoizedState.isDehydrated;
              if ((v && (ka(g, d).flags |= 256), (d = Yu(g, d, !1)), d !== 2)) {
                if (Uu && !v) {
                  ((g.errorRecoveryDisabledLanes |= l), (Ar |= l), (o = 4));
                  break e;
                }
                ((l = Mt),
                  (Mt = o),
                  l !== null &&
                    (Mt === null ? (Mt = l) : Mt.push.apply(Mt, l)));
              }
              o = d;
            }
            if (((l = !1), o !== 2)) continue;
          }
        }
        if (o === 1) {
          (ka(e, 0), ar(e, t, 0, !0));
          break;
        }
        e: {
          switch (((r = e), (l = o), l)) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              ar(r, t, _t, !er);
              break e;
            case 2:
              Mt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && ((o = ii + 300 - bt()), 10 < o)) {
            if ((ar(r, t, _t, !er), vl(r, 0, !0) !== 0)) break e;
            ((Tn = t),
              (r.timeoutHandle = Gh(
                xh.bind(
                  null,
                  r,
                  n,
                  Mt,
                  ui,
                  Wu,
                  t,
                  _t,
                  Ar,
                  ya,
                  er,
                  l,
                  "Throttled",
                  -0,
                  0,
                ),
                o,
              )));
            break e;
          }
          xh(r, n, Mt, ui, Wu, t, _t, Ar, ya, er, l, null, -0, 0);
        }
      }
      break;
    } while (!0);
    dn(e);
  }
  function xh(e, t, n, r, o, l, d, g, v, j, T, I, M, P) {
    if (
      ((e.timeoutHandle = -1),
      (I = t.subtreeFlags),
      I & 8192 || (I & 16785408) === 16785408)
    ) {
      ((I = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: bn,
      }),
        ch(t, l, I));
      var G =
        (l & 62914560) === l ? ii - bt() : (l & 4194048) === l ? hh - bt() : 0;
      if (((G = M1(I, G)), G !== null)) {
        ((Tn = l),
          (e.cancelPendingCommit = G(
            Ch.bind(null, e, t, l, n, r, o, d, g, v, T, I, null, M, P),
          )),
          ar(e, l, d, !j));
        return;
      }
    }
    Ch(e, t, l, n, r, o, d, g, v);
  }
  function Vb(e) {
    for (var t = e; ;) {
      var n = t.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        t.flags & 16384 &&
        ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            l = o.getSnapshot;
          o = o.value;
          try {
            if (!Rt(l(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function ar(e, t, n, r) {
    ((t &= ~qu),
      (t &= ~Ar),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      r && (e.warmLanes |= t),
      (r = e.expirationTimes));
    for (var o = t; 0 < o;) {
      var l = 31 - Tt(o),
        d = 1 << l;
      ((r[l] = -1), (o &= ~d));
    }
    n !== 0 && Md(e, n, t);
  }
  function ci() {
    return (Pe & 6) === 0 ? (To(0), !1) : !0;
  }
  function Qu() {
    if (ge !== null) {
      if (Le === 0) var e = ge.return;
      else ((e = ge), (wn = jr = null), fu(e), (fa = null), (ho = 0), (e = ge));
      for (; e !== null;) (Kp(e.alternate, e), (e = e.return));
      ge = null;
    }
  }
  function ka(e, t) {
    var n = e.timeoutHandle;
    (n !== -1 && ((e.timeoutHandle = -1), u1(n)),
      (n = e.cancelPendingCommit),
      n !== null && ((e.cancelPendingCommit = null), n()),
      (Tn = 0),
      Qu(),
      (_e = e),
      (ge = n = vn(e.current, null)),
      (ye = t),
      (Le = 0),
      (Ot = null),
      (er = !1),
      (va = Qa(e, t)),
      (Uu = !1),
      (ya = _t = qu = Ar = tr = Ke = 0),
      (Mt = zo = null),
      (Wu = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r;) {
        var o = 31 - Tt(r),
          l = 1 << o;
        ((t |= e[o]), (r &= ~l));
      }
    return ((Ln = t), Ll(), n);
  }
  function vh(e, t) {
    ((pe = null),
      (L.H = ko),
      t === da || t === Fl
        ? ((t = If()), (Le = 3))
        : t === eu
          ? ((t = If()), (Le = 4))
          : (Le =
              t === Eu
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Ot = t),
      ge === null && ((Ke = 1), Zl(e, Vt(t, e.current))));
  }
  function yh() {
    var e = It.current;
    return e === null
      ? !0
      : (ye & 4194048) === ye
        ? en === null
        : (ye & 62914560) === ye || (ye & 536870912) !== 0
          ? e === en
          : !1;
  }
  function wh() {
    var e = L.H;
    return ((L.H = ko), e === null ? ko : e);
  }
  function kh() {
    var e = L.A;
    return ((L.A = Bb), e);
  }
  function di() {
    ((Ke = 4),
      er || ((ye & 4194048) !== ye && It.current !== null) || (va = !0),
      ((tr & 134217727) === 0 && (Ar & 134217727) === 0) ||
        _e === null ||
        ar(_e, ye, _t, !1));
  }
  function Yu(e, t, n) {
    var r = Pe;
    Pe |= 2;
    var o = wh(),
      l = kh();
    ((_e !== e || ye !== t) && ((ui = null), ka(e, t)), (t = !1));
    var d = Ke;
    e: do
      try {
        if (Le !== 0 && ge !== null) {
          var g = ge,
            v = Ot;
          switch (Le) {
            case 8:
              (Qu(), (d = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              It.current === null && (t = !0);
              var j = Le;
              if (((Le = 0), (Ot = null), Sa(e, g, v, j), n && va)) {
                d = 0;
                break e;
              }
              break;
            default:
              ((j = Le), (Le = 0), (Ot = null), Sa(e, g, v, j));
          }
        }
        (Ub(), (d = Ke));
        break;
      } catch (T) {
        vh(e, T);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (wn = jr = null),
      (Pe = r),
      (L.H = o),
      (L.A = l),
      ge === null && ((_e = null), (ye = 0), Ll()),
      d
    );
  }
  function Ub() {
    for (; ge !== null;) Sh(ge);
  }
  function qb(e, t) {
    var n = Pe;
    Pe |= 2;
    var r = wh(),
      o = kh();
    _e !== e || ye !== t
      ? ((ui = null), (si = bt() + 500), ka(e, t))
      : (va = Qa(e, t));
    e: do
      try {
        if (Le !== 0 && ge !== null) {
          t = ge;
          var l = Ot;
          t: switch (Le) {
            case 1:
              ((Le = 0), (Ot = null), Sa(e, t, l, 1));
              break;
            case 2:
            case 9:
              if (Rf(l)) {
                ((Le = 0), (Ot = null), Nh(t));
                break;
              }
              ((t = function () {
                ((Le !== 2 && Le !== 9) || _e !== e || (Le = 7), dn(e));
              }),
                l.then(t, t));
              break e;
            case 3:
              Le = 7;
              break e;
            case 4:
              Le = 5;
              break e;
            case 7:
              Rf(l)
                ? ((Le = 0), (Ot = null), Nh(t))
                : ((Le = 0), (Ot = null), Sa(e, t, l, 7));
              break;
            case 5:
              var d = null;
              switch (ge.tag) {
                case 26:
                  d = ge.memoizedState;
                case 5:
                case 27:
                  var g = ge;
                  if (d ? u0(d) : g.stateNode.complete) {
                    ((Le = 0), (Ot = null));
                    var v = g.sibling;
                    if (v !== null) ge = v;
                    else {
                      var j = g.return;
                      j !== null ? ((ge = j), fi(j)) : (ge = null);
                    }
                    break t;
                  }
              }
              ((Le = 0), (Ot = null), Sa(e, t, l, 5));
              break;
            case 6:
              ((Le = 0), (Ot = null), Sa(e, t, l, 6));
              break;
            case 8:
              (Qu(), (Ke = 6));
              break e;
            default:
              throw Error(s(462));
          }
        }
        Wb();
        break;
      } catch (T) {
        vh(e, T);
      }
    while (!0);
    return (
      (wn = jr = null),
      (L.H = r),
      (L.A = o),
      (Pe = n),
      ge !== null ? 0 : ((_e = null), (ye = 0), Ll(), Ke)
    );
  }
  function Wb() {
    for (; ge !== null && !Ye();) Sh(ge);
  }
  function Sh(e) {
    var t = Xp(e.alternate, e, Ln);
    ((e.memoizedProps = e.pendingProps), t === null ? fi(e) : (ge = t));
  }
  function Nh(e) {
    var t = e,
      n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Bp(n, t, t.pendingProps, t.type, void 0, ye);
        break;
      case 11:
        t = Bp(n, t, t.pendingProps, t.type.render, t.ref, ye);
        break;
      case 5:
        fu(t);
      default:
        (Kp(n, t), (t = ge = kf(t, Ln)), (t = Xp(n, t, Ln)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? fi(e) : (ge = t));
  }
  function Sa(e, t, n, r) {
    ((wn = jr = null), fu(t), (fa = null), (ho = 0));
    var o = t.return;
    try {
      if (Ab(e, o, t, n, ye)) {
        ((Ke = 1), Zl(e, Vt(n, e.current)), (ge = null));
        return;
      }
    } catch (l) {
      if (o !== null) throw ((ge = o), l);
      ((Ke = 1), Zl(e, Vt(n, e.current)), (ge = null));
      return;
    }
    t.flags & 32768
      ? (ke || r === 1
          ? (e = !0)
          : va || (ye & 536870912) !== 0
            ? (e = !1)
            : ((er = e = !0),
              (r === 2 || r === 9 || r === 3 || r === 6) &&
                ((r = It.current),
                r !== null && r.tag === 13 && (r.flags |= 16384))),
        jh(t, e))
      : fi(t);
  }
  function fi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        jh(t, er);
        return;
      }
      e = t.return;
      var n = Ob(t.alternate, t, Ln);
      if (n !== null) {
        ge = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        ge = t;
        return;
      }
      ge = t = e;
    } while (t !== null);
    Ke === 0 && (Ke = 5);
  }
  function jh(e, t) {
    do {
      var n = _b(e.alternate, e);
      if (n !== null) {
        ((n.flags &= 32767), (ge = n));
        return;
      }
      if (
        ((n = e.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        ge = e;
        return;
      }
      ge = e = n;
    } while (e !== null);
    ((Ke = 6), (ge = null));
  }
  function Ch(e, t, n, r, o, l, d, g, v) {
    e.cancelPendingCommit = null;
    do pi();
    while (st !== 0);
    if ((Pe & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      if (
        ((l = t.lanes | t.childLanes),
        (l |= Fs),
        jg(e, n, l, d, g, v),
        e === _e && ((ge = _e = null), (ye = 0)),
        (wa = t),
        (rr = e),
        (Tn = n),
        (Xu = l),
        (Gu = o),
        (mh = r),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Qb(ml, function () {
              return (Lh(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (r = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || r)
      ) {
        ((r = L.T), (L.T = null), (o = B.p), (B.p = 2), (d = Pe), (Pe |= 4));
        try {
          Fb(e, t, n);
        } finally {
          ((Pe = d), (B.p = o), (L.T = r));
        }
      }
      ((st = 1), Mh(), Eh(), Ph());
    }
  }
  function Mh() {
    if (st === 1) {
      st = 0;
      var e = rr,
        t = wa,
        n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        ((n = L.T), (L.T = null));
        var r = B.p;
        B.p = 2;
        var o = Pe;
        Pe |= 4;
        try {
          ih(t, e);
          var l = uc,
            d = pf(e.containerInfo),
            g = l.focusedElem,
            v = l.selectionRange;
          if (
            d !== g &&
            g &&
            g.ownerDocument &&
            ff(g.ownerDocument.documentElement, g)
          ) {
            if (v !== null && As(g)) {
              var j = v.start,
                T = v.end;
              if ((T === void 0 && (T = j), "selectionStart" in g))
                ((g.selectionStart = j),
                  (g.selectionEnd = Math.min(T, g.value.length)));
              else {
                var I = g.ownerDocument || document,
                  M = (I && I.defaultView) || window;
                if (M.getSelection) {
                  var P = M.getSelection(),
                    G = g.textContent.length,
                    oe = Math.min(v.start, G),
                    $e = v.end === void 0 ? oe : Math.min(v.end, G);
                  !P.extend && oe > $e && ((d = $e), ($e = oe), (oe = d));
                  var k = df(g, oe),
                    y = df(g, $e);
                  if (
                    k &&
                    y &&
                    (P.rangeCount !== 1 ||
                      P.anchorNode !== k.node ||
                      P.anchorOffset !== k.offset ||
                      P.focusNode !== y.node ||
                      P.focusOffset !== y.offset)
                  ) {
                    var N = I.createRange();
                    (N.setStart(k.node, k.offset),
                      P.removeAllRanges(),
                      oe > $e
                        ? (P.addRange(N), P.extend(y.node, y.offset))
                        : (N.setEnd(y.node, y.offset), P.addRange(N)));
                  }
                }
              }
            }
            for (I = [], P = g; (P = P.parentNode);)
              P.nodeType === 1 &&
                I.push({ element: P, left: P.scrollLeft, top: P.scrollTop });
            for (
              typeof g.focus == "function" && g.focus(), g = 0;
              g < I.length;
              g++
            ) {
              var R = I[g];
              ((R.element.scrollLeft = R.left), (R.element.scrollTop = R.top));
            }
          }
          ((ji = !!sc), (uc = sc = null));
        } finally {
          ((Pe = o), (B.p = r), (L.T = n));
        }
      }
      ((e.current = t), (st = 2));
    }
  }
  function Eh() {
    if (st === 2) {
      st = 0;
      var e = rr,
        t = wa,
        n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        ((n = L.T), (L.T = null));
        var r = B.p;
        B.p = 2;
        var o = Pe;
        Pe |= 4;
        try {
          nh(e, t.alternate, t);
        } finally {
          ((Pe = o), (B.p = r), (L.T = n));
        }
      }
      st = 3;
    }
  }
  function Ph() {
    if (st === 4 || st === 3) {
      ((st = 0), mn());
      var e = rr,
        t = wa,
        n = Tn,
        r = mh;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (st = 5)
        : ((st = 0), (wa = rr = null), zh(e, e.pendingLanes));
      var o = e.pendingLanes;
      if (
        (o === 0 && (nr = null),
        ms(n),
        (t = t.stateNode),
        Lt && typeof Lt.onCommitFiberRoot == "function")
      )
        try {
          Lt.onCommitFiberRoot(Ka, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (r !== null) {
        ((t = L.T), (o = B.p), (B.p = 2), (L.T = null));
        try {
          for (var l = e.onRecoverableError, d = 0; d < r.length; d++) {
            var g = r[d];
            l(g.value, { componentStack: g.stack });
          }
        } finally {
          ((L.T = t), (B.p = o));
        }
      }
      ((Tn & 3) !== 0 && pi(),
        dn(e),
        (o = e.pendingLanes),
        (n & 261930) !== 0 && (o & 42) !== 0
          ? e === Ku
            ? Lo++
            : ((Lo = 0), (Ku = e))
          : (Lo = 0),
        To(0));
    }
  }
  function zh(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), fo(t)));
  }
  function pi() {
    return (Mh(), Eh(), Ph(), Lh());
  }
  function Lh() {
    if (st !== 5) return !1;
    var e = rr,
      t = Xu;
    Xu = 0;
    var n = ms(Tn),
      r = L.T,
      o = B.p;
    try {
      ((B.p = 32 > n ? 32 : n), (L.T = null), (n = Gu), (Gu = null));
      var l = rr,
        d = Tn;
      if (((st = 0), (wa = rr = null), (Tn = 0), (Pe & 6) !== 0))
        throw Error(s(331));
      var g = Pe;
      if (
        ((Pe |= 4),
        fh(l.current),
        uh(l, l.current, d, n),
        (Pe = g),
        To(0, !1),
        Lt && typeof Lt.onPostCommitFiberRoot == "function")
      )
        try {
          Lt.onPostCommitFiberRoot(Ka, l);
        } catch {}
      return !0;
    } finally {
      ((B.p = o), (L.T = r), zh(e, t));
    }
  }
  function Th(e, t, n) {
    ((t = Vt(n, t)),
      (t = Mu(e.stateNode, t, 2)),
      (e = Qn(e, t, 2)),
      e !== null && (Ya(e, 2), dn(e)));
  }
  function Te(e, t, n) {
    if (e.tag === 3) Th(e, e, n);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          Th(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (nr === null || !nr.has(r)))
          ) {
            ((e = Vt(n, e)),
              (n = Rp(2)),
              (r = Qn(t, n, 2)),
              r !== null && (Ap(n, r, t, e), Ya(r, 2), dn(r)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ju(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Hb();
      var o = new Set();
      r.set(t, o);
    } else ((o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o)));
    o.has(n) ||
      ((Uu = !0), o.add(n), (e = Xb.bind(null, e, t, n)), t.then(e, e));
  }
  function Xb(e, t, n) {
    var r = e.pingCache;
    (r !== null && r.delete(t),
      (e.pingedLanes |= e.suspendedLanes & n),
      (e.warmLanes &= ~n),
      _e === e &&
        (ye & n) === n &&
        (Ke === 4 || (Ke === 3 && (ye & 62914560) === ye && 300 > bt() - ii)
          ? (Pe & 2) === 0 && ka(e, 0)
          : (qu |= n),
        ya === ye && (ya = 0)),
      dn(e));
  }
  function Rh(e, t) {
    (t === 0 && (t = Cd()), (e = kr(e, t)), e !== null && (Ya(e, t), dn(e)));
  }
  function Gb(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), Rh(e, n));
  }
  function Kb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var r = e.stateNode,
          o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      case 22:
        r = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    (r !== null && r.delete(t), Rh(e, n));
  }
  function Qb(e, t) {
    return se(e, t);
  }
  var hi = null,
    Na = null,
    Zu = !1,
    mi = !1,
    ec = !1,
    or = 0;
  function dn(e) {
    (e !== Na &&
      e.next === null &&
      (Na === null ? (hi = Na = e) : (Na = Na.next = e)),
      (mi = !0),
      Zu || ((Zu = !0), Jb()));
  }
  function To(e, t) {
    if (!ec && mi) {
      ec = !0;
      do
        for (var n = !1, r = hi; r !== null;) {
          if (e !== 0) {
            var o = r.pendingLanes;
            if (o === 0) var l = 0;
            else {
              var d = r.suspendedLanes,
                g = r.pingedLanes;
              ((l = (1 << (31 - Tt(42 | e) + 1)) - 1),
                (l &= o & ~(d & ~g)),
                (l = l & 201326741 ? (l & 201326741) | 1 : l ? l | 2 : 0));
            }
            l !== 0 && ((n = !0), Oh(r, l));
          } else
            ((l = ye),
              (l = vl(
                r,
                r === _e ? l : 0,
                r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
              )),
              (l & 3) === 0 || Qa(r, l) || ((n = !0), Oh(r, l)));
          r = r.next;
        }
      while (n);
      ec = !1;
    }
  }
  function Yb() {
    Ah();
  }
  function Ah() {
    mi = Zu = !1;
    var e = 0;
    or !== 0 && s1() && (e = or);
    for (var t = bt(), n = null, r = hi; r !== null;) {
      var o = r.next,
        l = Ih(r, t);
      (l === 0
        ? ((r.next = null),
          n === null ? (hi = o) : (n.next = o),
          o === null && (Na = n))
        : ((n = r), (e !== 0 || (l & 3) !== 0) && (mi = !0)),
        (r = o));
    }
    ((st !== 0 && st !== 5) || To(e), or !== 0 && (or = 0));
  }
  function Ih(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        o = e.expirationTimes,
        l = e.pendingLanes & -62914561;
      0 < l;
    ) {
      var d = 31 - Tt(l),
        g = 1 << d,
        v = o[d];
      (v === -1
        ? ((g & n) === 0 || (g & r) !== 0) && (o[d] = Ng(g, t))
        : v <= t && (e.expiredLanes |= g),
        (l &= ~g));
    }
    if (
      ((t = _e),
      (n = ye),
      (n = vl(
        e,
        e === t ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (r = e.callbackNode),
      n === 0 ||
        (e === t && (Le === 2 || Le === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        r !== null && r !== null && ze(r),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((n & 3) === 0 || Qa(e, n)) {
      if (((t = n & -n), t === e.callbackPriority)) return t;
      switch ((r !== null && ze(r), ms(n))) {
        case 2:
        case 8:
          n = Nd;
          break;
        case 32:
          n = ml;
          break;
        case 268435456:
          n = jd;
          break;
        default:
          n = ml;
      }
      return (
        (r = $h.bind(null, e)),
        (n = se(n, r)),
        (e.callbackPriority = t),
        (e.callbackNode = n),
        t
      );
    }
    return (
      r !== null && r !== null && ze(r),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function $h(e, t) {
    if (st !== 0 && st !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var n = e.callbackNode;
    if (pi() && e.callbackNode !== n) return null;
    var r = ye;
    return (
      (r = vl(
        e,
        e === _e ? r : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      r === 0
        ? null
        : (bh(e, r, t),
          Ih(e, bt()),
          e.callbackNode != null && e.callbackNode === n
            ? $h.bind(null, e)
            : null)
    );
  }
  function Oh(e, t) {
    if (pi()) return null;
    bh(e, t, !0);
  }
  function Jb() {
    c1(function () {
      (Pe & 6) !== 0 ? se(Sd, Yb) : Ah();
    });
  }
  function tc() {
    if (or === 0) {
      var e = ua;
      (e === 0 && ((e = gl), (gl <<= 1), (gl & 261888) === 0 && (gl = 256)),
        (or = e));
    }
    return or;
  }
  function _h(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Sl("" + e);
  }
  function Fh(e, t) {
    var n = t.ownerDocument.createElement("input");
    return (
      (n.name = t.name),
      (n.value = t.value),
      e.id && n.setAttribute("form", e.id),
      t.parentNode.insertBefore(n, t),
      (e = new FormData(e)),
      n.parentNode.removeChild(n),
      e
    );
  }
  function Zb(e, t, n, r, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var l = _h((o[kt] || null).action),
        d = r.submitter;
      d &&
        ((t = (t = d[kt] || null)
          ? _h(t.formAction)
          : d.getAttribute("formAction")),
        t !== null && ((l = t), (d = null)));
      var g = new Ml("action", "action", null, r, o);
      e.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (r.defaultPrevented) {
                if (or !== 0) {
                  var v = d ? Fh(o, d) : new FormData(o);
                  wu(
                    n,
                    { pending: !0, data: v, method: o.method, action: l },
                    null,
                    v,
                  );
                }
              } else
                typeof l == "function" &&
                  (g.preventDefault(),
                  (v = d ? Fh(o, d) : new FormData(o)),
                  wu(
                    n,
                    { pending: !0, data: v, method: o.method, action: l },
                    l,
                    v,
                  ));
            },
            currentTarget: o,
          },
        ],
      });
    }
  }
  for (var nc = 0; nc < _s.length; nc++) {
    var rc = _s[nc],
      e1 = rc.toLowerCase(),
      t1 = rc[0].toUpperCase() + rc.slice(1);
    Zt(e1, "on" + t1);
  }
  (Zt(gf, "onAnimationEnd"),
    Zt(bf, "onAnimationIteration"),
    Zt(xf, "onAnimationStart"),
    Zt("dblclick", "onDoubleClick"),
    Zt("focusin", "onFocus"),
    Zt("focusout", "onBlur"),
    Zt(bb, "onTransitionRun"),
    Zt(xb, "onTransitionStart"),
    Zt(vb, "onTransitionCancel"),
    Zt(vf, "onTransitionEnd"),
    Kr("onMouseEnter", ["mouseout", "mouseover"]),
    Kr("onMouseLeave", ["mouseout", "mouseover"]),
    Kr("onPointerEnter", ["pointerout", "pointerover"]),
    Kr("onPointerLeave", ["pointerout", "pointerover"]),
    xr(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    xr(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    xr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    xr(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    xr(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    xr(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Ro =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    n1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ro),
    );
  function Dh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        o = r.event;
      r = r.listeners;
      e: {
        var l = void 0;
        if (t)
          for (var d = r.length - 1; 0 <= d; d--) {
            var g = r[d],
              v = g.instance,
              j = g.currentTarget;
            if (((g = g.listener), v !== l && o.isPropagationStopped()))
              break e;
            ((l = g), (o.currentTarget = j));
            try {
              l(o);
            } catch (T) {
              zl(T);
            }
            ((o.currentTarget = null), (l = v));
          }
        else
          for (d = 0; d < r.length; d++) {
            if (
              ((g = r[d]),
              (v = g.instance),
              (j = g.currentTarget),
              (g = g.listener),
              v !== l && o.isPropagationStopped())
            )
              break e;
            ((l = g), (o.currentTarget = j));
            try {
              l(o);
            } catch (T) {
              zl(T);
            }
            ((o.currentTarget = null), (l = v));
          }
      }
    }
  }
  function be(e, t) {
    var n = t[gs];
    n === void 0 && (n = t[gs] = new Set());
    var r = e + "__bubble";
    n.has(r) || (Bh(t, e, 2, !1), n.add(r));
  }
  function ac(e, t, n) {
    var r = 0;
    (t && (r |= 4), Bh(n, e, r, t));
  }
  var gi = "_reactListening" + Math.random().toString(36).slice(2);
  function oc(e) {
    if (!e[gi]) {
      ((e[gi] = !0),
        Rd.forEach(function (n) {
          n !== "selectionchange" && (n1.has(n) || ac(n, !1, e), ac(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[gi] || ((t[gi] = !0), ac("selectionchange", !1, t));
    }
  }
  function Bh(e, t, n, r) {
    switch (g0(t)) {
      case 2:
        var o = z1;
        break;
      case 8:
        o = L1;
        break;
      default:
        o = yc;
    }
    ((n = o.bind(null, t, n, e)),
      (o = void 0),
      !js ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (o = !0),
      r
        ? o !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: o })
          : e.addEventListener(t, n, !0)
        : o !== void 0
          ? e.addEventListener(t, n, { passive: o })
          : e.addEventListener(t, n, !1));
  }
  function lc(e, t, n, r, o) {
    var l = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var d = r.tag;
        if (d === 3 || d === 4) {
          var g = r.stateNode.containerInfo;
          if (g === o) break;
          if (d === 4)
            for (d = r.return; d !== null;) {
              var v = d.tag;
              if ((v === 3 || v === 4) && d.stateNode.containerInfo === o)
                return;
              d = d.return;
            }
          for (; g !== null;) {
            if (((d = Wr(g)), d === null)) return;
            if (((v = d.tag), v === 5 || v === 6 || v === 26 || v === 27)) {
              r = l = d;
              continue e;
            }
            g = g.parentNode;
          }
        }
        r = r.return;
      }
    qd(function () {
      var j = l,
        T = Ss(n),
        I = [];
      e: {
        var M = yf.get(e);
        if (M !== void 0) {
          var P = Ml,
            G = e;
          switch (e) {
            case "keypress":
              if (jl(n) === 0) break e;
            case "keydown":
            case "keyup":
              P = Kg;
              break;
            case "focusin":
              ((G = "focus"), (P = Ps));
              break;
            case "focusout":
              ((G = "blur"), (P = Ps));
              break;
            case "beforeblur":
            case "afterblur":
              P = Ps;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              P = Gd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = Og;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = Jg;
              break;
            case gf:
            case bf:
            case xf:
              P = Dg;
              break;
            case vf:
              P = eb;
              break;
            case "scroll":
            case "scrollend":
              P = Ig;
              break;
            case "wheel":
              P = nb;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = Hg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = Qd;
              break;
            case "toggle":
            case "beforetoggle":
              P = ab;
          }
          var oe = (t & 4) !== 0,
            $e = !oe && (e === "scroll" || e === "scrollend"),
            k = oe ? (M !== null ? M + "Capture" : null) : M;
          oe = [];
          for (var y = j, N; y !== null;) {
            var R = y;
            if (
              ((N = R.stateNode),
              (R = R.tag),
              (R !== 5 && R !== 26 && R !== 27) ||
                N === null ||
                k === null ||
                ((R = eo(y, k)), R != null && oe.push(Ao(y, R, N))),
              $e)
            )
              break;
            y = y.return;
          }
          0 < oe.length &&
            ((M = new P(M, G, null, n, T)),
            I.push({ event: M, listeners: oe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((M = e === "mouseover" || e === "pointerover"),
            (P = e === "mouseout" || e === "pointerout"),
            M &&
              n !== ks &&
              (G = n.relatedTarget || n.fromElement) &&
              (Wr(G) || G[qr]))
          )
            break e;
          if (
            (P || M) &&
            ((M =
              T.window === T
                ? T
                : (M = T.ownerDocument)
                  ? M.defaultView || M.parentWindow
                  : window),
            P
              ? ((G = n.relatedTarget || n.toElement),
                (P = j),
                (G = G ? Wr(G) : null),
                G !== null &&
                  (($e = m(G)),
                  (oe = G.tag),
                  G !== $e || (oe !== 5 && oe !== 27 && oe !== 6)) &&
                  (G = null))
              : ((P = null), (G = j)),
            P !== G)
          ) {
            if (
              ((oe = Gd),
              (R = "onMouseLeave"),
              (k = "onMouseEnter"),
              (y = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((oe = Qd),
                (R = "onPointerLeave"),
                (k = "onPointerEnter"),
                (y = "pointer")),
              ($e = P == null ? M : Za(P)),
              (N = G == null ? M : Za(G)),
              (M = new oe(R, y + "leave", P, n, T)),
              (M.target = $e),
              (M.relatedTarget = N),
              (R = null),
              Wr(T) === j &&
                ((oe = new oe(k, y + "enter", G, n, T)),
                (oe.target = N),
                (oe.relatedTarget = $e),
                (R = oe)),
              ($e = R),
              P && G)
            )
              t: {
                for (oe = r1, k = P, y = G, N = 0, R = k; R; R = oe(R)) N++;
                R = 0;
                for (var te = y; te; te = oe(te)) R++;
                for (; 0 < N - R;) ((k = oe(k)), N--);
                for (; 0 < R - N;) ((y = oe(y)), R--);
                for (; N--;) {
                  if (k === y || (y !== null && k === y.alternate)) {
                    oe = k;
                    break t;
                  }
                  ((k = oe(k)), (y = oe(y)));
                }
                oe = null;
              }
            else oe = null;
            (P !== null && Hh(I, M, P, oe, !1),
              G !== null && $e !== null && Hh(I, $e, G, oe, !0));
          }
        }
        e: {
          if (
            ((M = j ? Za(j) : window),
            (P = M.nodeName && M.nodeName.toLowerCase()),
            P === "select" || (P === "input" && M.type === "file"))
          )
            var Me = af;
          else if (nf(M))
            if (of) Me = hb;
            else {
              Me = fb;
              var Q = db;
            }
          else
            ((P = M.nodeName),
              !P ||
              P.toLowerCase() !== "input" ||
              (M.type !== "checkbox" && M.type !== "radio")
                ? j && ws(j.elementType) && (Me = af)
                : (Me = pb));
          if (Me && (Me = Me(e, j))) {
            rf(I, Me, n, T);
            break e;
          }
          (Q && Q(e, M, j),
            e === "focusout" &&
              j &&
              M.type === "number" &&
              j.memoizedProps.value != null &&
              ys(M, "number", M.value));
        }
        switch (((Q = j ? Za(j) : window), e)) {
          case "focusin":
            (nf(Q) || Q.contentEditable === "true") &&
              ((ta = Q), (Is = j), (so = null));
            break;
          case "focusout":
            so = Is = ta = null;
            break;
          case "mousedown":
            $s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (($s = !1), hf(I, n, T));
            break;
          case "selectionchange":
            if (gb) break;
          case "keydown":
          case "keyup":
            hf(I, n, T);
        }
        var he;
        if (Ls)
          e: {
            switch (e) {
              case "compositionstart":
                var we = "onCompositionStart";
                break e;
              case "compositionend":
                we = "onCompositionEnd";
                break e;
              case "compositionupdate":
                we = "onCompositionUpdate";
                break e;
            }
            we = void 0;
          }
        else
          ea
            ? ef(e, n) && (we = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (we = "onCompositionStart");
        (we &&
          (Yd &&
            n.locale !== "ko" &&
            (ea || we !== "onCompositionStart"
              ? we === "onCompositionEnd" && ea && (he = Wd())
              : ((Vn = T),
                (Cs = "value" in Vn ? Vn.value : Vn.textContent),
                (ea = !0))),
          (Q = bi(j, we)),
          0 < Q.length &&
            ((we = new Kd(we, e, null, n, T)),
            I.push({ event: we, listeners: Q }),
            he
              ? (we.data = he)
              : ((he = tf(n)), he !== null && (we.data = he)))),
          (he = lb ? ib(e, n) : sb(e, n)) &&
            ((we = bi(j, "onBeforeInput")),
            0 < we.length &&
              ((Q = new Kd("onBeforeInput", "beforeinput", null, n, T)),
              I.push({ event: Q, listeners: we }),
              (Q.data = he))),
          Zb(I, e, j, n, T));
      }
      Dh(I, t);
    });
  }
  function Ao(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function bi(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
      var o = e,
        l = o.stateNode;
      if (
        ((o = o.tag),
        (o !== 5 && o !== 26 && o !== 27) ||
          l === null ||
          ((o = eo(e, n)),
          o != null && r.unshift(Ao(e, o, l)),
          (o = eo(e, t)),
          o != null && r.push(Ao(e, o, l))),
        e.tag === 3)
      )
        return r;
      e = e.return;
    }
    return [];
  }
  function r1(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Hh(e, t, n, r, o) {
    for (var l = t._reactName, d = []; n !== null && n !== r;) {
      var g = n,
        v = g.alternate,
        j = g.stateNode;
      if (((g = g.tag), v !== null && v === r)) break;
      ((g !== 5 && g !== 26 && g !== 27) ||
        j === null ||
        ((v = j),
        o
          ? ((j = eo(n, l)), j != null && d.unshift(Ao(n, j, v)))
          : o || ((j = eo(n, l)), j != null && d.push(Ao(n, j, v)))),
        (n = n.return));
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var a1 = /\r\n?/g,
    o1 = /\u0000|\uFFFD/g;
  function Vh(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        a1,
        `
`,
      )
      .replace(o1, "");
  }
  function Uh(e, t) {
    return ((t = Vh(t)), Vh(e) === t);
  }
  function Ie(e, t, n, r, o, l) {
    switch (n) {
      case "children":
        typeof r == "string"
          ? t === "body" || (t === "textarea" && r === "") || Yr(e, r)
          : (typeof r == "number" || typeof r == "bigint") &&
            t !== "body" &&
            Yr(e, "" + r);
        break;
      case "className":
        wl(e, "class", r);
        break;
      case "tabIndex":
        wl(e, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wl(e, n, r);
        break;
      case "style":
        Vd(e, r, l);
        break;
      case "data":
        if (t !== "object") {
          wl(e, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (
          r == null ||
          typeof r == "function" ||
          typeof r == "symbol" ||
          typeof r == "boolean"
        ) {
          e.removeAttribute(n);
          break;
        }
        ((r = Sl("" + r)), e.setAttribute(n, r));
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof l == "function" &&
            (n === "formAction"
              ? (t !== "input" && Ie(e, t, "name", o.name, o, null),
                Ie(e, t, "formEncType", o.formEncType, o, null),
                Ie(e, t, "formMethod", o.formMethod, o, null),
                Ie(e, t, "formTarget", o.formTarget, o, null))
              : (Ie(e, t, "encType", o.encType, o, null),
                Ie(e, t, "method", o.method, o, null),
                Ie(e, t, "target", o.target, o, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(n);
          break;
        }
        ((r = Sl("" + r)), e.setAttribute(n, r));
        break;
      case "onClick":
        r != null && (e.onclick = bn);
        break;
      case "onScroll":
        r != null && be("scroll", e);
        break;
      case "onScrollEnd":
        r != null && be("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
          if (((n = r.__html), n != null)) {
            if (o.children != null) throw Error(s(60));
            e.innerHTML = n;
          }
        }
        break;
      case "multiple":
        e.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        e.muted = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          r == null ||
          typeof r == "function" ||
          typeof r == "boolean" ||
          typeof r == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((n = Sl("" + r)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        r != null && typeof r != "function" && typeof r != "symbol"
          ? e.setAttribute(n, "" + r)
          : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r && typeof r != "function" && typeof r != "symbol"
          ? e.setAttribute(n, "")
          : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        r === !0
          ? e.setAttribute(n, "")
          : r !== !1 &&
              r != null &&
              typeof r != "function" &&
              typeof r != "symbol"
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        !isNaN(r) &&
        1 <= r
          ? e.setAttribute(n, r)
          : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r)
          ? e.removeAttribute(n)
          : e.setAttribute(n, r);
        break;
      case "popover":
        (be("beforetoggle", e), be("toggle", e), yl(e, "popover", r));
        break;
      case "xlinkActuate":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
        break;
      case "xlinkArcrole":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
        break;
      case "xlinkRole":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
        break;
      case "xlinkShow":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
        break;
      case "xlinkTitle":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
        break;
      case "xlinkType":
        gn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
        break;
      case "xmlBase":
        gn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
        break;
      case "xmlLang":
        gn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
        break;
      case "xmlSpace":
        gn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
        break;
      case "is":
        yl(e, "is", r);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = Rg.get(n) || n), yl(e, n, r));
    }
  }
  function ic(e, t, n, r, o, l) {
    switch (n) {
      case "style":
        Vd(e, r, l);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
          if (((n = r.__html), n != null)) {
            if (o.children != null) throw Error(s(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof r == "string"
          ? Yr(e, r)
          : (typeof r == "number" || typeof r == "bigint") && Yr(e, "" + r);
        break;
      case "onScroll":
        r != null && be("scroll", e);
        break;
      case "onScrollEnd":
        r != null && be("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = bn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Ad.hasOwnProperty(n))
          e: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((o = n.endsWith("Capture")),
              (t = n.slice(2, o ? n.length - 7 : void 0)),
              (l = e[kt] || null),
              (l = l != null ? l[n] : null),
              typeof l == "function" && e.removeEventListener(t, l, o),
              typeof r == "function")
            ) {
              (typeof l != "function" &&
                l !== null &&
                (n in e
                  ? (e[n] = null)
                  : e.hasAttribute(n) && e.removeAttribute(n)),
                e.addEventListener(t, r, o));
              break e;
            }
            n in e
              ? (e[n] = r)
              : r === !0
                ? e.setAttribute(n, "")
                : yl(e, n, r);
          }
    }
  }
  function gt(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (be("error", e), be("load", e));
        var r = !1,
          o = !1,
          l;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var d = n[l];
            if (d != null)
              switch (l) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Ie(e, t, l, d, n, null);
              }
          }
        (o && Ie(e, t, "srcSet", n.srcSet, n, null),
          r && Ie(e, t, "src", n.src, n, null));
        return;
      case "input":
        be("invalid", e);
        var g = (l = d = o = null),
          v = null,
          j = null;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var T = n[r];
            if (T != null)
              switch (r) {
                case "name":
                  o = T;
                  break;
                case "type":
                  d = T;
                  break;
                case "checked":
                  v = T;
                  break;
                case "defaultChecked":
                  j = T;
                  break;
                case "value":
                  l = T;
                  break;
                case "defaultValue":
                  g = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null) throw Error(s(137, t));
                  break;
                default:
                  Ie(e, t, r, T, n, null);
              }
          }
        Fd(e, l, g, v, j, d, o, !1);
        return;
      case "select":
        (be("invalid", e), (r = d = l = null));
        for (o in n)
          if (n.hasOwnProperty(o) && ((g = n[o]), g != null))
            switch (o) {
              case "value":
                l = g;
                break;
              case "defaultValue":
                d = g;
                break;
              case "multiple":
                r = g;
              default:
                Ie(e, t, o, g, n, null);
            }
        ((t = l),
          (n = d),
          (e.multiple = !!r),
          t != null ? Qr(e, !!r, t, !1) : n != null && Qr(e, !!r, n, !0));
        return;
      case "textarea":
        (be("invalid", e), (l = o = r = null));
        for (d in n)
          if (n.hasOwnProperty(d) && ((g = n[d]), g != null))
            switch (d) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                o = g;
                break;
              case "children":
                l = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(s(91));
                break;
              default:
                Ie(e, t, d, g, n, null);
            }
        Bd(e, r, o, l);
        return;
      case "option":
        for (v in n)
          n.hasOwnProperty(v) &&
            ((r = n[v]), r != null) &&
            (v === "selected"
              ? (e.selected =
                  r && typeof r != "function" && typeof r != "symbol")
              : Ie(e, t, v, r, n, null));
        return;
      case "dialog":
        (be("beforetoggle", e),
          be("toggle", e),
          be("cancel", e),
          be("close", e));
        break;
      case "iframe":
      case "object":
        be("load", e);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Ro.length; r++) be(Ro[r], e);
        break;
      case "image":
        (be("error", e), be("load", e));
        break;
      case "details":
        be("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (be("error", e), be("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (j in n)
          if (n.hasOwnProperty(j) && ((r = n[j]), r != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Ie(e, t, j, r, n, null);
            }
        return;
      default:
        if (ws(t)) {
          for (T in n)
            n.hasOwnProperty(T) &&
              ((r = n[T]), r !== void 0 && ic(e, t, T, r, n, void 0));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && ((r = n[g]), r != null && Ie(e, t, g, r, n, null));
  }
  function l1(e, t, n, r) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null,
          l = null,
          d = null,
          g = null,
          v = null,
          j = null,
          T = null;
        for (P in n) {
          var I = n[P];
          if (n.hasOwnProperty(P) && I != null)
            switch (P) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = I;
              default:
                r.hasOwnProperty(P) || Ie(e, t, P, null, r, I);
            }
        }
        for (var M in r) {
          var P = r[M];
          if (((I = n[M]), r.hasOwnProperty(M) && (P != null || I != null)))
            switch (M) {
              case "type":
                l = P;
                break;
              case "name":
                o = P;
                break;
              case "checked":
                j = P;
                break;
              case "defaultChecked":
                T = P;
                break;
              case "value":
                d = P;
                break;
              case "defaultValue":
                g = P;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null) throw Error(s(137, t));
                break;
              default:
                P !== I && Ie(e, t, M, P, r, I);
            }
        }
        vs(e, d, g, v, j, T, l, o);
        return;
      case "select":
        P = d = g = M = null;
        for (l in n)
          if (((v = n[l]), n.hasOwnProperty(l) && v != null))
            switch (l) {
              case "value":
                break;
              case "multiple":
                P = v;
              default:
                r.hasOwnProperty(l) || Ie(e, t, l, null, r, v);
            }
        for (o in r)
          if (
            ((l = r[o]),
            (v = n[o]),
            r.hasOwnProperty(o) && (l != null || v != null))
          )
            switch (o) {
              case "value":
                M = l;
                break;
              case "defaultValue":
                g = l;
                break;
              case "multiple":
                d = l;
              default:
                l !== v && Ie(e, t, o, l, r, v);
            }
        ((t = g),
          (n = d),
          (r = P),
          M != null
            ? Qr(e, !!n, M, !1)
            : !!r != !!n &&
              (t != null ? Qr(e, !!n, t, !0) : Qr(e, !!n, n ? [] : "", !1)));
        return;
      case "textarea":
        P = M = null;
        for (g in n)
          if (
            ((o = n[g]),
            n.hasOwnProperty(g) && o != null && !r.hasOwnProperty(g))
          )
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ie(e, t, g, null, r, o);
            }
        for (d in r)
          if (
            ((o = r[d]),
            (l = n[d]),
            r.hasOwnProperty(d) && (o != null || l != null))
          )
            switch (d) {
              case "value":
                M = o;
                break;
              case "defaultValue":
                P = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                o !== l && Ie(e, t, d, o, r, l);
            }
        Dd(e, M, P);
        return;
      case "option":
        for (var G in n)
          ((M = n[G]),
            n.hasOwnProperty(G) &&
              M != null &&
              !r.hasOwnProperty(G) &&
              (G === "selected" ? (e.selected = !1) : Ie(e, t, G, null, r, M)));
        for (v in r)
          ((M = r[v]),
            (P = n[v]),
            r.hasOwnProperty(v) &&
              M !== P &&
              (M != null || P != null) &&
              (v === "selected"
                ? (e.selected =
                    M && typeof M != "function" && typeof M != "symbol")
                : Ie(e, t, v, M, r, P)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var oe in n)
          ((M = n[oe]),
            n.hasOwnProperty(oe) &&
              M != null &&
              !r.hasOwnProperty(oe) &&
              Ie(e, t, oe, null, r, M));
        for (j in r)
          if (
            ((M = r[j]),
            (P = n[j]),
            r.hasOwnProperty(j) && M !== P && (M != null || P != null))
          )
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null) throw Error(s(137, t));
                break;
              default:
                Ie(e, t, j, M, r, P);
            }
        return;
      default:
        if (ws(t)) {
          for (var $e in n)
            ((M = n[$e]),
              n.hasOwnProperty($e) &&
                M !== void 0 &&
                !r.hasOwnProperty($e) &&
                ic(e, t, $e, void 0, r, M));
          for (T in r)
            ((M = r[T]),
              (P = n[T]),
              !r.hasOwnProperty(T) ||
                M === P ||
                (M === void 0 && P === void 0) ||
                ic(e, t, T, M, r, P));
          return;
        }
    }
    for (var k in n)
      ((M = n[k]),
        n.hasOwnProperty(k) &&
          M != null &&
          !r.hasOwnProperty(k) &&
          Ie(e, t, k, null, r, M));
    for (I in r)
      ((M = r[I]),
        (P = n[I]),
        !r.hasOwnProperty(I) ||
          M === P ||
          (M == null && P == null) ||
          Ie(e, t, I, M, r, P));
  }
  function qh(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function i1() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0;
        r < n.length;
        r++
      ) {
        var o = n[r],
          l = o.transferSize,
          d = o.initiatorType,
          g = o.duration;
        if (l && g && qh(d)) {
          for (d = 0, g = o.responseEnd, r += 1; r < n.length; r++) {
            var v = n[r],
              j = v.startTime;
            if (j > g) break;
            var T = v.transferSize,
              I = v.initiatorType;
            T &&
              qh(I) &&
              ((v = v.responseEnd), (d += T * (v < g ? 1 : (g - j) / (v - j))));
          }
          if ((--r, (t += (8 * (l + d)) / (o.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var sc = null,
    uc = null;
  function xi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Wh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Xh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function cc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var dc = null;
  function s1() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === dc
        ? !1
        : ((dc = e), !0)
      : ((dc = null), !1);
  }
  var Gh = typeof setTimeout == "function" ? setTimeout : void 0,
    u1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Kh = typeof Promise == "function" ? Promise : void 0,
    c1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Kh < "u"
          ? function (e) {
              return Kh.resolve(null).then(e).catch(d1);
            }
          : Gh;
  function d1(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function lr(e) {
    return e === "head";
  }
  function Qh(e, t) {
    var n = t,
      r = 0;
    do {
      var o = n.nextSibling;
      if ((e.removeChild(n), o && o.nodeType === 8))
        if (((n = o.data), n === "/$" || n === "/&")) {
          if (r === 0) {
            (e.removeChild(o), Ea(t));
            return;
          }
          r--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          r++;
        else if (n === "html") Io(e.ownerDocument.documentElement);
        else if (n === "head") {
          ((n = e.ownerDocument.head), Io(n));
          for (var l = n.firstChild; l;) {
            var d = l.nextSibling,
              g = l.nodeName;
            (l[Ja] ||
              g === "SCRIPT" ||
              g === "STYLE" ||
              (g === "LINK" && l.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(l),
              (l = d));
          }
        } else n === "body" && Io(e.ownerDocument.body);
      n = o;
    } while (n);
    Ea(t);
  }
  function Yh(e, t) {
    var n = e;
    e = 0;
    do {
      var r = n.nextSibling;
      if (
        (n.nodeType === 1
          ? t
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
            (t
              ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
              : (n.nodeValue = n._stashedText || "")),
        r && r.nodeType === 8)
      )
        if (((n = r.data), n === "/$")) {
          if (e === 0) break;
          e--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || e++;
      n = r;
    } while (n);
  }
  function fc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var n = t;
      switch (((t = t.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (fc(n), bs(n));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function f1(e, t, n, r) {
    for (; e.nodeType === 1;) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (r) {
        if (!e[Ja])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((l = e.getAttribute("rel")),
                (l === "stylesheet" && e.hasAttribute("data-precedence")) ||
                  l !== o.rel ||
                  e.getAttribute("href") !==
                    (o.href == null || o.href === "" ? null : o.href) ||
                  e.getAttribute("crossorigin") !==
                    (o.crossOrigin == null ? null : o.crossOrigin) ||
                  e.getAttribute("title") !==
                    (o.title == null ? null : o.title))
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((l = e.getAttribute("src")),
                (l !== (o.src == null ? null : o.src) ||
                  e.getAttribute("type") !== (o.type == null ? null : o.type) ||
                  e.getAttribute("crossorigin") !==
                    (o.crossOrigin == null ? null : o.crossOrigin)) &&
                  l &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var l = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === l) return e;
      } else return e;
      if (((e = Xt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function p1(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !n) ||
        ((e = Xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Jh(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function pc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function hc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function h1(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading") t();
    else {
      var r = function () {
        (t(), n.removeEventListener("DOMContentLoaded", r));
      };
      (n.addEventListener("DOMContentLoaded", r), (e._reactRetry = r));
    }
  }
  function Xt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var mc = null;
  function Zh(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0) return Xt(e.nextSibling);
          t--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function e0(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else (n !== "/$" && n !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function t0(e, t, n) {
    switch (((t = xi(n)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(s(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(s(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function Io(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    bs(e);
  }
  var Gt = new Map(),
    n0 = new Set();
  function vi(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var Rn = B.d;
  B.d = { f: m1, r: g1, D: b1, C: x1, L: v1, m: y1, X: k1, S: w1, M: S1 };
  function m1() {
    var e = Rn.f(),
      t = ci();
    return e || t;
  }
  function g1(e) {
    var t = Xr(e);
    t !== null && t.tag === 5 && t.type === "form" ? vp(t) : Rn.r(e);
  }
  var ja = typeof document > "u" ? null : document;
  function r0(e, t, n) {
    var r = ja;
    if (r && typeof t == "string" && t) {
      var o = Jt(t);
      ((o = 'link[rel="' + e + '"][href="' + o + '"]'),
        typeof n == "string" && (o += '[crossorigin="' + n + '"]'),
        n0.has(o) ||
          (n0.add(o),
          (e = { rel: e, crossOrigin: n, href: t }),
          r.querySelector(o) === null &&
            ((t = r.createElement("link")),
            gt(t, "link", e),
            ut(t),
            r.head.appendChild(t))));
    }
  }
  function b1(e) {
    (Rn.D(e), r0("dns-prefetch", e, null));
  }
  function x1(e, t) {
    (Rn.C(e, t), r0("preconnect", e, t));
  }
  function v1(e, t, n) {
    Rn.L(e, t, n);
    var r = ja;
    if (r && e && t) {
      var o = 'link[rel="preload"][as="' + Jt(t) + '"]';
      t === "image" && n && n.imageSrcSet
        ? ((o += '[imagesrcset="' + Jt(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (o += '[imagesizes="' + Jt(n.imageSizes) + '"]'))
        : (o += '[href="' + Jt(e) + '"]');
      var l = o;
      switch (t) {
        case "style":
          l = Ca(e);
          break;
        case "script":
          l = Ma(e);
      }
      Gt.has(l) ||
        ((e = C(
          {
            rel: "preload",
            href: t === "image" && n && n.imageSrcSet ? void 0 : e,
            as: t,
          },
          n,
        )),
        Gt.set(l, e),
        r.querySelector(o) !== null ||
          (t === "style" && r.querySelector($o(l))) ||
          (t === "script" && r.querySelector(Oo(l))) ||
          ((t = r.createElement("link")),
          gt(t, "link", e),
          ut(t),
          r.head.appendChild(t)));
    }
  }
  function y1(e, t) {
    Rn.m(e, t);
    var n = ja;
    if (n && e) {
      var r = t && typeof t.as == "string" ? t.as : "script",
        o =
          'link[rel="modulepreload"][as="' + Jt(r) + '"][href="' + Jt(e) + '"]',
        l = o;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          l = Ma(e);
      }
      if (
        !Gt.has(l) &&
        ((e = C({ rel: "modulepreload", href: e }, t)),
        Gt.set(l, e),
        n.querySelector(o) === null)
      ) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Oo(l))) return;
        }
        ((r = n.createElement("link")),
          gt(r, "link", e),
          ut(r),
          n.head.appendChild(r));
      }
    }
  }
  function w1(e, t, n) {
    Rn.S(e, t, n);
    var r = ja;
    if (r && e) {
      var o = Gr(r).hoistableStyles,
        l = Ca(e);
      t = t || "default";
      var d = o.get(l);
      if (!d) {
        var g = { loading: 0, preload: null };
        if ((d = r.querySelector($o(l)))) g.loading = 5;
        else {
          ((e = C({ rel: "stylesheet", href: e, "data-precedence": t }, n)),
            (n = Gt.get(l)) && gc(e, n));
          var v = (d = r.createElement("link"));
          (ut(v),
            gt(v, "link", e),
            (v._p = new Promise(function (j, T) {
              ((v.onload = j), (v.onerror = T));
            })),
            v.addEventListener("load", function () {
              g.loading |= 1;
            }),
            v.addEventListener("error", function () {
              g.loading |= 2;
            }),
            (g.loading |= 4),
            yi(d, t, r));
        }
        ((d = { type: "stylesheet", instance: d, count: 1, state: g }),
          o.set(l, d));
      }
    }
  }
  function k1(e, t) {
    Rn.X(e, t);
    var n = ja;
    if (n && e) {
      var r = Gr(n).hoistableScripts,
        o = Ma(e),
        l = r.get(o);
      l ||
        ((l = n.querySelector(Oo(o))),
        l ||
          ((e = C({ src: e, async: !0 }, t)),
          (t = Gt.get(o)) && bc(e, t),
          (l = n.createElement("script")),
          ut(l),
          gt(l, "link", e),
          n.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        r.set(o, l));
    }
  }
  function S1(e, t) {
    Rn.M(e, t);
    var n = ja;
    if (n && e) {
      var r = Gr(n).hoistableScripts,
        o = Ma(e),
        l = r.get(o);
      l ||
        ((l = n.querySelector(Oo(o))),
        l ||
          ((e = C({ src: e, async: !0, type: "module" }, t)),
          (t = Gt.get(o)) && bc(e, t),
          (l = n.createElement("script")),
          ut(l),
          gt(l, "link", e),
          n.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        r.set(o, l));
    }
  }
  function a0(e, t, n, r) {
    var o = (o = ce.current) ? vi(o) : null;
    if (!o) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((t = Ca(n.href)),
            (n = Gr(o).hoistableStyles),
            (r = n.get(t)),
            r ||
              ((r = { type: "style", instance: null, count: 0, state: null }),
              n.set(t, r)),
            r)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          e = Ca(n.href);
          var l = Gr(o).hoistableStyles,
            d = l.get(e);
          if (
            (d ||
              ((o = o.ownerDocument || o),
              (d = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              l.set(e, d),
              (l = o.querySelector($o(e))) &&
                !l._p &&
                ((d.instance = l), (d.state.loading = 5)),
              Gt.has(e) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                Gt.set(e, n),
                l || N1(o, e, n, d.state))),
            t && r === null)
          )
            throw Error(s(528, ""));
          return d;
        }
        if (t && r !== null) throw Error(s(529, ""));
        return null;
      case "script":
        return (
          (t = n.async),
          (n = n.src),
          typeof n == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Ma(n)),
              (n = Gr(o).hoistableScripts),
              (r = n.get(t)),
              r ||
                ((r = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(t, r)),
              r)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(s(444, e));
    }
  }
  function Ca(e) {
    return 'href="' + Jt(e) + '"';
  }
  function $o(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function o0(e) {
    return C({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function N1(e, t, n, r) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (r.loading = 1)
      : ((t = e.createElement("link")),
        (r.preload = t),
        t.addEventListener("load", function () {
          return (r.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (r.loading |= 2);
        }),
        gt(t, "link", n),
        ut(t),
        e.head.appendChild(t));
  }
  function Ma(e) {
    return '[src="' + Jt(e) + '"]';
  }
  function Oo(e) {
    return "script[async]" + e;
  }
  function l0(e, t, n) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var r = e.querySelector('style[data-href~="' + Jt(n.href) + '"]');
          if (r) return ((t.instance = r), ut(r), r);
          var o = C({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (r = (e.ownerDocument || e).createElement("style")),
            ut(r),
            gt(r, "style", o),
            yi(r, n.precedence, e),
            (t.instance = r)
          );
        case "stylesheet":
          o = Ca(n.href);
          var l = e.querySelector($o(o));
          if (l) return ((t.state.loading |= 4), (t.instance = l), ut(l), l);
          ((r = o0(n)),
            (o = Gt.get(o)) && gc(r, o),
            (l = (e.ownerDocument || e).createElement("link")),
            ut(l));
          var d = l;
          return (
            (d._p = new Promise(function (g, v) {
              ((d.onload = g), (d.onerror = v));
            })),
            gt(l, "link", r),
            (t.state.loading |= 4),
            yi(l, n.precedence, e),
            (t.instance = l)
          );
        case "script":
          return (
            (l = Ma(n.src)),
            (o = e.querySelector(Oo(l)))
              ? ((t.instance = o), ut(o), o)
              : ((r = n),
                (o = Gt.get(l)) && ((r = C({}, n)), bc(r, o)),
                (e = e.ownerDocument || e),
                (o = e.createElement("script")),
                ut(o),
                gt(o, "link", r),
                e.head.appendChild(o),
                (t.instance = o))
          );
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((r = t.instance), (t.state.loading |= 4), yi(r, n.precedence, e));
    return t.instance;
  }
  function yi(e, t, n) {
    for (
      var r = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        o = r.length ? r[r.length - 1] : null,
        l = o,
        d = 0;
      d < r.length;
      d++
    ) {
      var g = r[d];
      if (g.dataset.precedence === t) l = g;
      else if (l !== o) break;
    }
    l
      ? l.parentNode.insertBefore(e, l.nextSibling)
      : ((t = n.nodeType === 9 ? n.head : n), t.insertBefore(e, t.firstChild));
  }
  function gc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function bc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var wi = null;
  function i0(e, t, n) {
    if (wi === null) {
      var r = new Map(),
        o = (wi = new Map());
      o.set(n, r);
    } else ((o = wi), (r = o.get(n)), r || ((r = new Map()), o.set(n, r)));
    if (r.has(e)) return r;
    for (
      r.set(e, null), n = n.getElementsByTagName(e), o = 0;
      o < n.length;
      o++
    ) {
      var l = n[o];
      if (
        !(
          l[Ja] ||
          l[ft] ||
          (e === "link" && l.getAttribute("rel") === "stylesheet")
        ) &&
        l.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var d = l.getAttribute(t) || "";
        d = e + d;
        var g = r.get(d);
        g ? g.push(l) : r.set(d, [l]);
      }
    }
    return r;
  }
  function s0(e, t, n) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        n,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function j1(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function u0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function C1(e, t, n, r) {
    if (
      n.type === "stylesheet" &&
      (typeof r.media != "string" || matchMedia(r.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var o = Ca(r.href),
          l = t.querySelector($o(o));
        if (l) {
          ((t = l._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = ki.bind(e)), t.then(e, e)),
            (n.state.loading |= 4),
            (n.instance = l),
            ut(l));
          return;
        }
        ((l = t.ownerDocument || t),
          (r = o0(r)),
          (o = Gt.get(o)) && gc(r, o),
          (l = l.createElement("link")),
          ut(l));
        var d = l;
        ((d._p = new Promise(function (g, v) {
          ((d.onload = g), (d.onerror = v));
        })),
          gt(l, "link", r),
          (n.instance = l));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(n, t),
        (t = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (e.count++,
          (n = ki.bind(e)),
          t.addEventListener("load", n),
          t.addEventListener("error", n)));
    }
  }
  var xc = 0;
  function M1(e, t) {
    return (
      e.stylesheets && e.count === 0 && Ni(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (n) {
            var r = setTimeout(function () {
              if ((e.stylesheets && Ni(e, e.stylesheets), e.unsuspend)) {
                var l = e.unsuspend;
                ((e.unsuspend = null), l());
              }
            }, 6e4 + t);
            0 < e.imgBytes && xc === 0 && (xc = 62500 * i1());
            var o = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Ni(e, e.stylesheets), e.unsuspend))
                ) {
                  var l = e.unsuspend;
                  ((e.unsuspend = null), l());
                }
              },
              (e.imgBytes > xc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = n),
              function () {
                ((e.unsuspend = null), clearTimeout(r), clearTimeout(o));
              }
            );
          }
        : null
    );
  }
  function ki() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Ni(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var Si = null;
  function Ni(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Si = new Map()),
        t.forEach(E1, e),
        (Si = null),
        ki.call(e)));
  }
  function E1(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Si.get(e);
      if (n) var r = n.get(null);
      else {
        ((n = new Map()), Si.set(e, n));
        for (
          var o = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            l = 0;
          l < o.length;
          l++
        ) {
          var d = o[l];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") &&
            (n.set(d.dataset.precedence, d), (r = d));
        }
        r && n.set(null, r);
      }
      ((o = t.instance),
        (d = o.getAttribute("data-precedence")),
        (l = n.get(d) || r),
        l === r && n.set(null, o),
        n.set(d, o),
        this.count++,
        (r = ki.bind(this)),
        o.addEventListener("load", r),
        o.addEventListener("error", r),
        l
          ? l.parentNode.insertBefore(o, l.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(o, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var _o = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0,
  };
  function P1(e, t, n, r, o, l, d, g, v) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = ps(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = ps(0)),
      (this.hiddenUpdates = ps(null)),
      (this.identifierPrefix = r),
      (this.onUncaughtError = o),
      (this.onCaughtError = l),
      (this.onRecoverableError = d),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map()));
  }
  function c0(e, t, n, r, o, l, d, g, v, j, T, I) {
    return (
      (e = new P1(e, t, n, d, v, j, T, I, g)),
      (t = 1),
      l === !0 && (t |= 24),
      (l = At(3, null, null, t)),
      (e.current = l),
      (l.stateNode = e),
      (t = Ys()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (l.memoizedState = { element: r, isDehydrated: n, cache: t }),
      tu(l),
      e
    );
  }
  function d0(e) {
    return e ? ((e = aa), e) : aa;
  }
  function f0(e, t, n, r, o, l) {
    ((o = d0(o)),
      r.context === null ? (r.context = o) : (r.pendingContext = o),
      (r = Kn(t)),
      (r.payload = { element: n }),
      (l = l === void 0 ? null : l),
      l !== null && (r.callback = l),
      (n = Qn(e, r, t)),
      n !== null && (Et(n, e, t), go(n, e, t)));
  }
  function p0(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function vc(e, t) {
    (p0(e, t), (e = e.alternate) && p0(e, t));
  }
  function h0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = kr(e, 67108864);
      (t !== null && Et(t, e, 67108864), vc(e, 67108864));
    }
  }
  function m0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ft();
      t = hs(t);
      var n = kr(e, t);
      (n !== null && Et(n, e, t), vc(e, t));
    }
  }
  var ji = !0;
  function z1(e, t, n, r) {
    var o = L.T;
    L.T = null;
    var l = B.p;
    try {
      ((B.p = 2), yc(e, t, n, r));
    } finally {
      ((B.p = l), (L.T = o));
    }
  }
  function L1(e, t, n, r) {
    var o = L.T;
    L.T = null;
    var l = B.p;
    try {
      ((B.p = 8), yc(e, t, n, r));
    } finally {
      ((B.p = l), (L.T = o));
    }
  }
  function yc(e, t, n, r) {
    if (ji) {
      var o = wc(r);
      if (o === null) (lc(e, t, r, Ci, n), b0(e, r));
      else if (R1(o, e, t, n, r)) r.stopPropagation();
      else if ((b0(e, r), t & 4 && -1 < T1.indexOf(e))) {
        for (; o !== null;) {
          var l = Xr(o);
          if (l !== null)
            switch (l.tag) {
              case 3:
                if (((l = l.stateNode), l.current.memoizedState.isDehydrated)) {
                  var d = br(l.pendingLanes);
                  if (d !== 0) {
                    var g = l;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; d;) {
                      var v = 1 << (31 - Tt(d));
                      ((g.entanglements[1] |= v), (d &= ~v));
                    }
                    (dn(l), (Pe & 6) === 0 && ((si = bt() + 500), To(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((g = kr(l, 2)), g !== null && Et(g, l, 2), ci(), vc(l, 2));
            }
          if (((l = wc(r)), l === null && lc(e, t, r, Ci, n), l === o)) break;
          o = l;
        }
        o !== null && r.stopPropagation();
      } else lc(e, t, r, null, n);
    }
  }
  function wc(e) {
    return ((e = Ss(e)), kc(e));
  }
  var Ci = null;
  function kc(e) {
    if (((Ci = null), (e = Wr(e)), e !== null)) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (((e = f(t)), e !== null)) return e;
          e = null;
        } else if (n === 31) {
          if (((e = h(t)), e !== null)) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((Ci = e), null);
  }
  function g0(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (bg()) {
          case Sd:
            return 2;
          case Nd:
            return 8;
          case ml:
          case xg:
            return 32;
          case jd:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Sc = !1,
    ir = null,
    sr = null,
    ur = null,
    Fo = new Map(),
    Do = new Map(),
    cr = [],
    T1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function b0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ir = null;
        break;
      case "dragenter":
      case "dragleave":
        sr = null;
        break;
      case "mouseover":
      case "mouseout":
        ur = null;
        break;
      case "pointerover":
      case "pointerout":
        Fo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Do.delete(t.pointerId);
    }
  }
  function Bo(e, t, n, r, o, l) {
    return e === null || e.nativeEvent !== l
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: l,
          targetContainers: [o],
        }),
        t !== null && ((t = Xr(t)), t !== null && h0(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        o !== null && t.indexOf(o) === -1 && t.push(o),
        e);
  }
  function R1(e, t, n, r, o) {
    switch (t) {
      case "focusin":
        return ((ir = Bo(ir, e, t, n, r, o)), !0);
      case "dragenter":
        return ((sr = Bo(sr, e, t, n, r, o)), !0);
      case "mouseover":
        return ((ur = Bo(ur, e, t, n, r, o)), !0);
      case "pointerover":
        var l = o.pointerId;
        return (Fo.set(l, Bo(Fo.get(l) || null, e, t, n, r, o)), !0);
      case "gotpointercapture":
        return (
          (l = o.pointerId),
          Do.set(l, Bo(Do.get(l) || null, e, t, n, r, o)),
          !0
        );
    }
    return !1;
  }
  function x0(e) {
    var t = Wr(e.target);
    if (t !== null) {
      var n = m(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = f(n)), t !== null)) {
            ((e.blockedOn = t),
              Ld(e.priority, function () {
                m0(n);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = h(n)), t !== null)) {
            ((e.blockedOn = t),
              Ld(e.priority, function () {
                m0(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Mi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var n = wc(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((ks = r), n.target.dispatchEvent(r), (ks = null));
      } else return ((t = Xr(n)), t !== null && h0(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function v0(e, t, n) {
    Mi(e) && n.delete(t);
  }
  function A1() {
    ((Sc = !1),
      ir !== null && Mi(ir) && (ir = null),
      sr !== null && Mi(sr) && (sr = null),
      ur !== null && Mi(ur) && (ur = null),
      Fo.forEach(v0),
      Do.forEach(v0));
  }
  function Ei(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Sc ||
        ((Sc = !0),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, A1)));
  }
  var Pi = null;
  function y0(e) {
    Pi !== e &&
      ((Pi = e),
      a.unstable_scheduleCallback(a.unstable_NormalPriority, function () {
        Pi === e && (Pi = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t],
            r = e[t + 1],
            o = e[t + 2];
          if (typeof r != "function") {
            if (kc(r || n) === null) continue;
            break;
          }
          var l = Xr(n);
          l !== null &&
            (e.splice(t, 3),
            (t -= 3),
            wu(l, { pending: !0, data: o, method: n.method, action: r }, r, o));
        }
      }));
  }
  function Ea(e) {
    function t(v) {
      return Ei(v, e);
    }
    (ir !== null && Ei(ir, e),
      sr !== null && Ei(sr, e),
      ur !== null && Ei(ur, e),
      Fo.forEach(t),
      Do.forEach(t));
    for (var n = 0; n < cr.length; n++) {
      var r = cr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < cr.length && ((n = cr[0]), n.blockedOn === null);)
      (x0(n), n.blockedOn === null && cr.shift());
    if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
      for (r = 0; r < n.length; r += 3) {
        var o = n[r],
          l = n[r + 1],
          d = o[kt] || null;
        if (typeof l == "function") d || y0(n);
        else if (d) {
          var g = null;
          if (l && l.hasAttribute("formAction")) {
            if (((o = l), (d = l[kt] || null))) g = d.formAction;
            else if (kc(o) !== null) continue;
          } else g = d.action;
          (typeof g == "function" ? (n[r + 1] = g) : (n.splice(r, 3), (r -= 3)),
            y0(n));
        }
      }
  }
  function w0() {
    function e(l) {
      l.canIntercept &&
        l.info === "react-transition" &&
        l.intercept({
          handler: function () {
            return new Promise(function (d) {
              return (o = d);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (o !== null && (o(), (o = null)), r || setTimeout(n, 20));
    }
    function n() {
      if (!r && !navigation.transition) {
        var l = navigation.currentEntry;
        l &&
          l.url != null &&
          navigation.navigate(l.url, {
            state: l.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var r = !1,
        o = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(n, 100),
        function () {
          ((r = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            o !== null && (o(), (o = null)));
        }
      );
    }
  }
  function Nc(e) {
    this._internalRoot = e;
  }
  ((zi.prototype.render = Nc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(s(409));
      var n = t.current,
        r = Ft();
      f0(n, r, e, t, null, null);
    }),
    (zi.prototype.unmount = Nc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (f0(e.current, 2, null, e, null, null), ci(), (t[qr] = null));
        }
      }));
  function zi(e) {
    this._internalRoot = e;
  }
  zi.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = zd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < cr.length && t !== 0 && t < cr[n].priority; n++);
      (cr.splice(n, 0, e), n === 0 && x0(e));
    }
  };
  var k0 = i.version;
  if (k0 !== "19.2.6") throw Error(s(527, k0, "19.2.6"));
  B.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(s(188))
        : ((e = Object.keys(e).join(",")), Error(s(268, e)));
    return (
      (e = b(t)),
      (e = e !== null ? S(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var I1 = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Li = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Li.isDisabled && Li.supportsFiber)
      try {
        ((Ka = Li.inject(I1)), (Lt = Li));
      } catch {}
  }
  return (
    (Vo.createRoot = function (e, t) {
      if (!p(e)) throw Error(s(299));
      var n = !1,
        r = "",
        o = Pp,
        l = zp,
        d = Lp;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (l = t.onCaughtError),
          t.onRecoverableError !== void 0 && (d = t.onRecoverableError)),
        (t = c0(e, 1, !1, null, null, n, r, null, o, l, d, w0)),
        (e[qr] = t.current),
        oc(e),
        new Nc(t)
      );
    }),
    (Vo.hydrateRoot = function (e, t, n) {
      if (!p(e)) throw Error(s(299));
      var r = !1,
        o = "",
        l = Pp,
        d = zp,
        g = Lp,
        v = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (r = !0),
          n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (l = n.onUncaughtError),
          n.onCaughtError !== void 0 && (d = n.onCaughtError),
          n.onRecoverableError !== void 0 && (g = n.onRecoverableError),
          n.formState !== void 0 && (v = n.formState)),
        (t = c0(e, 1, !0, t, n ?? null, r, o, v, l, d, g, w0)),
        (t.context = d0(null)),
        (n = t.current),
        (r = Ft()),
        (r = hs(r)),
        (o = Kn(r)),
        (o.callback = null),
        Qn(n, o, r),
        (n = r),
        (t.current.lanes = n),
        Ya(t, n),
        dn(t),
        (e[qr] = t.current),
        oc(e),
        new zi(t)
      );
    }),
    (Vo.version = "19.2.6"),
    Vo
  );
}
var O0;
function ix() {
  if (O0) return jc.exports;
  O0 = 1;
  function a() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return (a(), (jc.exports = lx()), jc.exports);
}
var sx = ix();
const ux =
  '@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-300:oklch(80.8% .114 19.571);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-yellow-300:oklch(90.5% .182 98.111);--color-yellow-400:oklch(85.2% .199 91.936);--color-green-500:oklch(72.3% .219 149.579);--color-green-700:oklch(52.7% .154 150.069);--color-sky-200:oklch(90.1% .058 230.902);--color-sky-300:oklch(82.8% .111 230.318);--color-sky-400:oklch(74.6% .16 232.661);--color-sky-500:oklch(68.5% .169 237.323);--color-sky-600:oklch(58.8% .158 241.966);--color-blue-300:oklch(80.9% .105 251.813);--color-blue-900:oklch(37.9% .146 265.522);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-black:#000;--color-white:#fff;--spacing:.25rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tighter:-.05em;--tracking-wide:.025em;--tracking-widest:.1em;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--animate-ping:ping 1s cubic-bezier(0,0,.2,1)infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-1{inset-inline:calc(var(--spacing)*1)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.-top-\\[1px\\]{top:-1px}.top-0{top:calc(var(--spacing)*0)}.top-0\\.5{top:calc(var(--spacing)*.5)}.top-5{top:calc(var(--spacing)*5)}.top-\\[2px\\]{top:2px}.top-\\[5px\\]{top:5px}.top-\\[8px\\]{top:8px}.top-\\[13px\\]{top:13px}.top-\\[20px\\]{top:20px}.top-\\[32px\\]{top:32px}.top-\\[36px\\]{top:36px}.top-\\[37px\\]{top:37px}.top-full{top:100%}.-right-\\[5px\\]{right:-5px}.right-1{right:calc(var(--spacing)*1)}.right-1\\.5{right:calc(var(--spacing)*1.5)}.-bottom-\\[1px\\]{bottom:-1px}.bottom-0{bottom:calc(var(--spacing)*0)}.bottom-1{bottom:calc(var(--spacing)*1)}.bottom-24{bottom:calc(var(--spacing)*24)}.bottom-\\[6px\\]{bottom:6px}.-left-\\[5px\\]{left:-5px}.-left-\\[6px\\]{left:-6px}.left-0{left:calc(var(--spacing)*0)}.left-1{left:calc(var(--spacing)*1)}.left-1\\.5{left:calc(var(--spacing)*1.5)}.left-1\\/2{left:50%}.left-3{left:calc(var(--spacing)*3)}.left-4{left:calc(var(--spacing)*4)}.left-\\[2px\\]{left:2px}.left-\\[13px\\]{left:13px}.left-\\[18px\\]{left:18px}.left-\\[58px\\]{left:58px}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-span-2{grid-column:span 2/span 2}.mx-2{margin-inline:calc(var(--spacing)*2)}.my-1\\.5{margin-block:calc(var(--spacing)*1.5)}.my-2{margin-block:calc(var(--spacing)*2)}.my-3{margin-block:calc(var(--spacing)*3)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-6{margin-top:calc(var(--spacing)*6)}.mt-auto{margin-top:auto}.mr-1{margin-right:calc(var(--spacing)*1)}.mr-6{margin-right:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.ml-1{margin-left:calc(var(--spacing)*1)}.ml-2{margin-left:calc(var(--spacing)*2)}.ml-4{margin-left:calc(var(--spacing)*4)}.ml-5{margin-left:calc(var(--spacing)*5)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.size-3{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.size-6{width:calc(var(--spacing)*6);height:calc(var(--spacing)*6)}.size-\\[9px\\]{width:9px;height:9px}.size-\\[16px\\]{width:16px;height:16px}.h-6{height:calc(var(--spacing)*6)}.h-\\[6px\\]{height:6px}.h-\\[10px\\]{height:10px}.h-\\[16px\\]{height:16px}.h-\\[17px\\]{height:17px}.h-\\[18px\\]{height:18px}.h-\\[19px\\]{height:19px}.h-\\[20px\\]{height:20px}.h-\\[22px\\]{height:22px}.h-\\[23px\\]{height:23px}.h-\\[24px\\]{height:24px}.h-\\[26px\\]{height:26px}.h-\\[27px\\]{height:27px}.h-\\[28px\\]{height:28px}.h-\\[30px\\]{height:30px}.h-\\[31px\\]{height:31px}.h-\\[32px\\]{height:32px}.h-\\[34\\.5px\\]{height:34.5px}.h-\\[38px\\]{height:38px}.h-\\[46px\\]{height:46px}.h-\\[54px\\]{height:54px}.h-\\[62px\\]{height:62px}.h-\\[calc\\(100\\%-32px\\)\\]{height:calc(100% - 32px)}.h-full{height:100%}.h-px{height:1px}.min-h-0{min-height:calc(var(--spacing)*0)}.w-\\[2px\\]{width:2px}.w-\\[3px\\]{width:3px}.w-\\[4px\\]{width:4px}.w-\\[8px\\]{width:8px}.w-\\[10px\\]{width:10px}.w-\\[12px\\]{width:12px}.w-\\[14px\\]{width:14px}.w-\\[15px\\]{width:15px}.w-\\[17px\\]{width:17px}.w-\\[18px\\]{width:18px}.w-\\[25px\\]{width:25px}.w-\\[26px\\]{width:26px}.w-\\[30px\\]{width:30px}.w-\\[36px\\]{width:36px}.w-\\[38px\\]{width:38px}.w-\\[40px\\]{width:40px}.w-\\[44px\\]{width:44px}.w-\\[46px\\]{width:46px}.w-\\[52px\\]{width:52px}.w-\\[56px\\]{width:56px}.w-\\[60px\\]{width:60px}.w-\\[64px\\]{width:64px}.w-\\[66px\\]{width:66px}.w-\\[72px\\]{width:72px}.w-\\[80px\\]{width:80px}.w-\\[90px\\]{width:90px}.w-\\[92px\\]{width:92px}.w-\\[96px\\]{width:96px}.w-\\[104px\\]{width:104px}.w-\\[110px\\]{width:110px}.w-\\[112px\\]{width:112px}.w-\\[114px\\]{width:114px}.w-\\[122px\\]{width:122px}.w-\\[124px\\]{width:124px}.w-\\[130px\\]{width:130px}.w-\\[136px\\]{width:136px}.w-\\[142px\\]{width:142px}.w-\\[146px\\]{width:146px}.w-\\[156px\\]{width:156px}.w-\\[164px\\]{width:164px}.w-\\[206px\\]{width:206px}.w-\\[210px\\]{width:210px}.w-\\[254px\\]{width:254px}.w-full{width:100%}.w-max{width:max-content}.max-w-full{max-width:100%}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-full{min-width:100%}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-ping{animation:var(--animate-ping)}.animate-pulse{animation:var(--animate-pulse)}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.resize{resize:both}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.content-start{align-content:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-7{gap:calc(var(--spacing)*7)}.gap-\\[2px\\]{gap:2px}.gap-\\[3px\\]{gap:3px}.gap-\\[5px\\]{gap:5px}.gap-x-2{column-gap:calc(var(--spacing)*2)}.gap-y-2\\.5{row-gap:calc(var(--spacing)*2.5)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overflow-y-hidden{overflow-y:hidden}.rounded{border-radius:.25rem}.rounded-\\[2px\\]{border-radius:2px}.rounded-\\[3px\\]{border-radius:3px}.rounded-\\[4px\\]{border-radius:4px}.rounded-\\[5px\\]{border-radius:5px}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-l-\\[4px\\]{border-top-left-radius:4px;border-bottom-left-radius:4px}.rounded-r-\\[4px\\]{border-top-right-radius:4px;border-bottom-right-radius:4px}.rounded-b-\\[5px\\]{border-bottom-right-radius:5px;border-bottom-left-radius:5px}.rounded-b-lg{border-bottom-right-radius:var(--radius-lg);border-bottom-left-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.\\!border-\\[\\#1673f0\\]{border-color:#1673f0!important}.border-\\[\\#111\\]{border-color:#111}.border-amber-400{border-color:var(--color-amber-400)}.border-amber-400\\/40{border-color:#fcbb0066}@supports (color:color-mix(in lab,red,red)){.border-amber-400\\/40{border-color:color-mix(in oklab,var(--color-amber-400)40%,transparent)}}.border-black{border-color:var(--color-black)}.border-black\\/40{border-color:#0006}@supports (color:color-mix(in lab,red,red)){.border-black\\/40{border-color:color-mix(in oklab,var(--color-black)40%,transparent)}}.border-black\\/50{border-color:#00000080}@supports (color:color-mix(in lab,red,red)){.border-black\\/50{border-color:color-mix(in oklab,var(--color-black)50%,transparent)}}.border-black\\/60{border-color:#0009}@supports (color:color-mix(in lab,red,red)){.border-black\\/60{border-color:color-mix(in oklab,var(--color-black)60%,transparent)}}.border-red-300{border-color:var(--color-red-300)}.border-sky-500\\/70{border-color:#00a5efb3}@supports (color:color-mix(in lab,red,red)){.border-sky-500\\/70{border-color:color-mix(in oklab,var(--color-sky-500)70%,transparent)}}.border-white\\/5{border-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.border-white\\/5{border-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.border-white\\/10{border-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.border-white\\/15{border-color:#ffffff26}@supports (color:color-mix(in lab,red,red)){.border-white\\/15{border-color:color-mix(in oklab,var(--color-white)15%,transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white)20%,transparent)}}.border-white\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab,red,red)){.border-white\\/30{border-color:color-mix(in oklab,var(--color-white)30%,transparent)}}.border-white\\/80{border-color:#fffc}@supports (color:color-mix(in lab,red,red)){.border-white\\/80{border-color:color-mix(in oklab,var(--color-white)80%,transparent)}}.\\!bg-\\[\\#1f2024\\]{background-color:#1f2024!important}.bg-\\[\\#0a0a0a\\]{background-color:#0a0a0a}.bg-\\[\\#0b0c0e\\]{background-color:#0b0c0e}.bg-\\[\\#0b3a7a\\]{background-color:#0b3a7a}.bg-\\[\\#0c2139\\]{background-color:#0c2139}.bg-\\[\\#0e4a94\\]{background-color:#0e4a94}.bg-\\[\\#1b1c20\\]{background-color:#1b1c20}.bg-\\[\\#1c1d20\\]{background-color:#1c1d20}.bg-\\[\\#1d1e22\\]{background-color:#1d1e22}.bg-\\[\\#1f2024\\]{background-color:#1f2024}.bg-\\[\\#2a2b2f\\]{background-color:#2a2b2f}.bg-\\[\\#2b2c30\\]{background-color:#2b2c30}.bg-\\[\\#2b2c31\\]{background-color:#2b2c31}.bg-\\[\\#2c2d31\\]{background-color:#2c2d31}.bg-\\[\\#2e2f33\\]{background-color:#2e2f33}.bg-\\[\\#3a3b40\\]{background-color:#3a3b40}.bg-\\[\\#3a3c42\\]{background-color:#3a3c42}.bg-\\[\\#3b3b40\\]{background-color:#3b3b40}.bg-\\[\\#3d3e43\\]{background-color:#3d3e43}.bg-\\[\\#6b1d20\\]{background-color:#6b1d20}.bg-\\[\\#9c1c22\\]{background-color:#9c1c22}.bg-\\[\\#111\\]{background-color:#111}.bg-\\[\\#178a2b\\]{background-color:#178a2b}.bg-\\[\\#1561bd\\]{background-color:#1561bd}.bg-\\[\\#1668d9\\]{background-color:#1668d9}.bg-\\[\\#1673f0\\]{background-color:#1673f0}.bg-\\[\\#1683ff\\]{background-color:#1683ff}.bg-\\[\\#10192b\\]{background-color:#10192b}.bg-\\[\\#14508f\\]{background-color:#14508f}.bg-\\[\\#15171c\\]{background-color:#15171c}.bg-\\[\\#17181b\\]{background-color:#17181b}.bg-\\[\\#26272b\\]{background-color:#26272b}.bg-\\[\\#27282c\\]{background-color:#27282c}.bg-\\[\\#34363c\\]{background-color:#34363c}.bg-\\[\\#47484e\\]{background-color:#47484e}.bg-\\[\\#48494f\\]{background-color:#48494f}.bg-\\[\\#55565c\\]{background-color:#55565c}.bg-\\[\\#56575d\\]{background-color:#56575d}.bg-\\[\\#121316\\]{background-color:#121316}.bg-\\[\\#131416\\]{background-color:#131416}.bg-\\[\\#141518\\]{background-color:#141518}.bg-\\[\\#222327\\]{background-color:#222327}.bg-\\[\\#232428\\]{background-color:#232428}.bg-\\[\\#242529\\]{background-color:#242529}.bg-\\[\\#303135\\]{background-color:#303135}.bg-\\[\\#d8b10c\\]{background-color:#d8b10c}.bg-\\[\\#d5242b\\]{background-color:#d5242b}.bg-\\[\\#e58a0b\\]{background-color:#e58a0b}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-600{background-color:var(--color-amber-600)}.bg-amber-700{background-color:var(--color-amber-700)}.bg-black{background-color:var(--color-black)}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab,red,red)){.bg-black\\/40{background-color:color-mix(in oklab,var(--color-black)40%,transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab,red,red)){.bg-black\\/50{background-color:color-mix(in oklab,var(--color-black)50%,transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab,red,red)){.bg-black\\/60{background-color:color-mix(in oklab,var(--color-black)60%,transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab,red,red)){.bg-black\\/70{background-color:color-mix(in oklab,var(--color-black)70%,transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab,red,red)){.bg-black\\/75{background-color:color-mix(in oklab,var(--color-black)75%,transparent)}}.bg-blue-300\\/60{background-color:#90c5ff99}@supports (color:color-mix(in lab,red,red)){.bg-blue-300\\/60{background-color:color-mix(in oklab,var(--color-blue-300)60%,transparent)}}.bg-green-500{background-color:var(--color-green-500)}.bg-green-700{background-color:var(--color-green-700)}.bg-red-500{background-color:var(--color-red-500)}.bg-red-600{background-color:var(--color-red-600)}.bg-red-700{background-color:var(--color-red-700)}.bg-red-700\\/90{background-color:#bf000fe6}@supports (color:color-mix(in lab,red,red)){.bg-red-700\\/90{background-color:color-mix(in oklab,var(--color-red-700)90%,transparent)}}.bg-sky-200\\/25{background-color:#b8e6fe40}@supports (color:color-mix(in lab,red,red)){.bg-sky-200\\/25{background-color:color-mix(in oklab,var(--color-sky-200)25%,transparent)}}.bg-sky-600{background-color:var(--color-sky-600)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/5{background-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.bg-white\\/10{background-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.bg-white\\/15{background-color:#ffffff26}@supports (color:color-mix(in lab,red,red)){.bg-white\\/15{background-color:color-mix(in oklab,var(--color-white)15%,transparent)}}.bg-yellow-300{background-color:var(--color-yellow-300)}.bg-zinc-200{background-color:var(--color-zinc-200)}.bg-zinc-600{background-color:var(--color-zinc-600)}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\\[\\#303135\\]{--tw-gradient-from:#303135;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-green-500{--tw-gradient-from:var(--color-green-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-\\[\\#28292d\\]{--tw-gradient-to:#28292d;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-yellow-400{--tw-gradient-to:var(--color-yellow-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.p-1{padding:calc(var(--spacing)*1)}.p-1\\.5{padding:calc(var(--spacing)*1.5)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-\\[1px\\]{padding:1px}.p-\\[2px\\]{padding:2px}.\\!px-0{padding-inline:calc(var(--spacing)*0)!important}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.px-5{padding-inline:calc(var(--spacing)*5)}.px-9{padding-inline:calc(var(--spacing)*9)}.px-px{padding-inline:1px}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.pt-1{padding-top:calc(var(--spacing)*1)}.pt-2{padding-top:calc(var(--spacing)*2)}.pr-1{padding-right:calc(var(--spacing)*1)}.pr-6{padding-right:calc(var(--spacing)*6)}.pl-1{padding-left:calc(var(--spacing)*1)}.pl-2{padding-left:calc(var(--spacing)*2)}.pl-2\\.5{padding-left:calc(var(--spacing)*2.5)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-\\[8px\\]{font-size:8px}.text-\\[9px\\]{font-size:9px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[14px\\]{font-size:14px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[21px\\]{font-size:21px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-5{--tw-leading:calc(var(--spacing)*5);line-height:calc(var(--spacing)*5)}.leading-7{--tw-leading:calc(var(--spacing)*7);line-height:calc(var(--spacing)*7)}.leading-\\[9px\\]{--tw-leading:9px;line-height:9px}.leading-\\[14px\\]{--tw-leading:14px;line-height:14px}.leading-\\[22px\\]{--tw-leading:22px;line-height:22px}.leading-\\[26px\\]{--tw-leading:26px;line-height:26px}.leading-\\[32px\\]{--tw-leading:32px;line-height:32px}.leading-none{--tw-leading:1;line-height:1}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tighter{--tw-tracking:var(--tracking-tighter);letter-spacing:var(--tracking-tighter)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-widest{--tw-tracking:var(--tracking-widest);letter-spacing:var(--tracking-widest)}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.text-\\[\\#2a8cff\\]{color:#2a8cff}.text-\\[\\#ff2d35\\]{color:#ff2d35}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-black{color:var(--color-black)}.text-red-400{color:var(--color-red-400)}.text-sky-200{color:var(--color-sky-200)}.text-sky-300{color:var(--color-sky-300)}.text-sky-400{color:var(--color-sky-400)}.text-white{color:var(--color-white)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.line-through{text-decoration-line:line-through}.accent-\\[\\#1683ff\\]{accent-color:#1683ff}.opacity-45{opacity:.45}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_8px_\\#22c55e\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#22c55e);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_8px_\\#ef4444\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#ef4444);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-blue-900\\/40{--tw-shadow-color:#1c398e66}@supports (color:color-mix(in lab,red,red)){.shadow-blue-900\\/40{--tw-shadow-color:color-mix(in oklab,color-mix(in oklab,var(--color-blue-900)40%,transparent)var(--tw-shadow-alpha),transparent)}}.ring-red-400{--tw-ring-color:var(--color-red-400)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-amber-300{outline-color:var(--color-amber-300)}.outline-amber-400{outline-color:var(--color-amber-400)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[scrollbar-width\\:thin\\]{scrollbar-width:thin}.group-focus-within\\:block:is(:where(.group):focus-within *){display:block}@media(hover:hover){.group-hover\\:block:is(:where(.group):hover *){display:block}.group-hover\\:border-sky-400:is(:where(.group):hover *){border-color:var(--color-sky-400)}.hover\\:bg-\\[\\#1c74dd\\]:hover{background-color:#1c74dd}.hover\\:bg-\\[\\#5a5b62\\]:hover{background-color:#5a5b62}.hover\\:bg-\\[\\#1668d9\\]:hover{background-color:#1668d9}.hover\\:bg-\\[\\#505157\\]:hover{background-color:#505157}.hover\\:bg-\\[\\#b9222a\\]:hover{background-color:#b9222a}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-white\\/5:hover{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/5:hover{background-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.hover\\:text-white:hover{color:var(--color-white)}.hover\\:brightness-110:hover{--tw-brightness:brightness(110%);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.hover\\:brightness-125:hover{--tw-brightness:brightness(125%);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-sky-400:focus-visible{--tw-ring-color:var(--color-sky-400)}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:opacity-35:disabled{opacity:.35}.disabled\\:opacity-40:disabled{opacity:.4}.\\[\\&_label\\]\\:h-auto label{height:auto}.\\[\\&_label\\]\\:flex-col label{flex-direction:column}.\\[\\&_label\\]\\:items-stretch label{align-items:stretch}.\\[\\&_label\\]\\:gap-0 label{gap:calc(var(--spacing)*0)}.\\[\\&_select\\]\\:w-full select{width:100%}.\\[\\&\\>option\\]\\:bg-\\[\\#222\\]>option{background-color:#222}}body{background:#000;margin:0;font-family:Inter,system-ui,sans-serif}.hslider{appearance:none;cursor:pointer;background:0 0;height:18px}.hslider::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--c)var(--v),#45464c var(--v));border-radius:3px;height:6px}.hslider::-webkit-slider-thumb{appearance:none;background:#c9c9ce;border-radius:50%;width:15px;height:15px;margin-top:-4.5px;box-shadow:0 1px 3px #000a}.hslider::-moz-range-track{background:#45464c;border-radius:3px;height:6px}.hslider::-moz-range-thumb{background:#c9c9ce;border:0;border-radius:50%;width:14px;height:14px}.hslider.faint::-webkit-slider-runnable-track{background:0 0}.hslider.faint::-webkit-slider-thumb{border-radius:2px;width:6px;height:16px;margin-top:-5px}.hslider.faint::-moz-range-track{background:0 0}.btn{background:#1d1e22;border:1px solid #ffffff1a;border-radius:6px;height:100%;min-height:28px;padding:0 10px}.no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@keyframes ping{75%,to{opacity:0;transform:scale(2)}}@keyframes pulse{50%{opacity:.5}}';
var cx = wm();
let Hc = { panel: null, dialog: null, sheet: null };
const Vc = new Set();
function mr(a) {
  ((Hc = { ...Hc, ...a }), Vc.forEach((i) => i()));
}
const _0 = { get: () => Hc, subscribe: (a) => (Vc.add(a), () => Vc.delete(a)) },
  dx = () => mr({ panel: "bpm" }),
  fx = () => mr({ panel: "latency" }),
  cd = () => mr({ panel: null }),
  dd = (a) => mr({ dialog: a, panel: null, sheet: null }),
  Vr = (a) => mr({ sheet: a, panel: null }),
  px = () => mr({ sheet: null }),
  F0 = () => mr({ dialog: null }),
  Oi = nx,
  D0 = (a) => {
    let i;
    const c = new Set(),
      s = (h, x) => {
        const b = typeof h == "function" ? h(i) : h;
        if (!Object.is(b, i)) {
          const S = i;
          ((i =
            (x ?? (typeof b != "object" || b === null))
              ? b
              : Object.assign({}, i, b)),
            c.forEach((C) => C(i, S)));
        }
      },
      p = () => i,
      m = {
        setState: s,
        getState: p,
        getInitialState: () => f,
        subscribe: (h) => (c.add(h), () => c.delete(h)),
      },
      f = (i = a(s, p, m));
    return m;
  },
  hx = (a) => (a ? D0(a) : D0),
  mx = (a) => a;
function gx(a, i = mx) {
  const c = Oi.useSyncExternalStore(
    a.subscribe,
    Oi.useCallback(() => i(a.getState()), [a, i]),
    () => i(a.getInitialState()),
  );
  return (Oi.useDebugValue(c), c);
}
const B0 = (a) => {
    const i = hx(a),
      c = (s) => gx(i, s);
    return (Object.assign(c, i), c);
  },
  bx = (a) => (a ? B0(a) : B0),
  km = 105,
  Zo = 4,
  xx = 4,
  Xe = 428,
  Ko = 1600,
  Ra = 892,
  zt = 29,
  el = (60 / km) * Zo,
  vx = zt / el,
  yx = 2,
  H0 = [
    { name: "Intro", x1: 424, x2: 598, color: "#6b6b70" },
    { name: "Couplet", x1: 601, x2: 889, color: "#1a4cae" },
    { name: "Refrain", x1: 892, x2: 1119, color: "#b3222c" },
    { name: "Pont", x1: 1123, x2: 1362, color: "#0b6e7a" },
    { name: "Refrain", x1: 1365, x2: 1600, color: "#b3222c" },
  ],
  Pa = (a, i, c, s, p, m, f, h, x) => ({
    id: a,
    name: i,
    kind: c,
    icon: s,
    region: p,
    clip: m,
    wave: f,
    x1: h,
    x2: x,
  }),
  wx = [
    Pa(
      "lead",
      "VOX Lead",
      "mic",
      "#2e9bff",
      "#0d52c4",
      "VOX Lead_01",
      "#6db8ff",
      487,
      1424,
    ),
    Pa(
      "comp",
      "VOX Comp",
      "mic",
      "#a855f7",
      "#432478",
      "VOX Comp_01",
      "#a57cf0",
      487,
      1394,
    ),
    Pa(
      "double",
      "VOX Double",
      "mic",
      "#ff9419",
      "#8f4a06",
      "VOX Double_01",
      "#ff9f2e",
      487,
      1394,
    ),
    Pa(
      "back",
      "Back Refrain",
      "note",
      "#b05cf7",
      "#35278a",
      "Back Refrain_01",
      "#9d8cf5",
      711,
      1391,
    ),
    Pa(
      "adlib",
      "Ad-libs",
      "note",
      "#22d36b",
      "#036b43",
      "Ad-libs_01",
      "#2ee89a",
      595,
      1307,
    ),
    Pa(
      "instr",
      "Instrumental",
      "wave",
      "#22d36b",
      "#08744f",
      "Instrumental",
      "#5ef0b4",
      478,
      1604,
    ),
  ];
let kx = 1;
const Sm = (a) => ({ id: kx++, name: a, bypass: !1 }),
  Sx = 6,
  Ui = ["master", "stereo"],
  Kt = (a, i, c, s, p, m = !1) => ({
    id: a,
    name: i,
    color: c,
    db: s,
    pan: 0,
    mute: !1,
    solo: !1,
    arm: m,
    input: !1,
    inserts: Array.from({ length: Sx }, (f, h) => (p[h] ? Sm(p[h]) : null)),
    send: a === "lead" ? "bus1" : a === "back" ? "bus2" : "none",
    output: "stereo",
    auto: "Read",
  }),
  Nx = [
    Kt(
      "lead",
      "Voix principale",
      "#1158d6",
      -1.2,
      [
        "Correction tonale",
        "Égaliseur de canal",
        "Compresseur",
        "Delay écho",
        "Dé-esseur",
      ],
      !0,
    ),
    Kt(
      "comp",
      "Voix comp",
      "#4c1d95",
      -2,
      ["Égaliseur de canal", "Dé-esseur", "Compresseur"],
      !0,
    ),
    Kt(
      "double",
      "Doubles voix",
      "#c2660a",
      -3.1,
      ["Dé-esseur", "Égaliseur de canal", "Élargisseur stéréo"],
      !0,
    ),
    Kt(
      "back",
      "Back Voc",
      "#0e6b7d",
      -4,
      ["Dé-esseur", "Saturation", "Delay écho"],
      !0,
    ),
    Kt("instr", "Instrumental", "#0a6b22", -1, [
      "Égaliseur de canal",
      "Dé-esseur",
      "Réverbération",
    ]),
    Kt("fx", "Effets", "#4a1a94", -8, ["Finalisation", "Maximiseur"]),
    Kt("delay", "Delay", "#0d6f80", -7.2, ["Delay écho"]),
    Kt("reverb", "Réverb", "#12a3ad", -8, ["Chorus"]),
    Kt("master", "Master", "#3a3a3e", -0.3, ["Delay stéréo"]),
    Kt("adlib", "Ad-libs", "#036b43", -3.5, ["Compresseur"], !0),
    Kt("stereo", "Stereo Out", "#5b5d66", 0, []),
  ],
  _i = {
    device: "Interface audio — Entrée 1",
    microphone: "Micro à condensateur",
    gain: 46,
    phantom: !0,
    lowCut: !0,
    antiNoise: !1,
    polarityLink: !0,
    phaseInvert: !1,
  },
  jx = { enabled: !0, reverb: 12, delay: 8, source: "Son direct" },
  Wo = [
    {
      id: "fet",
      name: "Compresseur FET",
      sub: "Amplificateur à transistor",
      swLabel: ["Normal", "Tous ratios"],
      face: "repeating-linear-gradient(0deg,#ffffff07 0 1px,transparent 1px 3px),linear-gradient(#2e2d2b,#141413)",
      ink: "#e7e5e4",
      knob: "silver",
      h: 60,
      ranges: {
        thr: [-48, 0],
        ratio: [4, 20],
        att: [0.02, 0.8],
        rel: [50, 1100],
        gain: [-12, 24],
      },
      init: { thr: -18, ratio: 4, att: 0.2, rel: 250, gain: 6, on: !1, sw: !1 },
    },
    {
      id: "opto",
      name: "Compresseur Optique",
      sub: "Cellule photo-électrique",
      swLabel: ["Compr.", "Limiteur"],
      face: "linear-gradient(#1d5590,#0e3560)",
      ink: "#e0f2fe",
      knob: "black",
      h: 88,
      ranges: {
        thr: [-40, 0],
        ratio: [2, 10],
        att: [5, 60],
        rel: [100, 3e3],
        gain: [0, 30],
      },
      init: { thr: -22, ratio: 3, att: 10, rel: 600, gain: 8, on: !1, sw: !1 },
    },
    {
      id: "bus",
      name: "Compresseur Bus / lampe",
      sub: "Étage à lampes stéréo",
      swLabel: ["Libre", "Liaison"],
      face: "linear-gradient(#34343a,#1b1b1f)",
      ink: "#f4f4f5",
      knob: "silver",
      h: 58,
      ranges: {
        thr: [-30, 10],
        ratio: [1.5, 10],
        att: [0.1, 30],
        rel: [100, 1200],
        gain: [-6, 18],
      },
      init: { thr: -12, ratio: 2, att: 10, rel: 300, gain: 3, on: !1, sw: !0 },
    },
  ],
  Cx = [
    ["thr", "Seuil", (a) => `${a.toFixed(0)} dB`],
    ["ratio", "Ratio", (a) => `${a.toFixed(1)}:1`],
    ["att", "Attaque", (a) => `${a < 1 ? a.toFixed(2) : a.toFixed(1)} ms`],
    [
      "rel",
      "Relâch.",
      (a) => (a >= 1e3 ? `${(a / 1e3).toFixed(1)} s` : `${a.toFixed(0)} ms`),
    ],
    ["gain", "Make-up", (a) => `${a > 0 ? "+" : ""}${a.toFixed(1)} dB`],
  ],
  Uc = () => Wo.map((a) => ({ ...a.init }));
function Mx(a) {
  return a >= -20 ? 0.72 + a * 0.022 : 0.28 * Math.max(0, (a + 60) / 40);
}
const Nm = (a) => a.some((i) => i.solo && !Ui.includes(i.id));
function fd(a, i) {
  const c = a.find((s) => s.id === i);
  return !c || c.mute
    ? !1
    : Ui.includes(i)
      ? a.some((s) => !Ui.includes(s.id) && fd(a, s.id))
      : !Nm(a) || c.solo;
}
function Ex(a, i, c, s, p = 0) {
  if (!fd(a, i)) return 0;
  const m = a.find((C) => C.id === i),
    f = Mx(m.db);
  if (f <= 0) return 0;
  const h = i.charCodeAt(0) + i.length * 7 + p,
    x = c ? 0.13 * Math.sin(s * 0.7 + h) + 0.08 * Math.sin(s * 1.9 + h * 3) : 0,
    b = f + (x + Math.sin(h) * 0.04) * Math.min(1, f / 0.28),
    S = 1 - Math.max(0, p === 0 ? m.pan : -m.pan) / 100;
  return Math.max(0, Math.min(1, b * S));
}
const V0 = (a) => Math.min(Ko, Math.max(Xe, a));
function Ir(a) {
  const i = H0.find((c) => a >= c.x1 - 2 && a < c.x2 + 2) ?? H0[0];
  return { start: Math.max(Xe, i.x1), end: i.x2 };
}
function U0(a, i) {
  const { recording: c, recordStart: s, tracks: p, channels: m } = a;
  return (
    a.recordEnd != null && (i = Math.min(i, a.recordEnd)),
    !c || s === null || i - s < 2
      ? []
      : p
          .filter((f) => m.find((h) => h.id === f.id)?.arm)
          .map((f) => ({ track: f.id, x1: s, x2: i }))
  );
}
const qi = -90,
  q0 = (...a) => 10 * Math.log10(a.reduce((i, c) => i + 10 ** (c / 10), 1e-12));
function Px(a, i) {
  const c = a.device === "Micro intégré",
    s = !c && a.microphone === "Micro à condensateur",
    p = c
      ? -8
      : a.microphone === "Micro dynamique"
        ? -10
        : a.microphone === "Micro à ruban"
          ? -15
          : 0,
    m = !s || a.phantom,
    f = Math.sin(i * 1.4) + 0.5 * Math.sin(i * 0.53) > -0.75,
    h = f ? -64 + 5 * Math.sin(i * 7.3) + 3 * Math.sin(i * 2.9) + p : -100,
    x = -65 + 2 * Math.sin(i * 3.1) - (a.lowCut ? 22 : 0) + p,
    b = -90 - (a.antiNoise ? 16 : 0) - (!f && a.antiNoise ? 8 : 0),
    S = -112 - (a.antiNoise ? 10 : 0),
    C = m ? q0(h, x, b) : -130;
  let E = q0(C + a.gain, S + a.gain);
  return (a.phaseInvert && m && (E -= 4), Math.max(qi, Math.min(0, E)));
}
const pd = (a) => Math.max(0, Math.min(1, (a + 60) / 60));
function zx(a, i, c, s) {
  let p = i;
  return {
    gr: a.map((m, f) => {
      const h = f === 1 && m.sw ? m.ratio * 4 : m.ratio,
        x = m.on ? Math.max(0, p - m.thr) * (1 - 1 / h) : 0,
        b = c[f] ?? 0,
        S = x > b ? m.att * 4 : m.rel,
        C = m.on ? b + (x - b) * (1 - Math.exp(-s / S)) : 0;
      return (m.on && (p = p - C + m.gain), C);
    }),
    out: Math.min(0, p),
  };
}
function Lx(a, i, c, s) {
  return i.reduce((p, m) => {
    const f = (h) => h.track === m.track && h.x1 < m.x2 && h.x2 > m.x1;
    if (c === "Fusionner") {
      const h = p.filter(f);
      return [
        ...p.filter((x) => !f(x)),
        {
          track: m.track,
          x1: Math.min(m.x1, ...h.map((x) => x.x1)),
          x2: Math.max(m.x2, ...h.map((x) => x.x2)),
        },
      ];
    }
    return c === "Superposer" && s
      ? [...p, m]
      : [
          ...p.flatMap((h) =>
            f(h)
              ? [
                  { ...h, x2: m.x1 },
                  { ...h, x1: m.x2 },
                ].filter((x) => x.x2 - x.x1 >= 2)
              : [h],
          ),
          m,
        ];
  }, a);
}
function Tx(a) {
  const i = /^\s*(\d+)(?:[.\s](\d+))?(?:[.\s](\d+))?\s*$/.exec(a);
  if (!i) return null;
  const [c, s, p] = [i[1], i[2] ?? "1", i[3] ?? "1"].map(Number);
  if (c < 1 || s < 1 || s > 4 || p < 1 || p > 4) return null;
  const m = Xe + (c - 1 + (s - 1) / 4 + (p - 1) / 16) * zt;
  return m <= Xe + 999 * zt ? m : null;
}
function Fi(a) {
  const i = Math.round(((a - Xe) / zt) * 16);
  return `${Math.floor(i / 16) + 1}.${Math.floor((i % 16) / 4) + 1}.${(i % 4) + 1}`;
}
function Rx(a, i) {
  const c = zt / (i === "1 4" ? 4 : i === "1 2" ? 2 : 1);
  return Xe + Math.round((a - Xe) / c) * c;
}
const jm = {
    source: "Originale",
    quant: "Désactivé",
    swing: 0,
    transpose: 0,
    velocity: 0,
  },
  Ax = ["Originale", "Alternative A", "Alternative B"],
  Ix = ["Désactivé", "1/4", "1/8", "1/16"],
  Qo = ["Read", "Touch", "Latch", "Write", "Off"],
  Cm = [
    ["none", "Aucun"],
    ["bus1", "Bus 1"],
    ["bus2", "Bus 2"],
  ],
  Mm = [
    ["stereo", "Stereo Out"],
    ["bus1", "Bus 1"],
  ],
  W0 = { bus1: "delay", bus2: "reverb" },
  Em = (a, i) => `${a}:${i}`,
  tl = (a, i, c) => a[Em(i, c)] ?? jm;
function Pm({ selectedRegion: a, selectedTrack: i, tracks: c }) {
  if (a) return a;
  const s = c.find((p) => p.id === i);
  return s?.clip ? { track: s.id, name: s.clip } : null;
}
function X0(a, { quant: i, swing: c }) {
  if (i === "Désactivé") return a;
  const s = zt / Number(i.split("/")[1]);
  return Xe + Math.round((a - Xe) / s) * s + (c / 100) * (s / 2);
}
const zm = (a) => Math.max(0.15, 1 + a / 140);
function qc(a) {
  return [
    a.source !== "Originale" && a.source.replace("Alternative", "Alt."),
    a.quant !== "Désactivé" &&
      `Q ${a.quant}${a.swing ? ` · sw ${a.swing}%` : ""}`,
    a.transpose !== 0 && `${a.transpose > 0 ? "+" : ""}${a.transpose} st`,
    a.velocity !== 0 && `Vél ${a.velocity > 0 ? "+" : ""}${a.velocity}`,
  ].filter(Boolean);
}
const $x = (a) => Math.max(0, a?.inserts.findIndex((i) => !i) ?? 0);
function Wc(a, i) {
  const c = a.find((p) => p.id === "master").db + (i.on ? i.gain : 0),
    s = i.on ? Math.min(c, i.ceiling) : c;
  return { pre: c, out: s, reduction: c - s };
}
function Ox(a, i, c = 0) {
  const {
      channels: s,
      tracks: p,
      regions: m,
      limiter: f,
      playing: h,
      tick: x,
    } = a,
    b = s.find(($) => $.id === i);
  if (!b) return 0;
  const S = ($) => fd(s, $.id),
    C = Object.keys(W0).find(($) => W0[$] === i);
  if (
    (C &&
      !s.some(($) => $.id !== i && ($.send === C || $.output === C) && S($))) ||
    (b.output === "bus1" &&
      i !== "delay" &&
      !S(s.find(($) => $.id === "delay"))) ||
    (i === "stereo" && !S(s.find(($) => $.id === "master")))
  )
    return 0;
  let E = b.db;
  const V = p.find(($) => $.id === i);
  (V && (E += tl(m, i, V.clip).velocity / 10),
    i === "master" && (E = Wc(s, f).out),
    i === "stereo" && (E = b.db + Wc(s, f).out));
  const D = s.map(($) => ($.id === i ? { ...$, db: Math.min(6, E) } : $)),
    z = Ex(D, i, h, x, c);
  if (f.on && Ui.includes(i)) {
    const $ =
      0.72 +
      Math.min(0, f.ceiling + Math.min(0, i === "stereo" ? b.db : 0)) * 0.022;
    return Math.min(z, $ + 0.02);
  }
  return z;
}
const G0 = (a) => Symbol.iterator in a,
  K0 = (a) => "entries" in a,
  Q0 = (a, i) => {
    const c = a instanceof Map ? a : new Map(a.entries()),
      s = i instanceof Map ? i : new Map(i.entries());
    if (c.size !== s.size) return !1;
    for (const [p, m] of c) if (!s.has(p) || !Object.is(m, s.get(p))) return !1;
    return !0;
  },
  _x = (a, i) => {
    const c = a[Symbol.iterator](),
      s = i[Symbol.iterator]();
    let p = c.next(),
      m = s.next();
    for (; !p.done && !m.done;) {
      if (!Object.is(p.value, m.value)) return !1;
      ((p = c.next()), (m = s.next()));
    }
    return !!p.done && !!m.done;
  };
function Fx(a, i) {
  return Object.is(a, i)
    ? !0
    : typeof a != "object" ||
        a === null ||
        typeof i != "object" ||
        i === null ||
        Object.getPrototypeOf(a) !== Object.getPrototypeOf(i)
      ? !1
      : G0(a) && G0(i)
        ? K0(a) && K0(i)
          ? Q0(a, i)
          : _x(a, i)
        : Q0(
            { entries: () => Object.entries(a) },
            { entries: () => Object.entries(i) },
          );
}
function Dx(a) {
  const i = Oi.useRef(void 0);
  return (c) => {
    const s = a(c);
    return Fx(i.current, s) ? i.current : (i.current = s);
  };
}
let Y0;
const Lm = "2si-notes";
function Bx() {
  try {
    return JSON.parse(localStorage.getItem(Lm) ?? "{}");
  } catch {
    return {};
  }
}
const Re = bx((a, i) => {
  const c = (f, h) => Lx(f.takes, U0(f, h), f.recMode, f.takeFolder),
    s = () => {
      const f = i(),
        h = U0(f, f.head);
      (a({
        playing: !1,
        recording: !1,
        recordStart: null,
        recordEnd: null,
        countIn: 0,
        takes: c(f, f.head),
      }),
        h.length && i().notify("Prise ajoutée (simulation)"));
    },
    p = () => (i().head >= Ko ? Xe : i().head),
    m = (f) => (i().preroll ? V0(f - zt * yx) : f);
  return {
    mode: "rec",
    playing: !1,
    recording: !1,
    cycle: !1,
    repeat: !1,
    preroll: !1,
    metronome: !1,
    head: Ra,
    tick: 0,
    bpm: km,
    signature: [Zo, xx],
    loopRange: Ir(Ra),
    recordStart: null,
    takes: [],
    tracks: wx,
    channels: Nx,
    selected: "lead",
    selectedTrack: "lead",
    selectedRegion: null,
    selectedSlot: 0,
    regions: {},
    limiter: { on: !0, ceiling: -0.3, gain: 0, release: "200 ms" },
    inputs: {},
    compression: {},
    monitoring: jx,
    listen: !0,
    monitorVolume: 34,
    toast: "",
    punchInOn: !0,
    punchIn: Ra,
    punchOutOn: !0,
    punchOut: Ra + 8 * zt,
    punchGrid: "1 1",
    autoPunch: !1,
    recMode: "Remplacer",
    takeFolder: !0,
    countInBars: 2,
    countIn: 0,
    recordEnd: null,
    notes: Bx(),
    meters: { time: 0, input: qi, out: qi, gr: [0, 0, 0], history: [] },
    setRecord: (f) => a(f),
    setNote: (f) => {
      const h = { ...i().notes, [i().selectedTrack]: f };
      try {
        localStorage.setItem(Lm, JSON.stringify(h));
      } catch {}
      a({ notes: h });
    },
    tickMeters: (f) => {
      const h = i(),
        x = h.meters.time + f,
        b = Px({ ..._i, ...h.inputs[h.selectedTrack] }, x),
        S = zx(h.compression[h.selectedTrack] ?? Uc(), b, h.meters.gr, f * 1e3),
        C = pd(h.monitoring.source === "Son direct" ? b : S.out),
        E = [C, ...h.meters.history].slice(0, 12);
      a({ meters: { time: x, input: b, out: S.out, gr: S.gr, history: E } });
    },
    setMode: (f) => a({ mode: f }),
    play: () => {
      if (i().playing) return s();
      const f = p();
      a({ playing: !0, head: m(f), loopRange: Ir(f) });
    },
    stop: () => {
      if (i().playing) return s();
      a({ head: Xe, loopRange: Ir(Xe) });
    },
    record: () => {
      const f = i();
      if (f.recording) return s();
      if (!f.tracks.some((D) => f.channels.find((z) => z.id === D.id)?.arm)) {
        f.notify("Armez au moins une piste (bouton R)");
        return;
      }
      const h = f.autoPunch,
        x = h || f.punchInOn,
        b = h || f.punchOutOn;
      if ((h || (f.punchInOn && f.punchOutOn)) && f.punchOut <= f.punchIn) {
        f.notify("Le punch out doit être après le punch in");
        return;
      }
      const S = h && !f.playing ? f.punchIn : p(),
        C = x ? Math.max(S, f.punchIn) : S,
        E = b && f.punchOut > C ? f.punchOut : null,
        V = f.cycle || f.repeat;
      a({
        playing: !0,
        recording: !0,
        recordStart: C,
        recordEnd: E,
        countIn: f.playing ? 0 : f.countInBars * Zo,
        head: f.playing ? f.head : m(S),
        loopRange:
          V && h
            ? { start: f.punchIn, end: f.punchOut }
            : f.playing
              ? f.loopRange
              : Ir(S),
      });
    },
    seek: (f) => {
      const h = i(),
        x = V0(f);
      a({
        head: x,
        countIn: 0,
        loopRange: Ir(x),
        takes: c(h, h.head),
        recordStart: h.recording ? x : null,
        recordEnd: h.recording && h.recordEnd > x ? h.recordEnd : null,
      });
    },
    advance: (f) => {
      const h = i();
      if (!h.playing) return;
      if (h.countIn > 0) {
        const C = h.countIn - (f * h.bpm) / 60;
        a({ countIn: Math.max(0, C), tick: h.tick + 1 });
        return;
      }
      const { loopRange: x } = h;
      let b = h.head + f * vx;
      const S = h.cycle || h.repeat;
      if (S && h.head < x.end && b >= x.end) {
        const C = h.autoPunch || h.punchInOn,
          E = h.autoPunch || h.punchOutOn;
        a({
          head: x.start + Math.min(b - x.end, 1),
          tick: h.tick + 1,
          takes: c(h, x.end),
          recordStart: h.recording
            ? C && h.punchIn < x.end
              ? Math.max(x.start, h.punchIn)
              : x.start
            : null,
          recordEnd:
            h.recording && E && h.punchOut > x.start ? h.punchOut : null,
        });
        return;
      }
      if (!S && h.recording && h.recordEnd !== null && b >= h.recordEnd) {
        (a({
          head: b,
          tick: h.tick + 1,
          takes: c(h, h.recordEnd),
          recording: !1,
          recordStart: null,
          recordEnd: null,
        }),
          h.notify("Punch out — prise terminée"));
        return;
      }
      if (b >= Ko) {
        (a({ head: Ko }), s());
        return;
      }
      a({ head: b, tick: h.tick + 1 });
    },
    setCycle: (f) => a({ cycle: f, ...(f && { loopRange: Ir(i().head) }) }),
    setRepeat: (f) => a({ repeat: f, ...(f && { loopRange: Ir(i().head) }) }),
    setPreroll: (f) => a({ preroll: f }),
    setMetronome: (f) => a({ metronome: f }),
    setListen: (f) => a({ listen: f }),
    setMonitorVolume: (f) => a({ monitorVolume: f }),
    setMonitoring: (f) => a((h) => ({ monitoring: { ...h.monitoring, ...f } })),
    setInput: (f) =>
      a((h) => {
        const x = (S) => ({ ..._i, ...h.inputs[S], ...f }),
          b = { ...h.inputs, [h.selectedTrack]: x(h.selectedTrack) };
        return (
          "phaseInvert" in f &&
            b[h.selectedTrack].polarityLink &&
            h.channels
              .filter((S) => S.arm)
              .forEach((S) => {
                b[S.id] = {
                  ..._i,
                  ...h.inputs[S.id],
                  phaseInvert: f.phaseInvert,
                };
              }),
          { inputs: b }
        );
      }),
    setCompressor: (f, h) =>
      a((x) => {
        const b = x.compression[x.selectedTrack] ?? Uc();
        return {
          compression: {
            ...x.compression,
            [x.selectedTrack]: b.map((S, C) => (C === f ? { ...S, ...h } : S)),
          },
        };
      }),
    setSelected: (f) =>
      a((h) => ({
        selected: f,
        selectedSlot:
          h.selected === f
            ? h.selectedSlot
            : $x(h.channels.find((x) => x.id === f)),
        selectedTrack: h.tracks.some((x) => x.id === f) ? f : h.selectedTrack,
        selectedRegion: h.selectedRegion?.track === f ? h.selectedRegion : null,
      })),
    selectSlot: (f, h) => {
      (i().setSelected(f), a({ selectedSlot: h }));
    },
    selectRegion: (f) => {
      (i().setSelected(f.track), a({ selectedRegion: f }));
    },
    channel: (f) => i().channels.find((h) => h.id === f),
    level: (f, h = 0) => Ox(i(), f, h),
    update: (f, h) =>
      a((x) => ({
        channels: x.channels.map((b) => (b.id === f ? { ...b, ...h } : b)),
      })),
    assignPlugin: (f) => {
      const h = i().channel(i().selected),
        x = i().selectedSlot;
      (i().update(h.id, {
        inserts: h.inserts.map((b, S) => (S === x ? Sm(f) : b)),
      }),
        i().notify(`${f} → « ${h.name} », insert ${x + 1}`));
    },
    toggleBypass: (f, h) =>
      i().update(f, {
        inserts: i()
          .channel(f)
          .inserts.map((x, b) =>
            b === h && x ? { ...x, bypass: !x.bypass } : x,
          ),
      }),
    removeInsert: (f, h) =>
      i().update(f, {
        inserts: i()
          .channel(f)
          .inserts.map((x, b) => (b === h ? null : x)),
      }),
    setRegion: (f, h) =>
      a((x) => ({
        regions: { ...x.regions, [f]: { ...jm, ...x.regions[f], ...h } },
      })),
    setLimiter: (f) => a((h) => ({ limiter: { ...h.limiter, ...f } })),
    addTrack: (f) => {
      const h = i().tracks.length + 1,
        x = `t${Date.now()}`,
        b = f === "mic" ? `Voix ${h}` : `Piste audio ${h}`;
      (a((S) => ({
        tracks: [
          ...S.tracks,
          {
            id: x,
            name: b,
            kind: f,
            icon: "#38bdf8",
            region: "#0e5a73",
            clip: "",
            wave: "#7dd3fc",
            x1: 0,
            x2: 0,
          },
        ],
        channels: [...S.channels, Kt(x, b, "#0e5a73", 0, [])],
      })),
        i().setSelected(x));
    },
    notify: (f) => {
      (clearTimeout(Y0),
        a({ toast: f }),
        (Y0 = setTimeout(() => a({ toast: "" }), 2200)));
    },
  };
});
function lt(...a) {
  return Re(
    Dx((i) => {
      const c = {};
      for (const s of a) c[s] = i[s];
      return c;
    }),
  );
}
function Hx() {
  const a = Re((i) => i.playing);
  (re.useEffect(() => {
    const i = setInterval(() => Re.getState().tickMeters(0.08), 80);
    return () => clearInterval(i);
  }, []),
    re.useEffect(() => {
      if (!a) return;
      const i = setInterval(() => Re.getState().advance(0.05), 50);
      return () => clearInterval(i);
    }, [a]),
    re.useEffect(() => {
      const i = (c) => {
        const s = c.target;
        c.code !== "Space" ||
          s.closest("input,select,button,textarea") ||
          (c.preventDefault(), Re.getState().play());
      };
      return (
        window.addEventListener("keydown", i),
        () => window.removeEventListener("keydown", i)
      );
    }, []));
}
const ve = (a, i) =>
    function ({
      size: c = 24,
      strokeWidth: s = 2,
      className: p = void 0,
      ...m
    }) {
      return u.jsx("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: c,
        height: c,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: s,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: ["lucide", `lucide-${a}`, p].filter(Boolean).join(" "),
        ...m,
        children: i.map(([f, h], x) => re.createElement(f, { key: x, ...h })),
      });
    },
  Vx = ve("audio-lines", [
    ["path", { d: "M2 10v3" }],
    ["path", { d: "M6 6v11" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M14 8v7" }],
    ["path", { d: "M18 5v13" }],
    ["path", { d: "M22 10v3" }],
  ]),
  Ux = ve("blend", [
    ["circle", { cx: "15", cy: "9", r: "7" }],
    ["circle", { cx: "9", cy: "15", r: "7" }],
  ]),
  qx = ve("cable", [
    [
      "path",
      {
        d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z",
      },
    ],
    ["path", { d: "M17 21v-2" }],
    ["path", { d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" }],
    ["path", { d: "M21 21v-2" }],
    ["path", { d: "M3 5V3" }],
    [
      "path",
      {
        d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z",
      },
    ],
    ["path", { d: "M7 5V3" }],
  ]),
  Wx = ve("chart-column", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
    ["path", { d: "M18 17V9" }],
    ["path", { d: "M13 17V5" }],
    ["path", { d: "M8 17v-3" }],
  ]),
  Tm = ve("chevron-down", [["path", { d: "m6 9 6 6 6-6" }]]),
  Xx = ve("circle", [["circle", { cx: "12", cy: "12", r: "10" }]]),
  Gx = ve("clipboard-paste", [
    ["path", { d: "M12 14h8" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2.37" }],
    ["path", { d: "m17 17 3-3-3-3" }],
    [
      "path",
      { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" },
    ],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }],
  ]),
  Kx = ve("crop", [
    ["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }],
    ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }],
  ]),
  Qx = ve("diamond", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z",
      },
    ],
  ]),
  Yx = ve("eighth-note", [
    ["path", { d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" }],
    ["circle", { cx: "9", cy: "18", r: "4" }],
  ]),
  Jx = ve("eraser", [
    [
      "path",
      {
        d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
      },
    ],
    ["path", { d: "m5.082 11.09 8.828 8.828" }],
  ]),
  Xc = ve("headphones", [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      },
    ],
  ]),
  hd = ve("link-horizontal", [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }],
  ]),
  Zx = ve("lock", [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }],
  ]),
  ev = ve("maximize-2", [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "m21 3-7 7" }],
    ["path", { d: "m3 21 7-7" }],
    ["path", { d: "M9 21H3v-6" }],
  ]),
  md = ve("mic", [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }],
  ]),
  J0 = ve("mouse-pointer-2", [
    [
      "path",
      {
        d: "M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",
      },
    ],
  ]),
  tv = ve("panel-top", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M3 9h18" }],
  ]),
  nv = ve("pause", [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }],
  ]),
  rv = ve("pin", [
    ["path", { d: "M12 17v5" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      },
    ],
  ]),
  av = ve("play", [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      },
    ],
  ]),
  ov = ve("plus", [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }],
  ]),
  lv = ve("refresh-cw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
    ["path", { d: "M8 16H3v5" }],
  ]),
  iv = ve("repeat", [
    ["path", { d: "m17 2 4 4-4 4" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }],
    ["path", { d: "m7 22-4-4 4-4" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }],
  ]),
  sv = ve("rewind", [
    [
      "path",
      {
        d: "M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z",
      },
    ],
    [
      "path",
      {
        d: "M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z",
      },
    ],
  ]),
  uv = ve("scan-line", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M7 12h10" }],
  ]),
  Z0 = ve("scissors", [
    ["circle", { cx: "6", cy: "6", r: "3" }],
    ["path", { d: "M8.12 8.12 12 12" }],
    ["path", { d: "M20 4 8.12 15.88" }],
    ["circle", { cx: "6", cy: "18", r: "3" }],
    ["path", { d: "M14.8 14.8 20 20" }],
  ]),
  Rm = ve("search", [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }],
  ]),
  cv = ve("sliders-horizontal", [
    ["path", { d: "M10 5H3" }],
    ["path", { d: "M12 19H3" }],
    ["path", { d: "M14 3v4" }],
    ["path", { d: "M16 17v4" }],
    ["path", { d: "M21 12h-9" }],
    ["path", { d: "M21 19h-5" }],
    ["path", { d: "M21 5h-7" }],
    ["path", { d: "M8 10v4" }],
    ["path", { d: "M8 12H3" }],
  ]),
  Am = ve("sliders-vertical", [
    ["path", { d: "M10 8h4" }],
    ["path", { d: "M12 21v-9" }],
    ["path", { d: "M12 8V3" }],
    ["path", { d: "M17 16h4" }],
    ["path", { d: "M19 12V3" }],
    ["path", { d: "M19 21v-5" }],
    ["path", { d: "M3 14h4" }],
    ["path", { d: "M5 10V3" }],
    ["path", { d: "M5 21v-7" }],
  ]),
  dv = ve("split", [
    ["path", { d: "M16 3h5v5" }],
    ["path", { d: "M8 3H3v5" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }],
    ["path", { d: "m15 9 6-6" }],
  ]),
  fv = ve("square", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
  ]),
  pv = ve("triangle", [
    [
      "path",
      {
        d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
      },
    ],
  ]),
  Im = ve("volume-2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
  ]),
  $m = ve("volume-x", [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "m16.5 14.5 5-5" }],
    ["path", { d: "m16.5 9.5 5 5" }],
  ]),
  hv = ve("waves-horizontal", [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0" }],
  ]),
  mv = ve("x", [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }],
  ]),
  H = (a, i, c, s) => ({
    position: "absolute",
    left: a,
    top: i,
    width: c,
    height: s,
  }),
  Di = (a, i, c) => Math.min(c, Math.max(i, a)),
  gd = { current: 1 },
  Om =
    "linear-gradient(90deg,#16a34a 0%,#4ade36 65%,#e5d21a 80%,#f59e0b 90%,#ef4444 100%)";
function Xo({ level: a, className: i = "" }) {
  return u.jsxs("div", {
    className: `${i.includes("absolute") ? "" : "relative"} overflow-hidden bg-[#0b0c0e] ${i}`,
    children: [
      u.jsx("div", {
        className: "absolute inset-0",
        style: { background: Om, clipPath: `inset(0 ${100 - a * 100}% 0 0)` },
      }),
      u.jsx("div", {
        className: "absolute inset-0",
        style: {
          background:
            "repeating-linear-gradient(90deg,transparent 0 3px,#0b0c0e 3px 4px)",
        },
      }),
    ],
  });
}
function Gc({ level: a, className: i = "" }) {
  return u.jsx("div", {
    className: `relative overflow-hidden bg-[#0b0c0e] ${i}`,
    children: u.jsx("div", {
      className: "absolute inset-0",
      style: {
        background: Om.replace("90deg", "0deg"),
        clipPath: `inset(${100 - a * 100}% 0 0 0)`,
      },
    }),
  });
}
const ns = (a) => `${a.toFixed(1).replace(".", ",")} dB`;
function nl({
  value: a,
  onChange: i,
  className: c = "",
  label: s,
  color: p = "#1e90ff",
}) {
  return u.jsx("input", {
    type: "range",
    min: 0,
    max: 100,
    value: a,
    "aria-label": s,
    onChange: (m) => i(+m.target.value),
    className: `hslider touch-none ${c}`,
    style: { "--v": `${a}%`, "--c": p },
  });
}
const em = ({ on: a, onChange: i, label: c }) =>
    u.jsx("button", {
      role: "switch",
      "aria-checked": a,
      "aria-label": c,
      onClick: () => i(!a),
      className: `relative h-[20px] w-[36px] shrink-0 rounded-full transition ${a ? "bg-[#1683ff]" : "bg-[#3b3b40]"}`,
      children: u.jsx("span", {
        className: `absolute top-[2px] size-4 rounded-full bg-white transition-all ${a ? "left-[18px]" : "left-[2px]"}`,
      }),
    }),
  za = ({ on: a, onChange: i, children: c }) =>
    u.jsxs("label", {
      className: "flex cursor-pointer items-center gap-4",
      children: [
        u.jsx("input", {
          type: "checkbox",
          checked: a,
          onChange: (s) => i(s.target.checked),
          className: "size-[16px] accent-[#1683ff]",
        }),
        u.jsx("span", { children: c }),
      ],
    });
function fn({
  options: a,
  value: i,
  onChange: c,
  className: s = "",
  label: p,
}) {
  const [m, f] = re.useState(a[0]);
  return u.jsxs("span", {
    className: `relative inline-flex items-center rounded-md border border-white/10 bg-[#1b1c20] ${s}`,
    children: [
      u.jsx("select", {
        "aria-label": p,
        value: i ?? m,
        onChange: (h) => {
          if (p !== "Zoom" && p !== "Compteur avant")
            return Re.getState().soon();
          (f(h.target.value), c?.(h.target.value));
        },
        className:
          "h-full w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-6 outline-none [&>option]:bg-[#222]",
        children: a.map((h) => u.jsx("option", { children: h }, h)),
      }),
      u.jsx(Tm, {
        size: 14,
        className: "pointer-events-none absolute right-1.5",
      }),
    ],
  });
}
function Qt({
  label: a,
  items: i,
  className: c = "",
  children: s = void 0,
  onOpen: p = void 0,
}) {
  const { notify: m } = lt("notify"),
    [f, h] = re.useState(!1),
    x = re.useRef(null);
  return (
    re.useEffect(() => {
      if (!f) return;
      const b = (S) => !x.current?.contains(S.target) && h(!1);
      return (
        window.addEventListener("pointerdown", b),
        () => window.removeEventListener("pointerdown", b)
      );
    }, [f]),
    u.jsxs("div", {
      ref: x,
      className: "relative inline-block",
      children: [
        u.jsxs("button", {
          onClick: () => (p ? p() : h(!f)),
          "aria-expanded": f,
          className: `flex items-center gap-1.5 whitespace-nowrap ${c}`,
          children: [s ?? a, " ", u.jsx(Tm, { size: 14 })],
        }),
        f &&
          u.jsx("div", {
            className:
              "absolute left-0 top-full z-40 mt-1 min-w-48 rounded-lg border border-white/15 bg-[#26272b] p-1 text-[15px] shadow-2xl",
            children: i.map(([b, S]) =>
              u.jsx(
                "button",
                {
                  onClick: () => {
                    (h(!1), S ? S() : m("Bientôt"));
                  },
                  className:
                    "block w-full whitespace-nowrap rounded px-3 py-1.5 text-left hover:bg-[#1668d9]",
                  children: b,
                },
                b,
              ),
            ),
          }),
      ],
    })
  );
}
function gv(a, i, c, s, p) {
  const m = gd,
    f = re.useRef(null),
    tap = re.useRef(0); // [FX]
  return {
    role: "slider",
    tabIndex: 0,
    "aria-valuemin": i,
    "aria-valuemax": c,
    "aria-valuenow": Math.round(a * 10) / 10,
    onPointerDown: (h) => {
      h.currentTarget.setPointerCapture(h.pointerId);
      // [FX] double toucher (iPhone) : recentrer / réinitialiser
      if (h.pointerType !== "mouse" && p !== void 0 && h.timeStamp - tap.current < 320) {
        ((tap.current = 0), (f.current = null), s(p));
        return;
      }
      ((tap.current = h.timeStamp), (f.current = { y: h.clientY, v: a }));
    },
    onPointerMove: (h) => {
      if (!f.current) return;
      const x = (f.current.y - h.clientY) / m.current;
      s(Di(f.current.v + (x / 140) * (c - i), i, c));
    },
    onPointerUp: () => (f.current = null),
    onPointerCancel: () => (f.current = null),
    onDoubleClick: () => p !== void 0 && s(p),
    onKeyDown: (h) => {
      const x = (c - i) / 50;
      ((h.key === "ArrowUp" || h.key === "ArrowRight") &&
        (h.preventDefault(), s(Di(a + x, i, c))),
        (h.key === "ArrowDown" || h.key === "ArrowLeft") &&
          (h.preventDefault(), s(Di(a - x, i, c))));
    },
  };
}
function Ur({
  value: a,
  min: i = -100,
  max: c = 100,
  onChange: s,
  size: p = 32,
  label: m,
  def: f,
  variant: h = "grey",
}) {
  const x = gv(a, i, c, s, f),
    b = -135 + ((a - i) / (c - i)) * 270,
    S = {
      grey: ["radial-gradient(circle at 40% 30%,#a5a5aa,#5d5d63 70%)", "#fff"],
      black: ["radial-gradient(circle at 38% 30%,#55555c,#0c0c0e 70%)", "#fff"],
      silver: [
        "conic-gradient(from 20deg,#eee,#888,#ddd,#777,#eee,#999,#eee)",
        "#111",
      ],
      cream: ["radial-gradient(circle at 40% 30%,#fff6dc,#b9a77e 75%)", "#222"],
    }[h];
  return u.jsx("div", {
    ...x,
    "aria-label": m,
    title: `${m} — glisser verticalement, double-clic : réinitialiser`,
    className:
      "relative shrink-0 cursor-ns-resize touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
    style: {
      width: p,
      height: p,
      background: S[0],
      boxShadow: "0 3px 5px #0009, inset 0 0 0 1px #0006",
    },
    children: u.jsx("div", {
      className: "absolute inset-0",
      style: { transform: `rotate(${b}deg)` },
      children: u.jsx("div", {
        className: "absolute left-1/2 -translate-x-1/2 rounded-full",
        style: {
          top: 2,
          width: Math.max(2, p / 14),
          height: p * 0.38,
          background: S[1],
        },
      }),
    }),
  });
}
const An = ({
    x: a,
    y: i,
    w: c,
    h: s,
    children: p = void 0,
    className: m = "",
  }) =>
    u.jsx("div", {
      style: H(a, i, c, s),
      className: `rounded-lg border border-white/10 bg-[#222327] ${m}`,
      children: p,
    }),
  bv = 3612.618,
  xv = 240;
function vv(a) {
  const { live: i, pps: c } = Re.getState(),
    s = i ? Math.max(0, (a - Xe) / c) : Math.max(0, bv + ((a - Ra) / zt) * el),
    p = (m) => String(Math.floor(m)).padStart(2, "0");
  return `${p(s / 3600)}:${p((s / 60) % 60)}:${p(s % 60)}:${p((s * 25) % 25)}.${p((s * 2500) % 100)}`;
}
function yv(a) {
  const { live: i, pps: c } = Re.getState(),
    s = Math.max(
      0,
      i
        ? ((a - Xe) / c - Re.getState().gridOffset) / (240 / Re.getState().bpm)
        : (a - Xe) / zt,
    ),
    p = s * Zo,
    m = p * 4;
  return {
    bar: Math.floor(s) + 1,
    beat: Math.floor(p % Zo) + 1,
    division: Math.floor(m % 4) + 1,
    tick: Math.floor((m % 1) * xv) + 1,
  };
}
function wv(a) {
  const { bar: i, beat: c, division: s, tick: p } = yv(a);
  return [i, c, s, p].join("  ");
}
function kv() {
  const a = lt(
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
    i = (C, E, V, D, z, $) =>
      u.jsxs("button", {
        style: H(C, 36, E, 66),
        onClick: $,
        "aria-pressed": z,
        className: `flex flex-col items-center justify-center gap-2 rounded-lg text-[16px] hover:bg-white/5 ${z ? "bg-white/10 text-sky-400" : "text-zinc-200"}`,
        children: [D, V],
      }),
    c = (C, E, V, D) =>
      u.jsx("button", {
        "aria-label": C,
        title: C,
        onClick: E,
        className: `flex h-[46px] w-[56px] items-center justify-center rounded-full shadow-inner transition hover:brightness-125 ${V}`,
        children: D,
      }),
    s = (C, E, V, D) =>
      u.jsxs("div", {
        style: H(C, 36, E, 64),
        className:
          "flex flex-col items-center justify-center border-l border-white/10",
        children: [
          u.jsx("div", { className: "text-[21px] leading-7", children: V }),
          u.jsx("div", { className: "text-[15px] text-zinc-300", children: D }),
        ],
      }),
    p = a.listen ? (a.monitorVolume / 100) * 2 : 0,
    m = pd(a.meters.input),
    f = a.channels.some((C) => C.arm),
    { history: h } = a.meters,
    x = a.monitoring.source === "Avec effets" ? 1 : 0,
    b =
      a.monitoring.enabled && f
        ? (h[0] ?? 0) +
          x * (a.monitoring.delay / 100) * (h[4] ?? 0) +
          x *
            (a.monitoring.reverb / 100) *
            Math.max(0, ...h.map((C, E) => C * 0.85 ** E))
        : 0,
    S = a.playing ? a.level("stereo") : Math.min(1, b * 0.85 * p);
  return u.jsxs(u.Fragment, {
    children: [
      u.jsxs("div", {
        style: H(0, 0, 2048, 28),
        className:
          "border-b border-black bg-[#2b2c30] text-center text-[17px] leading-[26px] text-zinc-300",
        children: [
          "2SI Studio - Enregistrement Vocal",
          u.jsx("div", {
            className: "absolute left-3 top-[5px] flex gap-3",
            children: ["#ff5f57", "#febc2e", "#28c840"].map((C) =>
              u.jsx(
                "span",
                { className: "size-4 rounded-full", style: { background: C } },
                C,
              ),
            ),
          }),
        ],
      }),
      u.jsx("div", {
        style: H(0, 28, 2048, 81),
        className:
          "border-b border-black bg-gradient-to-b from-[#303135] to-[#28292d]",
      }),
      i(22, 90, "Pré-roll", u.jsx(tv, { size: 24 }), a.preroll, () =>
        a.setPreroll(!a.preroll),
      ),
      i(116, 90, "Cycle", u.jsx(lv, { size: 24 }), a.cycle, () =>
        a.setCycle(!a.cycle),
      ),
      i(208, 96, "Répétition", u.jsx(uv, { size: 24 }), a.repeat, () =>
        a.setRepeat(!a.repeat),
      ),
      u.jsxs("div", {
        style: H(370, 40, 332, 54),
        className:
          "flex items-center justify-between rounded-full border border-white/10 bg-[#1c1d20] px-1",
        children: [
          c(
            "Retour au début",
            () => a.seek(Xe),
            "bg-[#3a3b40]",
            u.jsx(sv, { fill: "currentColor", size: 22 }),
          ),
          c(
            a.playing ? "Pause" : "Lecture",
            a.play,
            "bg-[#178a2b]",
            a.playing && !a.recording
              ? u.jsx(nv, { fill: "currentColor", size: 22 })
              : u.jsx(av, { fill: "currentColor", size: 24 }),
          ),
          c(
            "Arrêt",
            a.stop,
            "bg-[#3a3b40]",
            u.jsx(fv, { fill: "currentColor", size: 20 }),
          ),
          c(
            "Enregistrer",
            a.record,
            `bg-[#6b1d20] ${a.recording ? "animate-pulse ring-2 ring-red-400" : ""}`,
            u.jsx(Xx, {
              className: "text-[#ff2d35]",
              fill: "currentColor",
              size: 24,
            }),
          ),
          c(
            "Boucle",
            () => a.setCycle(!a.cycle),
            a.cycle ? "bg-[#1668d9]" : "bg-[#3a3b40]",
            u.jsx(iv, { size: 24 }),
          ),
        ],
      }),
      u.jsx("div", {
        style: H(712, 34, 625, 68),
        className: "rounded-xl border border-white/10 bg-[#141518]",
      }),
      u.jsxs("div", {
        style: H(720, 36, 190, 64),
        className: "flex flex-col items-center justify-center tabular-nums",
        children: [
          u.jsx("div", {
            className: `text-[21px] leading-7 ${a.recording ? "text-red-400" : ""}`,
            children: vv(a.head),
          }),
          u.jsx("div", {
            className: "whitespace-pre text-[15px] text-zinc-300",
            children: wv(a.head),
          }),
        ],
      }),
      s(918, 86, String(a.bpm), "BPM"),
      u.jsx("button", {
        "aria-label": "Régler le BPM",
        onClick: dx,
        style: H(918, 36, 86, 64),
      }),
      s(1005, 88, a.signature.join("/"), "Métrique"),
      s(1094, 132, "La mineur", "Tonalité"),
      s(1227, 108, "48 kHz", "24 bit"),
      i(1352, 118, "Métronome", u.jsx(pv, { size: 24 }), a.metronome, () =>
        a.setMetronome(!a.metronome),
      ),
      u.jsx("div", { style: H(1472, 42, 1, 54), className: "bg-white/10" }),
      i(
        1480,
        104,
        "Écoute",
        a.listen ? u.jsx(Im, { size: 26 }) : u.jsx($m, { size: 26 }),
        !a.listen,
        () => a.setListen(!a.listen),
      ),
      u.jsxs("div", {
        style: H(1614, 38, 182, 60),
        className:
          "rounded-lg border border-white/10 bg-[#1c1d20] px-3 py-1.5 text-[16px]",
        children: [
          u.jsx("div", { children: "CPU" }),
          u.jsxs("div", { className: "mt-1", children: [12, "%"] }),
          u.jsx(Xo, {
            level: 0.6,
            className: "absolute left-[58px] top-[13px] h-[17px] w-[112px]",
          }),
          u.jsx(Xo, {
            level: 0.28,
            className:
              "absolute left-[58px] top-[37px] h-[10px] w-[112px] opacity-60",
          }),
        ],
      }),
      u.jsxs("div", {
        style: H(1810, 40, 70, 56),
        className: "text-[16px] leading-7",
        children: ["Entrée", u.jsx("br", {}), "Sortie"],
      }),
      u.jsxs("div", {
        style: H(1882, 38, 154, 60),
        className: "rounded-lg border border-white/10 bg-[#1c1d20]",
        children: [
          u.jsx(Xo, {
            level: m,
            className: "absolute left-4 top-[13px] h-[17px] w-[124px]",
          }),
          u.jsx(Xo, {
            level: S,
            className:
              "absolute left-4 top-[37px] h-[10px] w-[124px] opacity-70",
          }),
        ],
      }),
    ],
  });
}
function _m({ x: a, y: i, w: c }) {
  const { mode: s, setMode: p } = lt("mode", "setMode"),
    m = (f, h, x) =>
      u.jsxs("button", {
        onClick: () => p(f),
        "aria-pressed": s === f,
        className: `flex flex-1 items-center justify-center gap-3 rounded-lg text-[17px] font-medium transition ${s === f ? "bg-[#1673f0] text-white shadow-lg shadow-blue-900/40" : "text-zinc-400 hover:text-white"}`,
        children: [x, h],
      });
  return u.jsxs("div", {
    style: H(a, i, c, s === "rec" ? 36 : 46),
    className:
      "z-20 flex gap-1 rounded-xl border border-white/5 bg-[#141518] p-[2px]",
    children: [
      m("rec", "Enregistrement", u.jsx(md, { size: 18 })),
      m("mix", "Mixage", u.jsx(cv, { size: 18 })),
    ],
  });
}
const Sv = {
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
  },
  Nv = [
    [428, "1"],
    [603, "9"],
    [835, "17"],
    [1127, "25"],
    [1369, "33"],
    [1590, "41"],
  ],
  jv = (a) => Math.max(0, Math.min(100, ((a + 30) / 36) * 100));
function Cv({ t: a, i, g: c }) {
  const s = lt(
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
    p = s.channel(a.id),
    m = s.mode === "mix",
    f = a.kind === "mic" ? md : a.kind === "note" ? Yx : Vx,
    h = (S, C, E, V, D) =>
      u.jsx("button", {
        title: D,
        "aria-pressed": C,
        onClick: (z) => {
          (z.stopPropagation(), V());
        },
        className: `flex h-[24px] w-[25px] items-center justify-center rounded text-[15px] ${C ? E : "bg-[#3d3e43] hover:bg-[#505157]"}`,
        children: S,
      }),
    x = s.selected === a.id,
    b = m
      ? { num: 26, icon: 59, name: 111, slider: 236, knob: 328 }
      : { num: 27, icon: 59, name: 123, slider: 262, knob: 367 };
  return u.jsxs("div", {
    onClick: () => s.setSelected(a.id),
    style: H(0, i * c.rowH, c.width, c.rowH - 2),
    className: `border-b border-black/60 ${x ? "bg-[#34363c]" : "bg-[#2a2b2f]"}`,
    children: [
      u.jsx("div", {
        className: "absolute inset-y-0 left-0 w-[15px] opacity-70",
        style: { background: a.icon },
      }),
      u.jsx("span", {
        style: H(b.num, 27, 20, 20),
        className: "text-[16px]",
        children: i + 1,
      }),
      u.jsx(f, {
        style: { ...H(b.icon, 18, 42, 42), color: a.icon },
        strokeWidth: 2.4,
      }),
      u.jsx("div", {
        style: H(b.name, 10, 130, 22),
        className: "whitespace-nowrap text-[16px] font-semibold",
        children: a.name,
      }),
      i === 0 &&
        u.jsx("span", {
          style: H(b.name + 112, 16, 10, 10),
          className: `${m ? "rounded-[2px]" : "rounded-full"} bg-red-500 ${s.recording && p.arm ? "animate-ping" : ""}`,
        }),
      u.jsxs("div", {
        style: { position: "absolute", left: b.name, top: 37 },
        className: "flex gap-[5px]",
        children: [
          a.kind !== "wave" &&
            h(
              "R",
              p.arm,
              "bg-[#d5242b]",
              () => s.update(a.id, { arm: !p.arm }),
              "Armer pour l'enregistrement",
            ),
          a.kind !== "wave" &&
            h(
              "1",
              p.input,
              "bg-[#e58a0b]",
              () => s.update(a.id, { input: !p.input }),
              "Écoute de l'entrée",
            ),
          h(
            "M",
            p.mute,
            "bg-[#1683ff]",
            () => s.update(a.id, { mute: !p.mute }),
            "Muet",
          ),
          h(
            "S",
            p.solo,
            "bg-[#d8b10c] text-black",
            () => s.update(a.id, { solo: !p.solo }),
            "Solo",
          ),
        ],
      }),
      u.jsxs("div", {
        style: H(b.slider, 26, m ? 84 : 98, 22),
        className: "rounded bg-[#131416]",
        children: [
          u.jsx("div", {
            className:
              "absolute left-1.5 top-[8px] h-[6px] rounded-sm bg-gradient-to-r from-green-500 to-yellow-400",
            style: { width: `${s.level(a.id) * 86}%` },
          }),
          u.jsx(nl, {
            label: `Volume ${a.name}`,
            value: jv(p.db),
            color: "transparent",
            onChange: (S) =>
              s.update(a.id, {
                db: Math.round(((S / 100) * 36 - 30) * 10) / 10,
              }),
            className: "faint absolute inset-0 w-full",
          }),
        ],
      }),
      u.jsx("div", {
        style: { position: "absolute", left: b.knob - (m ? 3 : 0), top: 21 },
        children: u.jsx(Ur, {
          label: `Panoramique ${a.name}`,
          value: p.pan,
          def: 0,
          size: m ? 30 : 32,
          onChange: (S) => s.update(a.id, { pan: S }),
        }),
      }),
    ],
  });
}
re.memo(function ({ seed: a, color: i, points: c = 420 }) {
  let s = a * 9301 + 49297;
  const p = () => (s = (s * 9301 + 49297) % 233280) / 233280,
    m = Array.from({ length: c }, (x, b) => {
      const S =
        0.45 + 0.4 * Math.abs(Math.sin(b / 9 + a)) + 0.15 * Math.sin(b / 3.3);
      return Di(S * (0.25 + p() * 0.85), 0.04, 1) * 48;
    }),
    f = m.map((x, b) => `${b},${50 - x}`).join(" "),
    h = m
      .map((x, b) => `${b},${50 + x * 0.85}`)
      .reverse()
      .join(" ");
  return u.jsx("svg", {
    viewBox: `0 0 ${c - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: u.jsx("polygon", { points: `${f} ${h}`, fill: i }),
  });
});
function tm({ peaks: a, color: i }) {
  const c = a.map((p, m) => `${m},${50 - p * 48}`).join(" "),
    s = a
      .map((p, m) => `${m},${50 + p * 48 * 0.85}`)
      .reverse()
      .join(" ");
  return u.jsx("svg", {
    viewBox: `0 0 ${a.length - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: u.jsx("polygon", { points: `${c} ${s}`, fill: i }),
  });
}
function Fm() {
  const { files: a, pps: i } = lt("files", "pps"),
    c = lt(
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
      "livePeaks",
      "bpm",
      "markers",
      "gridOffset",
      "pps",
    ),
    s = Sv[c.mode],
    p = (E) => (E - 424) * s.k,
    m = re.useRef(null),
    f = re.useRef(null),
    h = (E, V) => {
      E &&
        V &&
        Math.abs(V.scrollTop - E.scrollTop) > 1 &&
        (V.scrollTop = E.scrollTop);
    },
    x = (E) => {
      const V = E.currentTarget.getBoundingClientRect();
      c.seek(424 + ((E.clientX - V.left) / V.width) * (s.tlW / s.k));
    },
    b = Nm(c.channels),
    S = Math.max(c.tracks.length, 6),
    C = p(c.head);
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", {
        ref: m,
        onScroll: () => h(m.current, f.current),
        style: H(s.left, s.top, s.width, s.bottom - s.top),
        className: "no-scrollbar overflow-y-auto rounded-b-lg bg-[#222327]",
        children: u.jsx("div", {
          style: { height: S * s.rowH, position: "relative" },
          children: c.tracks.map((E, V) =>
            u.jsx(Cv, { t: E, i: V, g: s }, E.id),
          ),
        }),
      }),
      u.jsxs("div", {
        style: H(s.tlX, s.ruler, s.tlW, s.bottom - s.ruler),
        className: "overflow-hidden bg-[#1c1d20]",
        children: [
          u.jsx("div", {
            onPointerDown: x,
            className:
              "absolute inset-x-0 top-0 cursor-pointer border-b border-white/15",
            style: {
              height: s.marker - s.ruler,
              background: `${je.ui.gridBackground(s.k, "#ffffff30", 29)} bottom/100% 7px no-repeat`,
            },
            children: je.ui
              .rulerLabels(Nv)
              .map(([E, V]) =>
                u.jsx(
                  "span",
                  {
                    className:
                      "absolute top-0 h-full border-l border-white/30 pl-1 text-[15px] leading-5",
                    style: { left: p(E) },
                    children: V,
                  },
                  V,
                ),
              ),
          }),
          c.autoPunch &&
            [c.punchIn, c.punchOut].map((E, V) =>
              u.jsx(
                "span",
                {
                  title: V ? "Punch out" : "Punch in",
                  className:
                    "pointer-events-none absolute top-0 z-10 h-[16px] w-[3px] bg-red-500",
                  style: { left: p(je.punchX(E)) - (V ? 3 : 0) },
                },
                V,
              ),
            ),
          je.ui
            .blocks()
            .map((E) =>
              u.jsx(
                "button",
                {
                  onClick: () => c.seek(Math.max(428, E.x1)),
                  className:
                    "absolute rounded-[3px] pl-2 text-left text-[16px] font-semibold hover:brightness-125",
                  style: {
                    left: p(E.x1),
                    width: (E.x2 - E.x1) * s.k,
                    top: s.marker - s.ruler,
                    height: 33,
                    background: E.color,
                  },
                  children: E.name,
                },
                E.id,
              ),
            ),
          u.jsx(je.ui.CycleZone, { k: s.k, height: s.marker - s.ruler }),
        ],
      }),
      u.jsx("div", {
        ref: f,
        onScroll: () => h(f.current, m.current),
        onPointerDown: x,
        style: {
          ...H(s.tlX, s.marker + 35, s.tlW, s.bottom - s.marker - 35),
          background: je.ui.gridBackground(s.k, "#ffffff12", 29 * s.k),
        },
        className: "no-scrollbar overflow-y-auto overflow-x-hidden",
        children: u.jsx("div", {
          className: "relative",
          style: { height: S * s.clipStep + 6 },
          children: c.tracks.map((E, V) => {
            const D = c.channel(E.id),
              z = D.mute || (b && !D.solo),
              $ = s.clipTop - s.marker - 35 + V * s.clipStep,
              ae =
                c.recording &&
                D.arm &&
                c.recordStart !== null &&
                c.head > c.recordStart
                  ? [
                      {
                        track: E.id,
                        x1: c.recordStart,
                        x2: Math.min(c.head, c.recordEnd ?? c.head),
                        live: !0,
                      },
                    ]
                  : [],
              Se = tl(c.regions, E.id, E.clip),
              Y = Pm(c),
              me = a[E.id],
              Oe = me ? Xe : X0(E.x1, Se),
              W = qc(Se);
            return u.jsxs(
              "div",
              {
                children: [
                  E.clip &&
                    (
                      me?.clips ?? [
                        {
                          id: 0,
                          x: Oe,
                          w: me ? me.duration * i : E.x2 - E.x1,
                          peaks: me?.clip,
                        },
                      ]
                    ).map((O, q) =>
                      u.jsxs(
                        "div",
                        {
                          onPointerDown: () =>
                            c.selectRegion({ track: E.id, name: E.clip }),
                          onClick: () =>
                            !c.recording &&
                            Vr({ type: "clip", track: E.id, takeId: O.id }),
                          "data-region": E.id,
                          className: `absolute overflow-hidden rounded-md border ${Y?.track === E.id && Y.name === E.clip ? "outline outline-2 outline-amber-300" : ""}`,
                          style: {
                            left: p(me?.clips ? Xe + O.start * i : O.x),
                            width: (me?.clips ? O.duration * i : O.w) * s.k,
                            top: $,
                            height: s.clipH,
                            background: E.region,
                            borderColor:
                              c.selected === E.id ? "#fff9" : E.wave + "66",
                            opacity: z ? 0.35 : 1,
                          },
                          children: [
                            me &&
                              u.jsx("div", {
                                className:
                                  "absolute inset-x-0 bottom-1 top-[20px]",
                                children: u.jsx(tm, {
                                  peaks: O.peaks,
                                  color: E.wave,
                                }),
                              }),
                            u.jsx("span", {
                              className:
                                "absolute left-1.5 top-0.5 whitespace-nowrap text-[16px] font-semibold",
                              children: E.clip.replace(
                                /01$/,
                                String(q + 1).padStart(2, "0"),
                              ),
                            }),
                            W.length > 0 &&
                              u.jsx("span", {
                                className:
                                  "absolute right-1 top-0.5 z-10 whitespace-nowrap rounded bg-black/70 px-1 text-[12px] text-amber-200",
                                children: W.join(" · "),
                              }),
                            E.id === "instr" &&
                              u.jsxs("svg", {
                                className: "absolute inset-0 h-full w-full",
                                viewBox: "0 0 100 100",
                                preserveAspectRatio: "none",
                                children: [
                                  u.jsx("path", {
                                    d: "M0 34 H93 L100 92",
                                    fill: "none",
                                    stroke: "#d1fae5",
                                    strokeWidth: "1.5",
                                    vectorEffect: "non-scaling-stroke",
                                  }),
                                  u.jsx("path", {
                                    d: "M93 34 H100 V92 Z",
                                    fill: "#0006",
                                  }),
                                ],
                              }),
                          ],
                        },
                        O.id,
                      ),
                    ),
                  [...c.takes.filter((O) => O.track === E.id), ...ae].map(
                    (O, q) => {
                      const ne = `Prise ${q + 1}`,
                        Z = tl(c.regions, E.id, ne),
                        _ = qc(Z);
                      return u.jsxs(
                        "div",
                        {
                          onPointerDown: () =>
                            c.selectRegion({ track: E.id, name: ne }),
                          className: `absolute overflow-hidden rounded-md border border-red-300 bg-red-700/90 ${Y?.track === E.id && Y.name === ne ? "outline outline-2 outline-amber-300" : ""}`,
                          style: {
                            left: p(X0(O.x1, Z)),
                            width: (O.x2 - O.x1) * s.k,
                            top: $,
                            height: s.clipH,
                          },
                          children: [
                            u.jsx("span", {
                              className:
                                "absolute left-1 top-0.5 whitespace-nowrap text-[13px]",
                              children: [ne, ..._].join(" · "),
                            }),
                            u.jsx("div", {
                              className: "absolute inset-x-0 bottom-1 top-5",
                              style: { transform: `scaleY(${zm(Z.velocity)})` },
                              children:
                                O.live && c.livePeaks.length > 1
                                  ? u.jsx(tm, {
                                      peaks: c.livePeaks,
                                      color: "#fecaca",
                                    })
                                  : null,
                            }),
                          ],
                        },
                        q,
                      );
                    },
                  ),
                ],
              },
              E.id,
            );
          }),
        }),
      }),
      u.jsx("div", {
        style: H(s.tlX + 8, s.bottom + 3, s.tlW - 16, 9),
        className: "rounded-full bg-[#2b2c30]",
        children: u.jsx("div", {
          className: "h-full rounded-full bg-[#55565c]",
          style: { width: c.mode === "rec" ? "94%" : "64%" },
        }),
      }),
      u.jsxs("div", {
        className: "pointer-events-none z-10",
        style: H(s.tlX + C - 1, s.ruler + 20, 2, s.bottom - s.ruler - 20),
        children: [
          u.jsx("div", { className: "absolute inset-0 bg-white" }),
          u.jsx("div", {
            className:
              "absolute -left-[5px] top-0 h-[16px] w-[12px] bg-zinc-200",
            style: { clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)" },
          }),
        ],
      }),
    ],
  });
}
const nm = 183,
  Qe = 1427,
  Ta = 225,
  Uo = Qe - 50,
  La = 50,
  Ti = 249,
  Dm = 760,
  Kc = Qe / (Dm - 1);
function Mv(a, i) {
  return a.reduce((c, s) => {
    if (i < s.from || i > s.to) return c;
    const p = (i - s.from) / (s.to - s.from);
    return c * (s.type === "in" ? p : 1 - p);
  }, 1);
}
function Ev(a) {
  const i = [];
  let c = -1;
  for (let s = 0; s <= a.length; s++)
    a[s] === 0 && c < 0
      ? (c = s)
      : a[s] !== 0 &&
        c >= 0 &&
        (i.push([c * Kc, Math.min(Qe, s * Kc)]), (c = -1));
  return i;
}
const Pv = (a) => `${((a / Ta) * el).toFixed(2).replace(".", ",")} s`;
function zv() {
  const a = lt(
      "tracks",
      "selectedTrack",
      "selectedRegion",
      "head",
      "notify",
      "regions",
      "files",
    ),
    [i, c] = re.useState("Sélection"),
    [s, p] = re.useState("Piste"),
    [m, f] = re.useState([479, 826]),
    [h, x] = re.useState({}),
    [b, S] = re.useState({}),
    [C, E] = re.useState(null),
    [V, D] = re.useState("Intelligent"),
    [z, $] = re.useState("Zoom"),
    [ae, Se] = re.useState(La),
    [Y, me] = re.useState([479, 826]),
    Oe = re.useRef(null),
    W = re.useRef(null),
    O = a.selectedTrack,
    q = a.tracks.find((F) => F.id === O);
  a.tracks.indexOf(q) * 7 + 2;
  const { files: ne, duration: Z } = Re.getState(),
    _ = { samples: ne[O]?.editor ?? [], splits: [], fades: [], crop: null },
    fe = b[O],
    Ue = fe ?? (O === "lead" ? "#4aa8ff" : q.wave),
    qe = s === "Région",
    K = qe
      ? Math.min(8, Math.max(1, (Uo * 0.86) / (Y[1] - Y[0])))
      : z === "×2"
        ? 2
        : z === "×4"
          ? 4
          : 1,
    L = Qe * K - Uo,
    B = (F) => Math.max(Math.min(La, L), Math.min(L, F)),
    ee = B(qe ? ((Y[0] + Y[1]) / 2) * K - Uo / 2 : ae),
    ie = (F) => F * K,
    Ce = Z
      ? Math.min(Qe, ((a.head - Xe) / Re.getState().pps / Z) * Qe)
      : (((689 + (a.head - Ra) * (Ta / zt)) % Qe) + Qe) % Qe;
  re.useEffect(() => p("Piste"), [O]);
  const w = (F) => {
      const se = F === "×2" ? 2 : F === "×4" ? 4 : 1,
        ze = (m[0] + m[1]) / 2;
      (p("Piste"), $(F), Se(se === 1 ? La : ze * se - Uo / 2));
    },
    A = () => Re.getState().soon(),
    U = (F) => (F === "Sélection" ? c(F) : Re.getState().soon()),
    X = (F) => {
      if (V === "Désactivé") return F;
      const se = V === "Mesure" ? Ta : Ta / 4,
        ze = Ti + Math.round((F - Ti) / se) * se;
      if (V !== "Intelligent") return Math.max(0, Math.min(Qe, ze));
      const Ye = [ze, Ce, ..._.splits, ...Ev(_.samples).flat()].reduce(
        (mn, bt) => (Math.abs(bt - F) < Math.abs(mn - F) ? bt : mn),
      );
      return Math.abs(Ye - F) * K <= 10 ? Math.max(0, Math.min(Qe, Ye)) : F;
    },
    le = (F) => {
      const se = F.currentTarget.getBoundingClientRect();
      return Math.max(0, Math.min(Qe, ((F.clientX - se.left) / se.width) * Qe));
    },
    ce = (F) => {
      F.currentTarget.setPointerCapture(F.pointerId);
      const se = le(F);
      if (Math.abs(se - m[0]) * K < 12) Oe.current = "a";
      else if (Math.abs(se - m[1]) * K < 12) Oe.current = "b";
      else {
        const ze = X(se);
        ((Oe.current = ze), f([ze, ze]));
      }
    },
    Ne = (F) => {
      const se = Oe.current;
      if (se === null) return;
      const ze = X(le(F));
      f(([Ye, mn]) =>
        se === "a"
          ? [Math.min(ze, mn), mn]
          : se === "b"
            ? [Ye, Math.max(ze, Ye)]
            : [Math.min(se, ze), Math.max(se, ze)],
      );
    },
    et = (F) => {
      const se = le(F),
        ze = [0, ..._.splits, Qe],
        Ye = ze.findIndex((mn) => mn > se);
      Ye > 0 && f([ze[Ye - 1], ze[Ye]]);
    },
    De = _.samples.map((F, se) => F * Mv(_.fades, se * Kc)),
    Fn = tl(a.regions, O, q.clip),
    gr = zm(Fn.velocity),
    Wa = [
      ...De.map((F, se) => `${se},${50 - F * gr}`),
      ...De.map((F, se) => `${se},${50 + F * 0.85 * gr}`).reverse(),
    ].join(" "),
    hl =
      V === "Temps" || (V !== "Désactivé" && K >= 2)
        ? Array.from(
            { length: 26 },
            (F, se) => Ti + (se - 4) * (Ta / 4),
          ).filter((F) => F > 0 && F < Qe)
        : [],
    ln = 84 / K,
    Xa = L > La ? ((ee - La) / (L - La)) * (100 - ln) : 0,
    Ga = [
      ["Sélection", J0],
      ["Couper", Z0],
      ["Coller", Gx],
      ["Fondre", Ux],
      ["Scinder", dv],
      ["Rogner", Kx],
    ],
    fs = [
      [190, 36, J0, "Sélection"],
      [238, 36, Z0, "Couper"],
      [285, 30, Jx, "Effacer les modifications"],
      [319, 32, hv, "Forme d'onde"],
      [357, 34, Am, "Réglages"],
      [402, 36, hd, "Lier"],
      [447, 26, Qx, "Marqueur"],
    ],
    Dn = () => () => Re.getState().soon();
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(An, { x: 12, y: 731, w: 1602, h: 329 }),
      u.jsxs("div", {
        style: H(25, 740, 600, 30),
        className: "flex items-center gap-3 text-[16px]",
        children: [
          u.jsx(Qt, {
            label: "Édition",
            className: "btn",
            items: [
              ["Annuler les modifications", () => Vr({ type: "edit" })],
              ["Couper la sélection", () => U("Couper")],
              ["Coller", () => U("Coller")],
            ],
          }),
          u.jsx(Qt, {
            label: "Fonctions",
            className: "btn",
            items: [
              ["Fondu sur la sélection", () => U("Fondre")],
              ["Normaliser"],
              ["Inverser la phase"],
            ],
          }),
          u.jsx(Qt, {
            label: "Présentation",
            className: "btn",
            items: [
              ["Zoom ×1", () => w("Zoom")],
              ["Zoom ×2", () => w("×2")],
              ["Zoom ×4", () => w("×4")],
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        style: H(705, 741, 260, 28),
        className: "flex gap-1 text-[16px]",
        children: [
          ["Piste", "Région"].map((F) =>
            u.jsx(
              "button",
              {
                "aria-pressed": s === F,
                onClick: () => {
                  if (F === "Région") {
                    if (m[1] - m[0] < 4)
                      return a.notify("Sélectionnez d'abord une région");
                    me(m);
                  }
                  p(F);
                },
                className: `w-[72px] rounded-md ${s === F ? "bg-[#1673f0]" : "hover:bg-white/10"}`,
                children: F,
              },
              F,
            ),
          ),
          u.jsx(Qt, {
            label: "Couleur",
            className: `btn h-full ${fe ? "!border-[#1673f0]" : ""}`,
            items: [
              ["Couleur de piste", Dn()],
              ["Turquoise", Dn()],
              ["Rose", Dn()],
              ["Orange", Dn()],
              ["Vert", Dn()],
            ],
          }),
        ],
      }),
      qe &&
        u.jsxs("div", {
          style: H(980, 745, 420, 22),
          className: "truncate text-[14px] text-sky-300",
          children: [
            a.selectedRegion?.name ?? q.clip ?? q.name,
            " · mesure",
            " ",
            (Z ? ((Y[0] / Qe) * Z) / el + 1 : 15 + (Y[0] - Ti) / Ta)
              .toFixed(2)
              .replace(".", ","),
            " · durée",
            " ",
            Z
              ? `${(((Y[1] - Y[0]) / Qe) * Z).toFixed(2).replace(".", ",")} s`
              : Pv(Y[1] - Y[0]),
            qc(Fn).map((F) => ` · ${F}`),
          ],
        }),
      u.jsxs("div", {
        style: H(1418, 741, 190, 28),
        className: "flex items-center gap-2 text-[16px]",
        children: [
          "Aimant : ",
          u.jsx(fn, {
            label: "Aimant",
            options: ["Intelligent", "Mesure", "Temps", "Désactivé"],
            value: V,
            onChange: D,
            className: "h-[28px] flex-1",
          }),
        ],
      }),
      u.jsx("div", {
        style: H(14, 776, 160, 282),
        className: "border-r border-t border-white/10 pt-2",
        children: Ga.map(([F, se]) =>
          u.jsxs(
            "button",
            {
              onClick: () => U(F),
              className: `mx-2 flex h-[34.5px] w-[142px] items-center gap-4 rounded-md px-2 text-[16px] ${i === F ? "bg-white/10" : "hover:bg-white/5"}`,
              children: [u.jsx(se, { size: 20 }), " ", F],
            },
            F,
          ),
        ),
      }),
      u.jsx("div", {
        style: H(nm, 780, Qe, 36),
        className: "border-y border-white/10 bg-[#26272b]",
      }),
      fs.map(([F, se, ze, Ye]) =>
        u.jsx(
          "button",
          {
            title: Ye,
            "aria-label": Ye,
            style: H(F, 785, se, 26),
            onClick: () =>
              Ye === "Effacer les modifications"
                ? A()
                : Ye === "Couper" || Ye === "Sélection"
                  ? U(Ye)
                  : Ye === "Marqueur"
                    ? je.ui.addMarker()
                    : a.notify("Bientôt"),
            className: `flex items-center justify-center rounded border border-white/10 ${i === Ye ? "bg-white/15" : "bg-[#1d1e22] hover:bg-white/10"}`,
            children: u.jsx(ze, { size: 17 }),
          },
          Ye,
        ),
      ),
      u.jsx("div", {
        style: H(486, 785, 80, 26),
        children: u.jsx(fn, {
          label: "Zoom",
          options: ["Zoom", "×2", "×4"],
          value: z,
          onChange: w,
          className: "h-full w-full text-[15px]",
        }),
      }),
      u.jsx("div", {
        style: H(nm, 817, 50, 224),
        className: "bg-[#232428] text-right text-[13px] text-zinc-400",
        children: [
          ["0 dB", 26],
          ["-6", 70],
          ["0", 104],
          ["-6", 146],
          ["-∞", 186],
        ].map(([F, se], ze) =>
          u.jsx(
            "span",
            { className: "absolute right-1", style: { top: se }, children: F },
            ze,
          ),
        ),
      }),
      u.jsx("div", {
        style: H(233, 817, Uo, 224),
        className: "overflow-hidden",
        onWheel: (F) => !qe && Se(B(ee + F.deltaX + F.deltaY)),
        children: u.jsxs("div", {
          "data-testid": "wave",
          onPointerDown: ce,
          onPointerMove: Ne,
          onPointerUp: () => (Oe.current = null),
          onDoubleClick: et,
          className: "absolute top-0 h-full cursor-crosshair touch-none",
          style: { left: -ee, width: ie(Qe) },
          children: [
            u.jsx("div", {
              className: "absolute inset-x-0 bottom-0 top-[32px] bg-[#0b3a7a]",
              style: fe
                ? { background: `color-mix(in srgb, ${fe} 28%, #101216)` }
                : void 0,
            }),
            u.jsx("div", {
              className: "absolute inset-x-0 bottom-1 top-[36px]",
              children: u.jsx("svg", {
                viewBox: `0 0 ${Dm - 1} 100`,
                preserveAspectRatio: "none",
                className: "h-full w-full",
                children: u.jsx("polygon", { points: Wa, fill: Ue }),
              }),
            }),
            hl.map((F) =>
              u.jsx(
                "div",
                {
                  className:
                    "absolute bottom-0 top-[32px] border-l border-dashed border-white/10",
                  style: { left: ie(F) },
                },
                F,
              ),
            ),
            [0, 1, 2, 3, 4, 5].map((F) =>
              u.jsx(
                "div",
                {
                  className:
                    "absolute inset-y-0 border-l border-white/20 pl-1 text-[15px]",
                  style: { left: ie([249, 479, 704, 929, 1152, 1374][F]) },
                  children: Z
                    ? Math.floor(
                        (([249, 479, 704, 929, 1152, 1374][F] / Qe) * Z) / el,
                      ) + 1
                    : 15 + F,
                },
                F,
              ),
            ),
            [].map(([F, se]) =>
              u.jsx(
                "div",
                {
                  "data-testid": "silence",
                  className:
                    "absolute bottom-0 top-[32px] flex items-center justify-center bg-[#10192b]",
                  style: { left: ie(F), width: ie(se - F) },
                  children: u.jsx("div", {
                    className: "h-px w-full bg-blue-300/60",
                  }),
                },
                F,
              ),
            ),
            _.fades.map((F) =>
              u.jsxs(
                "svg",
                {
                  "data-testid": "fade",
                  viewBox: "0 0 100 100",
                  preserveAspectRatio: "none",
                  className:
                    "pointer-events-none absolute top-[32px] h-[calc(100%-32px)]",
                  style: { left: ie(F.from), width: ie(F.to - F.from) },
                  children: [
                    u.jsx("polygon", {
                      points:
                        F.type === "in"
                          ? "0,0 100,0 0,100"
                          : "0,0 100,0 100,100",
                      fill: "#1c1d20",
                      opacity: "0.75",
                    }),
                    u.jsx("line", {
                      x1: "0",
                      y1: F.type === "in" ? 100 : 0,
                      x2: "100",
                      y2: F.type === "in" ? 0 : 100,
                      stroke: "#fff",
                      strokeWidth: "1.5",
                      vectorEffect: "non-scaling-stroke",
                    }),
                  ],
                },
                `${F.from}-${F.to}`,
              ),
            ),
            _.crop,
            qe &&
              [
                [0, Y[0]],
                [Y[1], Qe],
              ].map(([F, se], ze) =>
                u.jsx(
                  "div",
                  {
                    className:
                      "pointer-events-none absolute bottom-0 top-[32px] bg-black/50",
                    style: { left: ie(F), width: ie(se - F) },
                  },
                  ze,
                ),
              ),
            _.splits.map((F) =>
              u.jsx(
                "div",
                {
                  "data-testid": "split",
                  className:
                    "absolute bottom-0 top-[32px] w-[2px] bg-yellow-300",
                  style: { left: ie(F) },
                },
                F,
              ),
            ),
            u.jsx("div", {
              className:
                "pointer-events-none absolute bottom-[6px] top-[32px] border-2 border-white/80 bg-sky-200/25",
              style: { left: ie(m[0]), width: ie(m[1] - m[0]) },
              children: [
                "-left-[5px] -top-[1px]",
                "-right-[5px] -top-[1px]",
                "-left-[5px] -bottom-[1px]",
                "-right-[5px] -bottom-[1px]",
              ].map((F) =>
                u.jsx(
                  "span",
                  {
                    className: `absolute size-[9px] rounded-[2px] bg-white ${F}`,
                  },
                  F,
                ),
              ),
            }),
            u.jsx("div", {
              className:
                "pointer-events-none absolute inset-y-0 w-[2px] bg-white",
              style: { left: ie(Ce) },
              children: u.jsx("span", {
                className:
                  "absolute -left-[6px] top-0 h-[17px] w-[14px] bg-zinc-200",
                style: {
                  clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)",
                },
              }),
            }),
          ],
        }),
      }),
      u.jsx("div", {
        style: H(226, 1044, 1375, 10),
        className: "rounded-full bg-[#2e2f33]",
        children: u.jsx("div", {
          className:
            "absolute h-full cursor-grab touch-none rounded-full bg-[#56575d]",
          style: { width: `${ln}%`, left: `${Xa}%` },
          onPointerDown: (F) => {
            (F.currentTarget.setPointerCapture(F.pointerId),
              (W.current = { x: F.clientX, pan: ee }));
          },
          onPointerMove: (F) => {
            const se = W.current,
              ze = F.currentTarget.parentElement.getBoundingClientRect().width;
            se && !qe && Se(B(se.pan + ((F.clientX - se.x) / ze) * Qe * K));
          },
          onPointerUp: () => (W.current = null),
        }),
      }),
    ],
  });
}
function _a({
  label: a,
  value: i,
  options: c,
  onChange: s,
  disabled: p,
  className: m = "",
}) {
  return u.jsx("select", {
    "aria-label": a,
    title: a,
    value: i,
    disabled: p,
    onChange: (f) => s(f.target.value),
    className: `min-w-0 cursor-pointer rounded border border-white/10 bg-[#1b1c20] px-1 outline-none disabled:cursor-default disabled:opacity-40 ${m}`,
    children: c.map((f) => {
      const [h, x] = Array.isArray(f) ? f : [f, f];
      return u.jsx("option", { value: h, children: x }, h);
    }),
  });
}
function bd(a) {
  const i = a.id;
  return {
    sendLocked: ["master", "stereo"].includes(i),
    sends: Cm.filter(
      ([c]) =>
        !(c === "bus1" && i === "delay") && !(c === "bus2" && i === "reverb"),
    ),
    outputLocked: ["master", "stereo"].includes(i),
    outputs:
      i === "stereo"
        ? [["stereo", "Matérielle"]]
        : Mm.filter(([c]) => !(c === "bus1" && i === "delay")),
  };
}
const Bm = (a) =>
  a === "Off"
    ? "bg-[#48494f]"
    : a === "Read"
      ? "bg-green-700"
      : a === "Write"
        ? "bg-red-700"
        : "bg-amber-700";
function Hm({ channel: a }) {
  const { update: i } = lt("update"),
    c = bd(a);
  return [
    ["Envoi", "send", c.sends, c.sendLocked],
    ["Sortie", "output", c.outputs, c.outputLocked],
    ["Automation", "auto", Qo, !1],
  ].map(([s, p, m, f]) =>
    u.jsxs(
      "label",
      {
        className:
          "flex h-[24px] items-center justify-between gap-2 text-[14px]",
        children: [
          u.jsx("span", { className: "text-zinc-300", children: s }),
          u.jsx(_a, {
            label: `${s} ${a.name}`,
            value: a[p],
            options: m,
            disabled: f,
            onChange: (h) => i(a.id, { [p]: h }),
            className: "h-[22px] w-[122px]",
          }),
        ],
      },
      p,
    ),
  );
}
function Mc({ label: a, value: i, min: c, max: s, unit: p, onChange: m }) {
  const f = (h) => Math.max(c, Math.min(s, Math.round(h) || 0));
  return u.jsxs("div", {
    className: "flex items-center gap-1",
    children: [
      u.jsx("input", {
        "aria-label": a,
        type: "range",
        min: c,
        max: s,
        value: i,
        onChange: (h) => m(+h.target.value),
        onDoubleClick: () => m(0),
        className: "h-[16px] w-[66px] accent-[#1683ff]",
      }),
      u.jsx("input", {
        "aria-label": `${a} (valeur)`,
        type: "number",
        min: c,
        max: s,
        value: i,
        onChange: (h) => m(f(+h.target.value)),
        className:
          "h-[22px] w-[46px] rounded border border-white/10 bg-[#1b1c20] px-1 text-right",
      }),
      u.jsx("span", {
        className: "w-[14px] text-[11px] text-zinc-500",
        children: p,
      }),
    ],
  });
}
function Vm() {
  const a = lt(
      "selectedRegion",
      "selectedTrack",
      "tracks",
      "regions",
      "setRegion",
    ),
    i = Pm(a),
    c = a.tracks.find((f) => f.id === i?.track);
  if (!i)
    return u.jsx("p", {
      className: "text-[13px] text-zinc-400",
      children: "Aucune région sur cette piste. Enregistrez une prise.",
    });
  const s = tl(a.regions, i.track, i.name),
    p = (f) => a.setRegion(Em(i.track, i.name), f),
    m = (f, h) =>
      u.jsxs("div", {
        className: "flex h-[27px] items-center justify-between text-[14px]",
        children: [
          u.jsx("span", { className: "text-zinc-300", children: f }),
          h,
        ],
      });
  return u.jsxs("section", {
    "aria-label": "Paramètres de région",
    children: [
      u.jsxs("h3", {
        className: "mb-1 truncate text-[15px] font-semibold",
        title: `${i.name} — ${c?.name}`,
        children: ["Région : ", i.name],
      }),
      m(
        "Source",
        u.jsx(_a, {
          label: "Source",
          value: s.source,
          options: Ax,
          onChange: (f) => p({ source: f }),
          className: "h-[22px] w-[130px]",
        }),
      ),
      m(
        "Quantification",
        u.jsx(_a, {
          label: "Quantification",
          value: s.quant,
          options: Ix,
          onChange: (f) => p({ quant: f }),
          className: "h-[22px] w-[110px]",
        }),
      ),
      u.jsx("div", {
        className: s.quant === "Désactivé" ? "opacity-50" : "",
        title: "Actif avec une quantification",
        children: m(
          "Q-Swing",
          u.jsx(Mc, {
            label: "Q-Swing",
            value: s.swing,
            min: 0,
            max: 100,
            unit: "%",
            onChange: (f) => p({ swing: f }),
          }),
        ),
      }),
      m(
        "Transposition",
        u.jsx(Mc, {
          label: "Transposition",
          value: s.transpose,
          min: -24,
          max: 24,
          unit: "st",
          onChange: (f) => p({ transpose: f }),
        }),
      ),
      m(
        "Vélocité",
        u.jsx(Mc, {
          label: "Vélocité",
          value: s.velocity,
          min: -99,
          max: 99,
          unit: "",
          onChange: (f) => p({ velocity: f }),
        }),
      ),
    ],
  });
}
function Um({
  channel: a,
  rowClass: i = "h-[19px] text-[12.5px]",
  showNumbers: c = !1,
}) {
  const s = lt(
    "selected",
    "selectedSlot",
    "selectSlot",
    "toggleBypass",
    "removeInsert",
  );
  return u.jsx("div", {
    className: "flex w-full flex-col gap-[2px]",
    children: a.inserts.map((p, m) => {
      const f = s.selected === a.id && s.selectedSlot === m,
        h = p
          ? p.bypass
            ? "bg-[#3a3b40] text-zinc-500 line-through"
            : "bg-[#1561bd] hover:bg-[#1c74dd]"
          : "border border-dashed border-white/15 text-zinc-500 hover:bg-white/10";
      return u.jsxs(
        "div",
        {
          className: `group flex w-full shrink-0 items-center gap-[2px] rounded-[4px] ${i} ${f ? "outline outline-2 outline-amber-400" : ""}`,
          children: [
            p &&
              u.jsx("button", {
                "aria-label": `Bypass ${p.name} (${a.name})`,
                "aria-pressed": p.bypass,
                title: p.bypass ? "Réactiver" : "Contourner (bypass)",
                onClick: () => s.toggleBypass(a.id, m),
                className: `h-full w-[17px] shrink-0 rounded-l-[4px] text-[11px] ${p.bypass ? "bg-[#2b2c30] text-zinc-500" : "bg-[#0e4a94] text-sky-200"}`,
                children: "⏻",
              }),
            u.jsxs("button", {
              "aria-label": `${a.name}, insert ${m + 1} : ${p?.name ?? "libre"}`,
              "aria-pressed": f,
              title:
                p?.name ??
                "Emplacement libre — choisir un plug-in dans la bibliothèque",
              onClick: () => {
                (s.selectSlot(a.id, m),
                  Re.getState().mode !== "mix" &&
                    Re.getState().notify(
                      `Insert ${m + 1} ciblé — bibliothèque disponible en Mixage`,
                    ));
              },
              onContextMenu: (x) => {
                (x.preventDefault(), s.removeInsert(a.id, m));
              },
              className: `h-full min-w-0 flex-1 truncate px-1 ${p ? "rounded-r-[4px]" : "rounded-[4px]"} ${h}`,
              children: [
                c &&
                  u.jsx("span", {
                    className: "mr-1 opacity-60",
                    children: m + 1,
                  }),
                p?.name ?? "Insert libre",
              ],
            }),
            p &&
              u.jsx("button", {
                "aria-label": `Retirer ${p.name} (${a.name})`,
                title: "Retirer",
                onClick: () => s.removeInsert(a.id, m),
                className:
                  "hidden h-full w-[15px] shrink-0 rounded bg-black/40 group-focus-within:block group-hover:block hover:bg-red-700",
                children: "×",
              }),
          ],
        },
        m,
      );
    }),
  });
}
function qm() {
  const a = lt(
      "channel",
      "selected",
      "channels",
      "level",
      "update",
      "playing",
      "tick",
      "limiter",
      "regions",
    ),
    i = a.channel(a.selected),
    c = i.send === "bus1" || i.output === "bus1";
  return u.jsxs("section", {
    "aria-label": "Piste",
    children: [
      u.jsxs("h3", {
        className: "mb-1.5 truncate text-[15px] font-semibold",
        children: ["Piste : ", i.name],
      }),
      u.jsx(Um, {
        channel: i,
        rowClass: "h-[22px] text-[13px]",
        showNumbers: !0,
      }),
      u.jsx("div", {
        className: "mt-2 flex flex-col gap-[3px]",
        children: u.jsx(Hm, { channel: i }),
      }),
      u.jsxs("div", {
        className:
          "mt-1.5 flex items-center justify-center gap-1.5 text-[12.5px]",
        "aria-label": "Chemin du signal",
        children: [
          u.jsx("span", {
            className: `rounded px-2 py-0.5 ${c ? "bg-[#1668d9]" : "bg-[#3a3b40] text-zinc-500"}`,
            children: "Bus 1",
          }),
          u.jsx(hd, {
            size: 14,
            className: c ? "text-sky-400" : "text-zinc-600",
          }),
          u.jsx("span", {
            className: "rounded bg-[#47484e] px-2 py-0.5",
            children: "Stereo Out",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-2 flex items-center justify-center gap-4",
        children: [
          u.jsx(Ur, {
            label: `Panoramique ${i.name}`,
            value: i.pan,
            def: 0,
            size: 36,
            onChange: (s) => a.update(i.id, { pan: s }),
          }),
          u.jsxs("div", {
            className:
              "flex h-[24px] w-[92px] items-center justify-between rounded bg-[#121316] px-2 text-[14px]",
            children: [
              ns(i.db),
              u.jsx(Gc, {
                level: a.level(i.id),
                className: "h-[18px] w-[8px]",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Lv() {
  return u.jsxs("div", {
    style: H(14, 109, 250, 572),
    className:
      "no-scrollbar overflow-y-auto rounded-lg border border-white/10 bg-[#27282c] px-2.5 py-2",
    children: [
      u.jsx(Vm, {}),
      u.jsx("div", { className: "my-2 h-px bg-black/60" }),
      u.jsx(qm, {}),
    ],
  });
}
function Tv() {
  const a = lt("channel", "selectedTrack", "selected", "channels", "update"),
    i = a.channel(a.selected),
    c = (s, p, m) =>
      u.jsx("button", {
        "aria-label": `${s} ${i.name} (inspecteur)`,
        "aria-pressed": i[p],
        onClick: () => a.update(i.id, { [p]: !i[p] }),
        className: `h-[26px] w-[44px] rounded ${i[p] ? m : "bg-[#48494f]"}`,
        children: s,
      });
  return u.jsxs(An, {
    x: 1627,
    y: 155,
    w: 411,
    h: 903,
    className: "no-scrollbar overflow-y-auto p-4",
    children: [
      u.jsx(Vm, {}),
      u.jsx("div", { className: "my-3 h-px bg-white/10" }),
      u.jsx(qm, {}),
      u.jsxs("div", {
        className: "mt-3 flex items-center gap-3 text-[14px]",
        children: [
          u.jsx("span", { children: "Volume" }),
          u.jsx(nl, {
            label: `Volume ${i.name} (inspecteur)`,
            value: ((Math.max(-60, Math.min(6, i.db)) + 60) / 66) * 100,
            onChange: (s) =>
              a.update(i.id, {
                db: Math.round(((s / 100) * 66 - 60) * 10) / 10,
              }),
            className: "flex-1",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-3 flex justify-center gap-4",
        children: [
          c("M", "mute", "bg-[#1683ff]"),
          c("S", "solo", "bg-[#d8b10c] text-black"),
          c("R", "arm", "bg-[#d5242b]"),
        ],
      }),
      u.jsx("button", {
        onClick: () => __fx.open(a.selected), // [FX]
        className: "mt-3 h-[26px] w-full rounded bg-[#48494f] text-[14px]",
        children: "Effets",
      }),
    ],
  });
}
function Rv({ gr: a, w: i, h: c }) {
  const s = 42 - Math.min(20, a) * 4.2;
  return u.jsx("div", {
    title: `Réduction de gain : -${a.toFixed(1)} dB`,
    className:
      "relative shrink-0 overflow-hidden rounded-[3px] border-2 border-[#111]",
    style: {
      width: i,
      height: c,
      background:
        "radial-gradient(ellipse at 50% 100%,#ffe7a3,#f5b841 80%,#c98a1c)",
      boxShadow: "inset 0 1px 4px #0008",
    },
    children: u.jsxs("svg", {
      viewBox: "0 0 100 60",
      className: "h-full w-full",
      children: [
        u.jsx("path", {
          d: "M14 32 Q50 6 86 32",
          fill: "none",
          stroke: "#3b2a08",
          strokeWidth: "1",
        }),
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((p) =>
          u.jsx(
            "line",
            {
              x1: "50",
              y1: "10",
              x2: "50",
              y2: "17",
              stroke: p < 3 ? "#b91c1c" : "#3b2a08",
              strokeWidth: "1.2",
              transform: `rotate(${-42 + p * 10.5} 50 60)`,
            },
            p,
          ),
        ),
        u.jsx("text", {
          x: "10",
          y: "24",
          fontSize: "8",
          fill: "#3b2a08",
          children: "20",
        }),
        u.jsx("text", {
          x: "84",
          y: "24",
          fontSize: "8",
          fill: "#3b2a08",
          children: "0",
        }),
        u.jsx("text", {
          x: "50",
          y: "43",
          fontSize: "8",
          textAnchor: "middle",
          fill: "#3b2a08",
          fontWeight: "700",
          children: "RÉD. dB",
        }),
        u.jsx("line", {
          x1: "50",
          y1: "60",
          x2: "50",
          y2: "12",
          stroke: "#111",
          strokeWidth: "1.6",
          style: {
            transform: `rotate(${s}deg)`,
            transformOrigin: "50px 60px",
            transition: "transform .12s",
          },
        }),
        u.jsx("circle", { cx: "50", cy: "60", r: "7", fill: "#1c1917" }),
      ],
    }),
  });
}
const rm = ({ s: a = 8 }) =>
  u.jsx("span", {
    className: "block rounded-full",
    style: {
      width: a,
      height: a,
      background:
        "linear-gradient(135deg,transparent 42%,#222 45% 55%,transparent 58%),radial-gradient(circle at 35% 30%,#fff,#777)",
    },
  });
function am({ m: a, p: i, set: c, gr: s, large: p, onExpand: m }) {
  const f = a.id === "opto",
    h = p ? 64 : f ? 30 : a.id === "bus" ? 24 : 23,
    x = Cx.map(([b, S, C]) =>
      u.jsxs(
        "div",
        {
          className: "flex flex-col items-center leading-none",
          style: { width: p ? 108 : 38, gap: p ? 8 : 1 },
          children: [
            u.jsx("span", {
              className: "uppercase tracking-tighter",
              style: { fontSize: p ? 14 : 8 },
              children: S,
            }),
            u.jsx(Ur, {
              variant: a.knob,
              size: h,
              label: `${a.name} — ${S}`,
              value: i[b],
              min: a.ranges[b][0],
              max: a.ranges[b][1],
              def: a.init[b],
              onChange: (E) => c({ [b]: E }),
            }),
            u.jsx("span", {
              className: "whitespace-nowrap tabular-nums opacity-80",
              style: { fontSize: p ? 15 : 9 },
              children: C(i[b]),
            }),
          ],
        },
        b,
      ),
    );
  return u.jsxs("div", {
    onClick: (b) => {
      m && !b.target.closest("button,[role=slider],[role=switch]") && m();
    },
    title: m ? `Ouvrir les réglages : ${a.name}` : void 0,
    className: `flex items-stretch overflow-hidden rounded-[5px] border border-black ${m ? "cursor-pointer hover:brightness-110" : ""}`,
    style: {
      height: p ? 220 : a.h,
      color: a.ink,
      background: a.face,
      boxShadow: "inset 0 1px 0 #fff3,0 2px 4px #0008",
    },
    children: [
      u.jsx(Ec, { s: p ? 16 : void 0 }),
      u.jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col justify-center",
        children: [
          (f || p) &&
            u.jsxs("div", {
              className: "flex items-center justify-between px-2 leading-none",
              style: { fontSize: p ? 18 : 11 },
              children: [
                u.jsx("b", {
                  className: "uppercase tracking-wide",
                  children: a.name,
                }),
                u.jsx("span", {
                  className: "opacity-70",
                  style: { fontSize: p ? 13 : 9 },
                  children: a.sub,
                }),
              ],
            }),
          u.jsxs("div", {
            className: "flex items-center justify-between px-1.5",
            style: { marginTop: p ? 16 : f ? 6 : 0 },
            children: [
              u.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  u.jsx(om, { on: i.on, color: "#4ade80", size: p ? 12 : 7 }),
                  u.jsx(lm, {
                    big: p,
                    on: i.on,
                    label: `${a.name} : en service`,
                    onClick: () => c({ on: !i.on }),
                  }),
                  u.jsx("span", {
                    className: "uppercase",
                    // [FX] « Contourné » garde la largeur de « Actif » : les boutons ne bougent pas.
                    style: p
                      ? { fontSize: 12 }
                      : {
                          fontSize: 7,
                          width: 20,
                          display: "flex",
                          justifyContent: "center",
                          whiteSpace: "nowrap",
                          transform: i.on ? void 0 : "scaleX(0.7)",
                        },
                    children: i.on ? "Actif" : "Contourné",
                  }),
                ],
              }),
              u.jsx("div", { className: "flex items-center", children: x }),
              u.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  u.jsx(om, { on: i.on && s > 6, size: p ? 12 : 7 }),
                  u.jsx(lm, {
                    big: p,
                    on: i.sw,
                    label: `${a.swLabel[0]} / ${a.swLabel[1]}`,
                    onClick: () => c({ sw: !i.sw }),
                  }),
                  u.jsx("span", {
                    className: "whitespace-nowrap uppercase",
                    style: { fontSize: p ? 12 : 7 },
                    children: a.swLabel[i.sw ? 1 : 0],
                  }),
                ],
              }),
              u.jsx(Rv, {
                gr: s,
                w: p ? 190 : f ? 76 : 68,
                h: p ? 118 : f ? 52 : 40,
              }),
            ],
          }),
          !f &&
            !p &&
            u.jsx("div", {
              className:
                "px-9 text-center text-[8px] font-bold uppercase leading-[9px] tracking-widest opacity-75",
              children: a.name,
            }),
          p &&
            u.jsxs("div", {
              className: "mt-2 text-center text-[14px] tabular-nums opacity-80",
              children: ["Réduction de gain : −", s.toFixed(1), " dB"],
            }),
        ],
      }),
      m &&
        u.jsx("button", {
          onClick: m,
          "aria-label": `Agrandir ${a.name}`,
          title: "Agrandir la façade",
          className: "flex shrink-0 text-black",
          children: u.jsx(Ec, { children: u.jsx(ev, { size: 11 }) }),
        }),
      p && u.jsx(Ec, { s: 16 }),
    ],
  });
}
const Av = Uc();
function Iv() {
  const a = Re((i) => i.toast);
  return (
    a &&
    u.jsx("div", {
      role: "status",
      style: { bottom: 24 },
      className:
        "fixed left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
      children: a,
    })
  );
}
function $v() {
  const a = lt("selectedTrack", "compression", "setCompressor", "meters"),
    i = a.compression[a.selectedTrack] ?? Av,
    [c, s] = re.useState(null),
    p = (f) => (h) =>
      a.setCompressor(f, {
        ...(h.sw !== void 0 && Wo[f].id === "fet"
          ? { ratio: h.sw ? 20 : 4 }
          : {}),
        ...h,
      }),
    m = a.meters.gr.map((f) => Math.min(20, f));
  return (
    re.useEffect(() => {
      if (c === null) return;
      const f = (h) => h.key === "Escape" && s(null);
      return (
        window.addEventListener("keydown", f),
        () => window.removeEventListener("keydown", f)
      );
    }, [c]),
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("div", {
          className: "flex flex-col gap-[5px]",
          children: Wo.map((f, h) =>
            u.jsx(
              am,
              { m: f, p: i[h], set: p(h), gr: m[h], onExpand: () => s(h) },
              f.id,
            ),
          ),
        }),
        c !== null &&
          cx.createPortal(
            u.jsx("div", {
              className:
                "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3",
              onPointerDown: (f) => f.target === f.currentTarget && s(null),
              children: u.jsx("div", {
                className: "max-w-full overflow-auto",
                children: u.jsxs("div", {
                  style: { width: 1e3 },
                  children: [
                    u.jsxs("div", {
                      className:
                        "mb-2 flex justify-between text-sm text-zinc-300",
                      children: [
                        u.jsx("span", {
                          children:
                            "Glissez les boutons verticalement · double-clic pour réinitialiser · Échap pour fermer",
                        }),
                        u.jsx("button", {
                          onClick: () => s(null),
                          "aria-label": "Fermer",
                          children: u.jsx(mv, {}),
                        }),
                      ],
                    }),
                    u.jsxs("div", {
                      className: "mb-2 flex justify-end gap-2 text-sm",
                      children: [
                        u.jsx("button", {
                          "aria-pressed": !i[c].on,
                          onClick: () => p(c)({ on: !i[c].on }),
                          className: `rounded-md border border-white/15 px-4 py-1.5 font-semibold ${i[c].on ? "bg-[#26272b] text-zinc-200" : "bg-amber-500 text-black"}`,
                          children: i[c].on ? "Bypass" : "Bypass activé",
                        }),
                        u.jsx("button", {
                          onClick: () => p(c)(Wo[c].init),
                          className:
                            "rounded-md border border-white/15 bg-[#26272b] px-4 py-1.5 text-zinc-200",
                          children: "Réinitialiser",
                        }),
                      ],
                    }),
                    u.jsx(am, {
                      large: !0,
                      m: Wo[c],
                      p: i[c],
                      set: p(c),
                      gr: m[c],
                    }),
                    u.jsx(Iv, {}),
                  ],
                }),
              }),
            }),
            document.body,
          ),
      ],
    })
  );
}
const Ec = ({ s: a, children: i }) =>
    u.jsxs("div", {
      className:
        "flex shrink-0 flex-col items-center justify-between rounded-[3px] py-1.5",
      style: {
        width: a ? 30 : 17,
        background: "linear-gradient(90deg,#8d8d93,#d4d4d8 45%,#77777d)",
      },
      children: [u.jsx(rm, { s: a }), i, u.jsx(rm, { s: a })],
    }),
  om = ({ on: a, color: i = "#ef4444", size: c = 7 }) =>
    u.jsx("span", {
      className: "block shrink-0 rounded-full",
      style: {
        width: c,
        height: c,
        background: a ? i : "#3f1d1d",
        boxShadow: a ? `0 0 6px 1px ${i}` : "none",
      },
    }),
  lm = ({ on: a, onClick: i, label: c, big: s }) =>
    u.jsx("button", {
      role: "switch",
      "aria-checked": a,
      "aria-label": c,
      title: c,
      onClick: i,
      className:
        "relative shrink-0 rounded-full border border-black bg-[#0a0a0a]",
      style: { width: s ? 24 : 13, height: s ? 40 : 24 },
      children: u.jsx("span", {
        className:
          "absolute left-1/2 -translate-x-1/2 rounded-full transition-all",
        style: {
          width: s ? 18 : 9,
          height: s ? 20 : 12,
          top: a ? 1 : s ? 17 : 10,
          background: "linear-gradient(#fff,#8a8a90)",
        },
      }),
    });
function Ov() {
  const a = lt(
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
    [i, c] = re.useState("insp"),
    s = { ..._i, ...a.inputs[a.selectedTrack] },
    p = s.gain,
    m = (_) => a.setInput({ gain: _ }),
    f = s.phantom,
    h = (_) => a.setInput({ phantom: _ }),
    x = s.lowCut,
    b = (_) => a.setInput({ lowCut: _ }),
    S = s.antiNoise,
    C = (_) => a.setInput({ antiNoise: _ }),
    E = s.polarityLink,
    V = (_) => a.setInput({ polarityLink: _ }),
    D = s.phaseInvert,
    z = (_) => a.setInput({ phaseInvert: _ }),
    $ = a.monitoring.enabled,
    ae = (_) => a.setMonitoring({ enabled: _ }),
    [Se, Y] = re.useState(""),
    me = a.meters.input,
    Oe = pd(me),
    W = Math.max(Ko - Xe, (Ba() / (240 / Re.getState().bpm)) * zt),
    O = Math.round(((a.punchIn - Xe) / W) * 100),
    q = (_) => {
      const fe = Rx(Xe + (_ / 100) * W, a.punchGrid),
        Ue = Math.min(fe, Xe + W - zt);
      a.setRecord({
        punchIn: Ue,
        ...(a.punchOut <= Ue && { punchOut: Ue + zt }),
      });
    },
    ne = () => {
      const _ = Tx(Se);
      _ === null || _ <= a.punchIn
        ? Y(Fi(a.punchOut))
        : a.setRecord({ punchOut: _ });
    },
    Z = (_, fe) =>
      u.jsx("div", {
        style: H(1640, _, 384, 24),
        className: "flex items-center",
        children: fe,
      });
  return (
    re.useEffect(() => Y(Fi(a.punchOut)), [a.punchOut]),
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("div", {
          style: H(1631, 119, 410, 27),
          className: "flex gap-1 text-[15px]",
          children: [
            ["insp", "Inspecteur Enregistrement", "w-[210px]"],
            ["mix", "Mixage", "w-[90px]"],
            ["marks", "Marqueurs", "w-[104px]"],
          ].map(([_, fe, Ue]) =>
            u.jsx(
              "button",
              {
                "aria-pressed": i === _,
                onClick: () => c(_),
                className: `${Ue} rounded ${i === _ ? "bg-[#14508f]" : "text-zinc-300"}`,
                children: fe,
              },
              _,
            ),
          ),
        }),
        i === "mix"
          ? u.jsx(Tv, {})
          : i === "marks"
            ? u.jsx(An, {
                x: 1627,
                y: 155,
                w: 411,
                h: 903,
                className: "p-3",
                children: u.jsx(je.ui.MarkerList, {}),
              })
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(An, { x: 1627, y: 155, w: 411, h: 318 }),
                  u.jsx(md, { style: H(1644, 164, 24, 26) }),
                  u.jsx("div", {
                    style: H(1685, 161, 200, 24),
                    className: "text-[16px] font-semibold",
                    children: "Entrée audio",
                  }),
                  u.jsx(qx, {
                    style: H(1648, 197, 22, 22),
                    className: "text-zinc-400",
                  }),
                  u.jsx("div", {
                    style: H(1686, 190, 336, 30),
                    className: "text-[16px]",
                    children: u.jsx(fn, {
                      value: s.device,
                      onChange: (_) => a.setInput({ device: _ }),
                      label: "Entrée audio",
                      options: [
                        "Interface audio — Entrée 1",
                        "Interface audio — Entrée 2",
                        "Micro intégré",
                      ],
                      className: "h-full w-full justify-center",
                    }),
                  }),
                  u.jsxs("div", {
                    style: H(1686, 227, 336, 27),
                    className: "flex items-center gap-2 text-[15px]",
                    children: [
                      u.jsx("span", {
                        className: "ml-5",
                        children: "Microphone :",
                      }),
                      u.jsx(fn, {
                        value: s.microphone,
                        onChange: (_) => a.setInput({ microphone: _ }),
                        label: "Microphone",
                        options: [
                          "Micro à condensateur",
                          "Micro dynamique",
                          "Micro à ruban",
                        ],
                        className: "h-full flex-1",
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    style: H(1627, 261, 411, 1),
                    className: "bg-white/10",
                  }),
                  u.jsxs("div", {
                    style: H(1643, 267, 96, 96),
                    className: "rounded-full",
                    children: [
                      u.jsxs("svg", {
                        viewBox: "0 0 100 100",
                        className: "absolute inset-0",
                        children: [
                          u.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#111",
                            strokeWidth: "8",
                            strokeDasharray: "212 283",
                            transform: "rotate(135 50 50)",
                          }),
                          u.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#2a8cff",
                            strokeWidth: "8",
                            strokeDasharray: `${(p / 70) * 212} 283`,
                            transform: "rotate(135 50 50)",
                          }),
                        ],
                      }),
                      u.jsx("div", {
                        className: "absolute left-[13px] top-[13px]",
                        children: u.jsx(Ur, {
                          label: "Gain d'entrée",
                          min: 0,
                          max: 70,
                          def: 46,
                          value: p,
                          onChange: m,
                          size: 70,
                        }),
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    style: H(1633, 362, 116, 50),
                    className: "text-center text-[16px]",
                    children: [
                      u.jsxs("div", {
                        className: "font-semibold",
                        children: [p.toFixed(1), " dB"],
                      }),
                      u.jsx("div", {
                        className: "mt-1.5",
                        children: "Gain d'entrée",
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    style: H(1766, 261, 1, 162),
                    className: "bg-white/10",
                  }),
                  [
                    [275, "Alimentation Phantom 48V", f, h],
                    [314, "Filtre coupe-bas 80 Hz", x, b],
                    [393, "Filtre anti-bruit", S, C],
                  ].map(([_, fe, Ue, qe]) =>
                    u.jsxs(
                      "div",
                      {
                        style: H(1788, _, 236, 22),
                        className:
                          "flex items-center justify-between text-[15px]",
                        children: [
                          fe,
                          u.jsx(em, { label: fe, on: Ue, onChange: qe }),
                        ],
                      },
                      fe,
                    ),
                  ),
                  u.jsxs("div", {
                    style: H(1788, 350, 236, 26),
                    className: "flex items-center text-[15px]",
                    children: [
                      "Polarité :",
                      u.jsx("button", {
                        "aria-pressed": E,
                        title: "Liaison",
                        onClick: () => V(!E),
                        className: `ml-4 flex h-6 w-[52px] items-center justify-center rounded-full ${E ? "bg-black/50" : "bg-white/5 text-zinc-500"}`,
                        children: u.jsx(hd, { size: 15 }),
                      }),
                      u.jsx("button", {
                        "aria-pressed": D,
                        title: "Inverser la phase",
                        onClick: () => z(!D),
                        className: `ml-auto mr-6 flex size-6 items-center justify-center rounded-full text-[18px] ${D ? "bg-sky-600" : ""}`,
                        children: "Ø",
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    style: H(1766, 384, 272, 1),
                    className: "bg-white/10",
                  }),
                  u.jsx("div", {
                    style: H(1627, 423, 411, 1),
                    className: "bg-white/10",
                  }),
                  u.jsx("span", {
                    style: H(1646, 442, 14, 14),
                    className: `rounded-full ${me > -1 ? "bg-red-500 shadow-[0_0_8px_#ef4444]" : me > -60 ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-zinc-600"}`,
                  }),
                  u.jsx("div", {
                    style: H(1670, 438, 296, 22),
                    className: "rounded bg-[#0b0c0e] p-1",
                    title: `Niveau d'entrée : ${me <= qi ? "silence" : `${me.toFixed(1)} dBFS`}`,
                    children: u.jsx(Xo, {
                      level: Oe,
                      className: "h-full w-full",
                    }),
                  }),
                  u.jsxs("div", {
                    style: H(1980, 439, 50, 20),
                    className: "text-[15px]",
                    children: [p.toFixed(0), " dB"],
                  }),
                  u.jsx(An, { x: 1627, y: 480, w: 411, h: 252 }),
                  u.jsxs("div", {
                    style: H(1643, 486, 385, 22),
                    className: "flex items-center gap-3 text-[16px]",
                    children: [
                      u.jsx(Am, { size: 20 }),
                      u.jsx("b", { children: "Chaîne de compression" }),
                      u.jsx("span", {
                        className: "ml-auto text-[14px] text-zinc-400",
                        children: "3 modules",
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    style: H(1628, 513, 409, 216),
                    children: u.jsx($v, {}),
                  }),
                  u.jsx(An, { x: 1627, y: 736, w: 411, h: 322 }),
                  u.jsx(Xc, { style: H(1640, 742, 22, 22) }),
                  u.jsx("div", {
                    style: H(1674, 742, 200, 22),
                    className: "text-[16px] font-semibold",
                    children: "Monitoring",
                  }),
                  u.jsx("div", {
                    style: H(1986, 743, 40, 20),
                    children: u.jsx(em, {
                      label: "Monitoring",
                      on: $,
                      onChange: ae,
                    }),
                  }),
                  u.jsx("div", {
                    style: H(1627, 771, 411, 1),
                    className: "bg-white/10",
                  }),
                  u.jsxs("div", {
                    className: "text-[15px]",
                    children: [
                      Z(
                        775,
                        u.jsxs(za, {
                          on: $ && a.monitoring.source === "Son direct",
                          onChange: (_) =>
                            a.setMonitoring({
                              source: _ ? "Son direct" : "Avec effets",
                              ...(_ && { enabled: !0 }),
                            }),
                          children: [
                            "Écoute directe (sans effet)",
                            $ ? "" : " — coupée",
                          ],
                        }),
                      ),
                      Z(
                        807,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(za, {
                              on: a.punchInOn,
                              onChange: (_) => a.setRecord({ punchInOn: _ }),
                              children: "Punch in :",
                            }),
                            u.jsxs("div", {
                              className:
                                "ml-auto flex h-[22px] w-[206px] items-center gap-2 rounded border border-white/10 bg-[#1b1c20] px-2",
                              children: [
                                u.jsx(nl, {
                                  label: "Position punch in",
                                  value: O,
                                  onChange: q,
                                  className: "w-[130px]",
                                  color: "#777",
                                }),
                                u.jsx("span", {
                                  className:
                                    "ml-auto whitespace-nowrap tabular-nums",
                                  children: Fi(a.punchIn),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ),
                      Z(
                        834,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(za, {
                              on: a.punchOutOn,
                              onChange: (_) => a.setRecord({ punchOutOn: _ }),
                              children: "Punch out :",
                            }),
                            u.jsx("input", {
                              "aria-label": "Position punch out",
                              title: "mesure.temps.division",
                              value: Se,
                              onChange: (_) => Y(_.target.value),
                              onBlur: ne,
                              onKeyDown: (_) => _.key === "Enter" && ne(),
                              className:
                                "ml-auto h-[22px] w-[56px] rounded border border-white/10 bg-[#1b1c20] px-1.5",
                            }),
                            u.jsx(fn, {
                              label: "Subdivision",
                              options: ["1 1", "1 2", "1 4"],
                              value: a.punchGrid,
                              onChange: (_) => a.setRecord({ punchGrid: _ }),
                              className: "ml-1 h-[22px] w-[146px]",
                            }),
                          ],
                        }),
                      ),
                      Z(
                        861,
                        u.jsxs(u.Fragment, {
                          children: [
                            "Mode :",
                            u.jsx(fn, {
                              label: "Mode",
                              options: ["Remplacer", "Superposer", "Fusionner"],
                              value: a.recMode,
                              onChange: (_) => a.setRecord({ recMode: _ }),
                              className: "ml-auto h-[24px] w-[206px]",
                            }),
                          ],
                        }),
                      ),
                      Z(
                        891,
                        u.jsx(za, {
                          on: a.autoPunch,
                          onChange: (_) => a.setRecord({ autoPunch: _ }),
                          children: "Auto Punch",
                        }),
                      ),
                      Z(
                        917,
                        u.jsx(za, {
                          on: a.cycle,
                          onChange: a.setCycle,
                          children: "Enregistrement en boucle",
                        }),
                      ),
                      Z(
                        940,
                        u.jsx(za, {
                          on: a.takeFolder,
                          onChange: (_) => a.setRecord({ takeFolder: _ }),
                          children: "Créer un dossier de prises",
                        }),
                      ),
                      Z(
                        967,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx("span", {
                              className: "whitespace-nowrap",
                              children: "Compteur avant enregistrement :",
                            }),
                            u.jsx(fn, {
                              label: "Compteur avant",
                              options: [
                                "2 mesures",
                                "1 mesure",
                                "4 mesures",
                                "Aucun",
                              ],
                              value:
                                a.countInBars === 0
                                  ? "Aucun"
                                  : `${a.countInBars} mesure${a.countInBars > 1 ? "s" : ""}`,
                              onChange: (_) =>
                                a.setRecord({ countInBars: parseInt(_) || 0 }),
                              className: "ml-auto h-[23px] w-[114px]",
                            }),
                          ],
                        }),
                      ),
                      Z(
                        996,
                        u.jsxs(u.Fragment, {
                          children: [
                            "Notes :",
                            u.jsx("input", {
                              "aria-label": "Notes",
                              placeholder: "Ajouter une note…",
                              value: a.notes[a.selectedTrack] ?? "",
                              onChange: (_) => a.setNote(_.target.value),
                              className:
                                "ml-auto h-[26px] w-[254px] rounded bg-[#1b1c20] px-2",
                            }),
                          ],
                        }),
                      ),
                    ],
                  }),
                  u.jsxs("button", {
                    onClick: a.record,
                    style: H(1767, 1033, 232, 23),
                    className: `flex items-center gap-4 rounded px-3 text-[15px] font-semibold ${a.recording ? "animate-pulse bg-red-600" : "bg-[#9c1c22] hover:bg-[#b9222a]"}`,
                    children: [
                      u.jsx("span", {
                        className: `size-3 bg-white ${a.recording ? "" : "rounded-full"}`,
                      }),
                      a.recording ? "Arrêter" : "Enregistrer",
                    ],
                  }),
                ],
              }),
      ],
    })
  );
}
function _v() {
  const a = lt(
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
    { enabled: i, reverb: c, delay: s, source: p } = a.monitoring,
    m = (h) => a.setMonitoring({ reverb: h }),
    f = (h) => a.setMonitoring({ delay: h });
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(An, { x: 12, y: 1068, w: 1422, h: 74 }),
      u.jsx(Wx, {
        style: H(26, 1084, 36, 36),
        className: "text-[#2a8cff]",
        strokeWidth: 5,
      }),
      u.jsx("div", {
        style: H(78, 1090, 250, 22),
        className: `text-[16px] ${a.recording ? "text-red-400" : ""}`,
        children:
          a.countIn > 0
            ? `Décompte : ${Math.ceil(a.countIn)} temps…`
            : a.recording && a.recordStart > a.head
              ? `En attente du punch in (${Fi(a.recordStart)})`
              : a.recording
                ? "Enregistrement en cours…"
                : "Prêt pour l'enregistrement",
      }),
      u.jsx(Xc, { style: H(368, 1088, 30, 30) }),
      u.jsxs("div", {
        style: H(412, 1092, 220, 22),
        className: "flex items-center gap-1.5 text-[16px]",
        children: [
          i ? "Monitoring : Activé " : "Monitoring : Désactivé ",
          u.jsx("span", {
            className: `size-3 rounded-full ${i ? "bg-green-500" : "bg-zinc-600"}`,
          }),
        ],
      }),
      u.jsx("div", {
        style: H(646, 1092, 260, 22),
        className: "text-[16px]",
        children: "Latence : 128 échantillons",
      }),
      u.jsx("button", {
        "aria-label": "Régler la latence",
        onClick: fx,
        style: H(636, 1074, 290, 60),
      }),
      u.jsx("div", {
        style: H(1122, 1093, 180, 20),
        children: u.jsx(nl, {
          label: "Volume d'écoute",
          value: a.monitorVolume,
          onChange: a.setMonitorVolume,
          className: "w-full",
        }),
      }),
      u.jsx("button", {
        "aria-label": "Couper l'écoute",
        onClick: () => a.setListen(!a.listen),
        style: H(1324, 1090, 30, 26),
        children: a.listen
          ? u.jsx(Im, {})
          : u.jsx($m, { className: "text-red-400" }),
      }),
      u.jsx(An, { x: 1440, y: 1068, w: 600, h: 78 }),
      u.jsx("div", {
        style: H(1455, 1087, 48, 48),
        className:
          "flex items-center justify-center rounded-full bg-black/40 text-[#2a8cff]",
        children: u.jsx(Xc, { size: 34, strokeWidth: 2.6 }),
      }),
      u.jsx("div", {
        style: H(1522, 1074, 320, 20),
        className: "text-[15px] font-bold text-[#2a8cff]",
        children: "ÉCOUTE CASQUE — NON IMPRIMÉE",
      }),
      [
        [1099, "Réverb", c, m],
        [1122, "Delay", s, f],
      ].map(([h, x, b, S]) =>
        u.jsxs(
          "div",
          {
            style: H(1522, h, 336, 20),
            title: p === "Son direct" ? "Inactif en « Son direct »" : void 0,
            className: `flex items-center text-[15px] ${p === "Son direct" ? "opacity-50" : ""}`,
            children: [
              u.jsxs("span", { className: "w-[60px]", children: [x, " :"] }),
              u.jsxs("span", {
                className: "w-[40px] text-right",
                children: [b, " %"],
              }),
              u.jsx(nl, {
                label: x,
                value: b,
                onChange: S,
                className: "ml-2 flex-1",
              }),
            ],
          },
          x,
        ),
      ),
      u.jsx("div", {
        style: H(1880, 1112, 142, 27),
        className: "text-[15px]",
        children: u.jsx(fn, {
          value: p,
          onChange: (h) => a.setMonitoring({ source: h }),
          label: "Source casque",
          options: ["Son direct", "Avec effets"],
          className: "h-full w-full",
        }),
      }),
    ],
  });
}
function Fv() {
  const a = lt("channels", "update", "notify", "addTrack");
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(An, { x: 10, y: 111, w: 1604, h: 612, className: "!bg-[#1f2024]" }),
      u.jsx("div", {
        style: H(18, 121, 90, 28),
        className: "z-20 text-[16px]",
        children: u.jsx(Qt, {
          label: "Édition",
          className: "btn h-[28px] edit-hit",
          onOpen: () => Vr({ type: "edit" }),
          items: [
            [
              "Tout désarmer",
              () => a.channels.forEach((i) => a.update(i.id, { arm: !1 })),
            ],
            [
              "Réactiver toutes les pistes",
              () =>
                a.channels.forEach((i) =>
                  a.update(i.id, { mute: !1, solo: !1 }),
                ),
            ],
          ],
        }),
      }),
      u.jsx(_m, { x: 120, y: 115, w: 422 }),
      u.jsxs("div", {
        style: H(1090, 121, 520, 29),
        className: "flex items-center justify-end gap-2 text-[15px]",
        children: [
          "Magnétisme : ",
          u.jsx(fn, {
            label: "Magnétisme",
            options: ["Intelligent", "Absolu", "Désactivé"],
            className: "h-full w-[136px]",
          }),
          u.jsx("span", { className: "ml-2", children: "Grille :" }),
          " ",
          u.jsx(fn, {
            label: "Grille",
            options: ["Mesures", "Temps", "Secondes"],
            className: "h-full w-[122px]",
          }),
          u.jsx("button", {
            "aria-label": "Rechercher une piste",
            onClick: () => a.notify("Bientôt"),
            className:
              "ml-1 flex h-full w-[38px] items-center justify-center rounded-md border border-white/10",
            children: u.jsx(Rm, { size: 18 }),
          }),
        ],
      }),
      u.jsx("div", {
        style: H(22, 165, 260, 28),
        className: "z-20 flex items-center text-[16px]",
        children: u.jsxs(Qt, {
          label: "Ajouter une piste",
          items: [
            ["Piste vocale", () => a.addTrack("mic")],
            ["Piste audio", () => a.addTrack("note")],
            ["Importer un beat", () => Re.getState().importFile("instr")],
            ["Importer une voix", () => Re.getState().importFile("lead")],
          ],
          children: [u.jsx(ov, { size: 20 }), " Ajouter une piste"],
        }),
      }),
      u.jsx(Fm, {}),
      u.jsx(zv, {}),
      u.jsx(Ov, {}),
      u.jsx(_v, {}),
    ],
  });
}
const Dv = (a) =>
    Math.max(
      0,
      Math.min(
        1,
        a >= -20 ? 0.2 + ((a + 20) / 26) * 0.8 : ((a + 60) / 40) * 0.2,
      ),
    ),
  Bv = (a) => (a >= 0.2 ? ((a - 0.2) / 0.8) * 26 - 20 : (a / 0.2) * 40 - 60);
function Hv({ channel: a, locked: i, onChange: c }) {
  const s = re.useRef(!1),
    p = (f) => !i && c(Math.round(Math.max(-60, Math.min(6, f)) * 10) / 10),
    m = (f) => {
      if (!s.current) return;
      const h = f.currentTarget.getBoundingClientRect();
      p(Bv(Math.max(0, Math.min(1, 1 - (f.clientY - h.top) / h.height))));
    };
  return u.jsxs("div", {
    role: "slider",
    tabIndex: 0,
    "aria-label": `Volume ${a.name}`,
    "aria-valuemin": -60,
    "aria-valuemax": 6,
    "aria-valuenow": a.db,
    "aria-disabled": i,
    onPointerDown: (f) => {
      ((s.current = !0), f.currentTarget.setPointerCapture(f.pointerId), m(f));
    },
    onPointerMove: m,
    onPointerUp: () => (s.current = !1),
    onPointerCancel: () => (s.current = !1),
    onDoubleClick: () => p(0),
    onKeyDown: (f) => {
      (f.key === "ArrowUp" || f.key === "ArrowDown") &&
        (f.preventDefault(), p(a.db + (f.key === "ArrowUp" ? 0.5 : -0.5)));
    },
    className: `relative h-full w-[30px] touch-none outline-none focus-visible:ring-1 focus-visible:ring-sky-400 ${i ? "cursor-not-allowed opacity-50" : "cursor-ns-resize"}`,
    children: [
      u.jsx("div", {
        className: "absolute inset-y-0 left-[13px] w-[4px] rounded bg-[#111]",
      }),
      u.jsx("div", {
        className:
          "absolute left-[2px] h-[30px] w-[26px] rounded-[4px] border border-black/50 shadow-lg",
        style: {
          bottom: `calc(${Dv(a.db)} * (100% - 30px))`,
          background:
            "linear-gradient(#e6e6e9,#9a9aa0 45%,#222 47% 53%,#d0d0d4 55%,#8b8b91)",
        },
      }),
    ],
  });
}
const Vv = ["6", "0", "3", "6", "10", "15", "20", "30", "40", "∞"];
function Uv({ channel: a, locked: i }) {
  const c = lt(
      "selected",
      "level",
      "setSelected",
      "update",
      "channels",
      "playing",
      "tick",
      "limiter",
      "regions",
    ),
    s = c.selected === a.id,
    p = bd(a),
    m = (x) => c.update(a.id, x),
    f = (x, b, S) =>
      u.jsx("button", {
        "aria-label": `${x} ${a.name}`,
        "aria-pressed": a[b],
        onClick: () => m({ [b]: !a[b] }),
        className: `h-[22px] w-[36px] rounded text-[14px] ${a[b] ? S : "bg-[#48494f] hover:bg-[#5a5b62]"}`,
        children: x,
      }),
    h = Qo[(Qo.indexOf(a.auto) + 1) % Qo.length];
  return u.jsxs("div", {
    "data-channel": a.id,
    onPointerDownCapture: () => c.setSelected(a.id),
    className: `flex h-full w-full flex-col items-center rounded-md border pt-1 ${s ? "border-sky-500/70 bg-[#3a3c42]" : "border-black/40 bg-[#303135]"}`,
    children: [
      u.jsx("div", {
        className: "w-[156px]",
        children: u.jsx(Um, { channel: a }),
      }),
      u.jsxs("div", {
        className: "mt-1.5 flex w-[164px] gap-1 text-[11.5px]",
        children: [
          u.jsx(_a, {
            label: `Bus ${a.name}`,
            value: a.send,
            options: p.sends,
            disabled: p.sendLocked,
            onChange: (x) => m({ send: x }),
            className: "h-[22px] w-[64px] !px-0",
          }),
          u.jsx(_a, {
            label: `Sortie ${a.name}`,
            value: a.output,
            options: p.outputs,
            disabled: p.outputLocked,
            onChange: (x) => m({ output: x }),
            className: "h-[22px] flex-1 !px-0",
          }),
        ],
      }),
      u.jsx("button", {
        "aria-label": `Automation ${a.name} : ${a.auto}`,
        title: `Automation : ${a.auto} — cliquer pour passer à ${h}`,
        onClick: () => m({ auto: h }),
        className: `mt-1 h-[20px] w-[156px] shrink-0 rounded text-[12.5px] ${Bm(a.auto)}`,
        children: a.auto,
      }),
      u.jsxs("div", {
        className: "mt-1 flex h-[38px] w-[156px] items-center justify-between",
        children: [
          u.jsx(Ur, {
            label: `Panoramique ${a.name}`,
            value: a.pan,
            def: 0,
            size: 34,
            onChange: (x) => m({ pan: x }),
          }),
          u.jsx("div", {
            className:
              "h-[22px] w-[90px] rounded bg-[#141518] text-center text-[14px] leading-[22px] tabular-nums",
            children: ns(a.db),
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-1 flex min-h-0 flex-1 justify-center gap-3 py-0.5",
        children: [
          u.jsx(Hv, { channel: a, locked: i, onChange: (x) => m({ db: x }) }),
          u.jsx("div", {
            className:
              "flex w-[18px] flex-col justify-between text-right text-[9px] leading-none text-zinc-400",
            children: Vv.map((x, b) => u.jsx("span", { children: x }, b)),
          }),
          u.jsxs("div", {
            className: "flex gap-[2px] rounded-sm bg-black p-[1px]",
            children: [
              u.jsx(Gc, { level: c.level(a.id), className: "w-[10px]" }),
              u.jsx(Gc, { level: c.level(a.id, 2), className: "w-[10px]" }),
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "my-1.5 flex w-[124px] justify-between",
        children: [
          f("M", "mute", "bg-[#1683ff]"),
          f("S", "solo", "bg-[#d8b10c] text-black"),
          f("R", "arm", "bg-[#d5242b]"),
        ],
      }),
      u.jsx("div", {
        style: { background: a.color },
        className:
          "h-[32px] w-full shrink-0 truncate rounded-b-[5px] px-1 text-center text-[15px] leading-[32px]",
        children: a.name,
      }),
    ],
  });
}
function qv() {
  const a = lt(
      "limiter",
      "setLimiter",
      "channels",
      "playing",
      "tick",
      "setSelected",
      "level",
      "meters",
    ),
    { on: i, ceiling: c, gain: s, release: p } = a.limiter,
    h = i ? __fx.limiterGr() : 0, // [FX]
    x = (b, S, C, E, V, D, z) =>
      u.jsxs("div", {
        className: "flex flex-col items-center",
        children: [
          u.jsx(Ur, {
            label: b,
            value: S,
            min: C,
            max: E,
            def: V,
            size: 46,
            onChange: ($) => a.setLimiter({ [D]: Math.round($ * 10) / 10 }),
          }),
          u.jsx("span", {
            className: "mt-0.5 text-[12px] text-zinc-400",
            children: z,
          }),
          u.jsx("span", {
            className: "text-[13px] tabular-nums",
            children: ns(S),
          }),
        ],
      });
  return u.jsxs("section", {
    "aria-label": "Limiteur Master",
    style: H(1917, 725, 120, 414),
    className:
      "flex flex-col items-center gap-1.5 rounded-md bg-[#303135] py-2",
    children: [
      u.jsx("h3", {
        className: "text-[14px] font-semibold",
        children: "Limiteur Master",
      }),
      u.jsx("button", {
        "aria-pressed": i,
        "aria-label": "Activer le limiteur",
        onClick: () => a.setLimiter({ on: !i }),
        className: `w-[96px] rounded text-[13px] ${i ? "bg-[#1668d9]" : "bg-[#48494f]"}`,
        children: i ? "Actif" : "Bypass",
      }),
      u.jsxs("div", {
        className: `flex flex-col items-center gap-1.5 ${i ? "" : "opacity-45"}`,
        children: [
          x("Plafond du limiteur", c, -12, 0, -0.3, "ceiling", "Plafond"),
          x("Gain du limiteur", s, 0, 12, 0, "gain", "Gain"),
          u.jsx(_a, {
            label: "Relâchement du limiteur",
            value: p,
            options: ["50 ms", "200 ms", "500 ms", "1 s"],
            onChange: (b) => a.setLimiter({ release: b }),
            className: "h-[22px] w-[96px] text-[13px]",
          }),
          u.jsx("svg", {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "h-[54px] w-[96px] rounded bg-[#0c2139]",
            children: u.jsx("path", {
              d: `M0 100 L${100 + c * 6 - s * 4} ${-c * 6} H100`,
              fill: "none",
              stroke: "#4aa8ff",
              strokeWidth: "2",
            }),
          }),
          u.jsxs("div", {
            className: "w-[96px] text-[12px]",
            children: [
              u.jsxs("div", {
                className: "flex justify-between",
                children: [
                  u.jsx("span", { children: "GR" }),
                  u.jsxs("span", {
                    "data-testid": "gr",
                    className: "tabular-nums",
                    children: [
                      h >= 0.05 ? "-" : "",
                      h.toFixed(1).replace(".", ","),
                      " dB",
                    ],
                  }),
                ],
              }),
              u.jsx("div", {
                className: "h-[6px] rounded bg-black",
                children: u.jsx("div", {
                  className: "ml-auto h-full rounded bg-amber-500",
                  style: { width: `${Math.min(100, (h / 12) * 100)}%` },
                }),
              }),
            ],
          }),
        ],
      }),
      u.jsx("button", {
        onClick: () => a.setSelected("master"),
        className: "mt-auto w-[96px] rounded bg-[#48494f] text-[13px]",
        children: "Voir Master",
      }),
    ],
  });
}
const Pc = [
    "lead",
    "double",
    "adlib",
    "back",
    "instr",
    "fx",
    "delay",
    "reverb",
    "master",
    "stereo",
  ],
  im = 173.5;
function Wv() {
  const a = lt(
      "channel",
      "channels",
      "selected",
      "update",
      "setSelected",
      "notify",
    ),
    [i, c] = re.useState("Pistes"),
    [s, p] = re.useState(!1),
    [m, f] = re.useState(!1),
    h = a.channel(a.selected),
    x = a.channel("stereo"),
    b = bd(h),
    S = a.channels
      .map((z) => z.id)
      .filter((z) => !Pc.includes(z) && z !== "comp"),
    C = [...Pc.slice(0, 5), ...S, ...Pc.slice(5)],
    E =
      i === "Simple"
        ? [...new Set([a.selected, "master", "stereo"])]
        : i === "Tout"
          ? [C[0], "comp", ...C.slice(1)]
          : C.includes(a.selected)
            ? C
            : [...C.slice(0, 1), a.selected, ...C.slice(1)],
    V = (z) => () => a.channels.forEach(($) => a.update($.id, z)),
    D = (z, $) => () => a.update(h.id, { [z]: $ });
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", {
        style: H(14, 686, 2026, 460),
        className: "rounded-lg border border-white/10 bg-[#242529]",
      }),
      u.jsx("div", {
        style: H(16, 687, 2022, 32),
        className: "border-b border-black/50 bg-[#2c2d31]",
      }),
      u.jsx("button", {
        "aria-label": "Épingler les sorties",
        title: "Garder Master et Stereo Out visibles",
        "aria-pressed": s,
        onClick: () => p(!s),
        style: H(28, 691, 22, 24),
        className: s ? "text-sky-400" : "",
        children: u.jsx(rv, { size: 16 }),
      }),
      u.jsx("button", {
        "aria-label": "Verrouiller les faders",
        title: "Verrouiller les faders",
        "aria-pressed": m,
        onClick: () => f(!m),
        style: H(55, 691, 22, 24),
        className: m ? "text-amber-400" : "",
        children: u.jsx(Zx, { size: 16 }),
      }),
      u.jsxs("div", {
        style: H(93, 689, 420, 26),
        className: "z-30 flex gap-7 text-[16px]",
        children: [
          u.jsx(Qt, {
            label: "Édition",
            items: [
              ["Réinitialiser les panoramiques", V({ pan: 0 })],
              ["Désactiver tous les solos", V({ solo: !1 })],
            ],
          }),
          u.jsx(Qt, {
            label: "Options",
            items: [
              ["Réactiver toutes les pistes", V({ mute: !1 })],
              ["Créer un bus"],
            ],
          }),
          u.jsx(Qt, {
            label: "Présentation",
            items: [
              ["Vue simple", () => c("Simple")],
              ["Vue pistes", () => c("Pistes")],
              ["Vue complète", () => c("Tout")],
            ],
          }),
          u.jsx("button", {
            onClick: () => __fx.open(), // [FX]
            // Zone tactile élargie sans changer la mise en page.
            className: "relative whitespace-nowrap after:absolute after:-inset-x-6 after:-bottom-2 after:-top-9",
            children: "Effets",
          }),
        ],
      }),
      u.jsx("div", {
        style: H(892, 688, 270, 28),
        className: "flex rounded-md bg-[#1b1c20] text-[16px]",
        children: ["Simple", "Pistes", "Tout"].map((z) =>
          u.jsx(
            "button",
            {
              "aria-pressed": i === z,
              onClick: () => c(z),
              className: `w-[90px] rounded-md ${i === z ? "bg-[#1673f0]" : ""}`,
              children: z,
            },
            z,
          ),
        ),
      }),
      u.jsxs("div", {
        style: H(1190, 689, 840, 26),
        className: "z-30 flex items-center justify-end gap-3 text-[15px]",
        children: [
          u.jsx("span", {
            className: "min-w-0 truncate text-zinc-400",
            children: h.name,
          }),
          u.jsx("span", {
            className: "whitespace-nowrap",
            children: "Assignations :",
          }),
          u.jsx(Qt, {
            label: `Bus : ${Cm.find(([z]) => z === h.send)[1]}`,
            className: "btn",
            items: b.sendLocked
              ? [["Aucun envoi sur une sortie", () => {}]]
              : b.sends.map(([z, $]) => [$, D("send", z)]),
          }),
          u.jsx(Qt, {
            label: `Sortie : ${h.id === "stereo" ? "Matérielle" : Mm.find(([z]) => z === h.output)[1]}`,
            className: "btn",
            items: b.outputLocked
              ? [["Sortie fixe", () => {}]]
              : b.outputs.map(([z, $]) => [$, D("output", z)]),
          }),
          u.jsx(Qt, {
            label: `Automation : ${h.auto}`,
            className: `btn ${Bm(h.auto)}`,
            items: Qo.map((z) => [z, D("auto", z)]),
          }),
        ],
      }),
      u.jsxs("div", {
        style: H(20, 725, 155, 414),
        className: "rounded-md bg-[#303135] p-1.5",
        children: [
          u.jsx("div", {
            className: "mb-1 truncate text-center text-[14px] font-semibold",
            children: h.name,
          }),
          u.jsx("div", {
            className:
              "flex flex-col gap-1 [&_label]:h-auto [&_label]:flex-col [&_label]:items-stretch [&_label]:gap-0 [&_select]:w-full",
            children: u.jsx(Hm, { channel: h }),
          }),
          u.jsxs("div", {
            className: "mt-6 flex flex-col items-center gap-1 text-[13px]",
            children: [
              u.jsx("span", { children: "Stereo Out" }),
              u.jsx(Ur, {
                label: "Niveau de sortie stéréo",
                min: -60,
                max: 6,
                def: 0,
                value: x.db,
                size: 52,
                onChange: (z) =>
                  a.update("stereo", { db: Math.round(z * 10) / 10 }),
              }),
              u.jsx("span", { className: "tabular-nums", children: ns(x.db) }),
            ],
          }),
        ],
      }),
      u.jsx("div", {
        style: H(178, 725, 1736, 414),
        className: "overflow-x-auto overflow-y-hidden [scrollbar-width:thin]",
        children: u.jsx("div", {
          className: "flex h-full w-max min-w-full",
          children: E.map((z) => {
            const $ = s && (z === "master" || z === "stereo");
            return u.jsx(
              "div",
              {
                style: {
                  width: im,
                  right: $ ? (z === "stereo" ? 0 : im) : void 0,
                },
                className: `h-full shrink-0 px-px ${$ ? "sticky z-10 bg-[#242529]" : ""}`,
                children: u.jsx(Uv, { channel: a.channel(z), locked: m }),
              },
              z,
            );
          }),
        }),
      }),
      u.jsx(qv, {}),
    ],
  });
}
const dt = (a, i = "#4aa8ff", c = 2.5) =>
    u.jsx("path", { d: a, fill: "none", stroke: i, strokeWidth: c }),
  Ri = (a, i) =>
    a.map((c, s) =>
      u.jsx(
        "rect",
        {
          x: 7 + s * 10,
          y: 60 - c,
          width: "7",
          height: c,
          fill: i,
          opacity: 0.55 + (s % 3) * 0.2,
        },
        s,
      ),
    ),
  zc = (a) =>
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("circle", {
          cx: "40",
          cy: "32",
          r: "20",
          fill: "#3c3f46",
          stroke: a,
          strokeWidth: "4",
          strokeDasharray: "95 126",
          transform: "rotate(135 40 32)",
        }),
        dt("M40 32V15", "#fff", 3),
      ],
    }),
  sm = (a) =>
    [0, 1, 2, 3].map((i) =>
      u.jsx(
        "circle",
        {
          cx: 20 + i * 15,
          cy: "32",
          r: 15 - i * 3,
          fill: a,
          opacity: 1 - i * 0.22,
        },
        i,
      ),
    ),
  Xv = [
    "Tout",
    "Dynamique",
    "E/S",
    "Modulation",
    "Réverbération",
    "Delay",
    "Distorsion",
    "Filtre",
    "Imagerie stéréo",
    "Utilitaires",
    "Unités audio",
  ],
  We = (a, i, c) => ({ name: a, cat: i, art: c }),
  Gv = [
    We("Compresseur", "Dynamique", zc("#4aa8ff")),
    We(
      "Dé-esseur",
      "Dynamique",
      dt("M5 32h12l4-8 4 18 5-26 5 30 5-22 5 14 4-9 5 3h21"),
    ),
    We("Limiteur", "Dynamique", dt("M6 58L42 20H74", "#f59e0b")),
    We("Porte de bruit", "Dynamique", dt("M6 56H30V16H58V56H74", "#4ade80")),
    We("Maximiseur", "Dynamique", Ri([40, 48, 52, 52, 52, 48, 52], "#f59e0b")),
    We("Gain", "E/S", zc("#a3e635")),
    We(
      "Module d'entrée/sortie",
      "E/S",
      dt("M8 22H58l-9-9M72 42H22l9 9", "#9fd0ff", 3),
    ),
    We(
      "Chorus",
      "Modulation",
      u.jsxs(u.Fragment, {
        children: [
          dt("M5 28q9-18 18 0t18 0 18 0 16 0", "#c084fc"),
          dt("M5 40q9-18 18 0t18 0 18 0 16 0", "#f0abfc", 1.5),
        ],
      }),
    ),
    We(
      "Flanger",
      "Modulation",
      dt("M5 32q5-24 10 0t12 0 14 0 16 0 18 0", "#c084fc"),
    ),
    We(
      "Correction tonale",
      "Modulation",
      dt("M10 48H28V36H44V24H60V16H72", "#2a8cff", 4),
    ),
    We(
      "Réverbération",
      "Réverbération",
      Ri([30, 46, 38, 52, 26, 40, 20], "#2a8cff"),
    ),
    We(
      "Réverbération à plaque",
      "Réverbération",
      Ri([52, 44, 37, 30, 23, 17, 12], "#22d3ee"),
    ),
    We("Delay écho", "Delay", sm("#f472b6")),
    We("Delay stéréo", "Delay", sm("#fb7185")),
    We(
      "Saturation",
      "Distorsion",
      dt("M6 56C30 56 30 12 48 12H74", "#fb923c", 3),
    ),
    We(
      "Distorsion",
      "Distorsion",
      dt("M5 32L14 14H28L34 50H48L54 14H68L75 32", "#ef4444"),
    ),
    We(
      "Égaliseur de canal",
      "Filtre",
      u.jsxs(u.Fragment, {
        children: [
          dt("M5 32H75M27 6V58M53 6V58", "#ffffff20", 1),
          dt("M5 55C20 50 22 22 40 20S60 18 75 14", "#9fd0ff"),
        ],
      }),
    ),
    We(
      "Filtre passe-haut",
      "Filtre",
      dt("M8 58C18 30 24 20 40 20H74", "#4ade80", 3),
    ),
    We(
      "Élargisseur stéréo",
      "Imagerie stéréo",
      dt("M36 14L12 32l24 18M44 14l24 18-24 18", "#2dd4bf", 3),
    ),
    We(
      "Analyseur de spectre",
      "Utilitaires",
      Ri([18, 34, 50, 42, 30, 22, 14], "#4ade80"),
    ),
    We(
      "Accordeur",
      "Utilitaires",
      u.jsxs(u.Fragment, {
        children: [
          dt("M14 48A28 28 0 0 1 66 48", "#9fd0ff"),
          dt("M40 50L46 20", "#4ade80", 3),
        ],
      }),
    ),
    We(
      "Instrument audio générique",
      "Unités audio",
      dt("M12 16h56v32H12zM24 16v18M36 16v18M52 16v18", "#d4d4d8", 2),
    ),
    We("Finalisation", "Unités audio", zc("#f472b6")),
  ],
  um = (a) =>
    a.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function Kv() {
  const a = lt(
      "assignPlugin",
      "toggleBypass",
      "removeInsert",
      "channel",
      "selected",
      "selectedSlot",
      "channels",
    ),
    [i, c] = re.useState(""),
    [s, p] = re.useState("Tout"),
    m = a.channel(a.selected),
    f = m.inserts[a.selectedSlot],
    h = Gv.filter(
      (b) => (s === "Tout" || b.cat === s) && um(b.name).includes(um(i.trim())),
    ),
    x = "h-[22px] rounded px-2 text-[13px] disabled:opacity-35";
  return u.jsxs("div", {
    style: H(1668, 109, 372, 572),
    className:
      "flex flex-col rounded-lg border border-white/10 bg-[#27282c] p-2",
    children: [
      u.jsx("h2", {
        className: "px-1 text-[16px] font-semibold",
        children: "Bibliothèque de plug-ins",
      }),
      u.jsxs("div", {
        className:
          "mt-1 flex items-center gap-2 rounded-md border border-amber-400/40 bg-[#1b1c20] px-2 py-1",
        children: [
          u.jsxs("div", {
            className: "min-w-0 flex-1 text-[13px] leading-4",
            children: [
              u.jsxs("div", {
                className: "truncate text-amber-300",
                children: [
                  "Cible : ",
                  m.name,
                  " · insert ",
                  a.selectedSlot + 1,
                ],
              }),
              u.jsx("div", {
                className: "truncate text-zinc-400",
                children: f
                  ? `${f.name}${f.bypass ? " (contourné)" : ""}`
                  : "Emplacement libre",
              }),
            ],
          }),
          u.jsx("button", {
            disabled: !f,
            "aria-pressed": !!f?.bypass,
            onClick: () => a.toggleBypass(m.id, a.selectedSlot),
            className: `${x} ${f?.bypass ? "bg-amber-600" : "bg-[#47484e]"}`,
            children: "Bypass",
          }),
          u.jsx("button", {
            disabled: !f,
            onClick: () => a.removeInsert(m.id, a.selectedSlot),
            className: `${x} bg-[#47484e]`,
            children: "Retirer",
          }),
        ],
      }),
      u.jsxs("div", {
        className:
          "mt-1.5 flex h-[31px] shrink-0 items-center gap-2 rounded-md bg-[#1b1c20] px-2",
        children: [
          u.jsx(Rm, { size: 17, className: "text-zinc-400" }),
          u.jsx("input", {
            "aria-label": "Rechercher des plug-ins",
            placeholder: "Rechercher des plug-ins",
            value: i,
            onChange: (b) => c(b.target.value),
            className: "w-full bg-transparent text-[15px] outline-none",
          }),
          i &&
            u.jsx("button", {
              "aria-label": "Effacer la recherche",
              onClick: () => c(""),
              className: "text-zinc-400",
              children: "×",
            }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-2 flex min-h-0 flex-1 gap-2",
        children: [
          u.jsx("div", {
            className:
              "w-[130px] shrink-0 border-r border-white/10 pr-1 text-[14px]",
            children: Xv.map((b) =>
              u.jsx(
                "button",
                {
                  "aria-pressed": s === b,
                  onClick: () => p(b),
                  className: `block h-[27px] w-full truncate rounded px-2 text-left ${s === b ? "bg-[#1668d9]" : "hover:bg-white/10"}`,
                  children: b,
                },
                b,
              ),
            ),
          }),
          u.jsxs("div", {
            className:
              "grid flex-1 grid-cols-2 content-start gap-x-2 gap-y-2.5 overflow-y-auto [scrollbar-width:thin]",
            children: [
              h.map((b) => {
                const S = f?.name === b.name;
                return u.jsxs(
                  "button",
                  {
                    onClick: () => a.assignPlugin(b.name),
                    title: `Assigner à « ${m.name} », insert ${a.selectedSlot + 1}`,
                    className: "group flex flex-col items-center",
                    children: [
                      u.jsx("svg", {
                        viewBox: "0 0 80 64",
                        className: `h-[62px] w-[80px] rounded-md border bg-[#15171c] group-hover:border-sky-400 ${S ? "border-amber-400" : "border-white/15"}`,
                        children: b.art,
                      }),
                      u.jsx("span", {
                        className:
                          "mt-1 text-center text-[12.5px] leading-[14px]",
                        children: b.name,
                      }),
                    ],
                  },
                  b.name,
                );
              }),
              !h.length &&
                u.jsx("div", {
                  className:
                    "col-span-2 mt-4 text-center text-[14px] text-zinc-400",
                  children: "Aucun plug-in dans cette sélection",
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Qv() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", {
        style: H(268, 108, 1392, 573),
        className: "rounded-lg border border-white/10 bg-[#1f2024]",
      }),
      u.jsx(_m, { x: 272, y: 109, w: 362 }),
      u.jsx(Fm, {}),
      u.jsx(Lv, {}),
      u.jsx(Kv, {}),
      u.jsx(Wv, {}),
    ],
  });
}
const Lc = 2048,
  Tc = 1152;
function Yv() {
  const a = Re((m) => m.mode),
    i = Re((m) => m.toast),
    [c, s] = re.useState({ w: window.innerWidth, h: window.innerHeight });
  (Hx(),
    re.useEffect(() => {
      const m = () => s({ w: window.innerWidth, h: window.innerHeight });
      return (
        window.addEventListener("resize", m),
        () => window.removeEventListener("resize", m)
      );
    }, []));
  const p = Math.min(c.w / Lc, c.h / Tc);
  return (
    (gd.current = p),
    u.jsx("div", {
      className: "fixed inset-0 overflow-hidden bg-black",
      children: u.jsxs("main", {
        className:
          "absolute select-none overflow-hidden bg-[#17181b] text-zinc-100",
        style: {
          width: Lc,
          height: Tc,
          transformOrigin: "0 0",
          transform: `translate(${(c.w - Lc * p) / 2}px, ${(c.h - Tc * p) / 2}px) scale(${p})`,
        },
        children: [
          u.jsx(kv, {}),
          u.jsx("div", { hidden: a !== "rec", children: u.jsx(Fv, {}) }),
          u.jsx("div", { hidden: a !== "mix", children: u.jsx(Qv, {}) }),
          i &&
            u.jsx("div", {
              role: "status",
              className:
                "absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
              children: i,
            }),
        ],
      }),
    })
  );
}
const Va = ["instr", "lead", "comp", "double", "back", "adlib"];
let rn = null,
  Bi = !1,
  Fa,
  Qc,
  Yc = [];
const Wm = {};
let Xm = () => {},
  Jc = () => !1;
function Jv(a) {
  ((Xm = a.onInterrupted), (Jc = a.keepContext));
}
function rs(a) {
  try {
    const i = navigator.audioSession;
    i && (i.type = a);
  } catch {}
}
function hn() {
  if (rn && rn.state !== "closed" && (!Bi || Jc())) return rn;
  (rn &&
    ((rn.onstatechange = null),
    rn.state !== "closed" && rn.close().catch(() => {})),
    (Bi = !1),
    Jc() || rs("playback"));
  const a = window.AudioContext ?? window.webkitAudioContext,
    i = new a(),
    c = i.createGain();
  ((Qc = i.createAnalyser()), (Fa = {}));
  __fx.attachMaster(i, c, Qc); // [FX] somme -> volume master -> limiteur -> vumètre -> sortie
  for (const p of Va) {
    const m = i.createGain(),
      f = i.createAnalyser();
    ((m.gain.value = Wm[p] ?? 1),
      m.connect(f).connect(c),
      (Fa[p] = { gain: m, analyser: f }));
    __fx.attachTrack(i, p, m); // [FX]
  }
  let s = !1;
  return (
    (i.onstatechange = () => {
      i.state === "running" ? (s = !0) : s && ((s = !1), (Bi = !0), Xm());
    }),
    (rn = i),
    i
  );
}
function ul() {
  const a = hn();
  if (a.state !== "running") {
    a.resume().catch(() => {});
    const i = a.createBufferSource();
    ((i.buffer = a.createBuffer(1, 1, a.sampleRate)),
      i.connect(a.destination),
      i.start());
  }
}
function Zv() {
  Bi = !0;
}
function ey(a, i) {
  ((Wm[a] = i),
    rn && Fa && Fa[a].gain.gain.setTargetAtTime(i, rn.currentTime, 0.015));
}
function Gm(a, i, c, s) {
  ul();
  const p = hn();
  je.transport.start({
    ctx: p,
    tracks: a,
    order: Va,
    dest: (m) => __fx.trackInput(p, m) ?? Fa[m].gain, // [FX]
    from: i,
    at: c ?? p.currentTime + 0.05,
    ...s,
  });
}
function rl() {
  return je.transport.position();
}
function as() {
  je.transport.stop();
}
function ty(a, i, c, s) {
  const p = hn();
  for (let m = 0; m < i; m++) Yc.push(je.click(p, a + m * c, m % s === 0));
}
function Km() {
  for (const a of Yc) {
    try {
      a.stop();
    } catch {}
    a.disconnect();
  }
  Yc = [];
}
function Qm(a) {
  const i = new Float32Array(a.fftSize);
  a.getFloatTimeDomainData(i);
  let c = 0;
  for (const s of i) c = Math.max(c, Math.abs(s));
  return c;
}
const Zc = (a) => (a > 0 ? 20 * Math.log10(a) : -1 / 0);
function cm(a) {
  return !rn || !je.transport.running
    ? -1 / 0
    : Zc(Qm(a === "out" ? Qc : Fa[a].analyser));
}
async function Ym(a) {
  const i = await a.arrayBuffer(),
    c = hn();
  return new Promise((s, p) => {
    c.decodeAudioData(i, s, p);
  });
}
function ny(a, i, c, s) {
  const p = new Array(s).fill(0),
    m = i * a.sampleRate,
    f = (c * a.sampleRate) / s;
  for (let h = 0; h < a.numberOfChannels; h++) {
    const x = a.getChannelData(h);
    for (let b = 0; b < s; b++) {
      const S = Math.floor(m + b * f),
        C = Math.min(x.length, Math.max(S + 1, Math.floor(m + (b + 1) * f)));
      let E = p[b];
      for (let V = S; V < C; V++) {
        const D = Math.abs(x[V]);
        D > E && (E = D);
      }
      p[b] = Math.min(1, E);
    }
  }
  return p;
}
const ry = [
  "audio/mp4;codecs=mp4a.40.2",
  "audio/mp4",
  "audio/webm;codecs=opus",
  "audio/webm",
];
function ay() {
  return !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder < "u";
}
function oy() {
  return (
    rs("play-and-record"),
    navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: !1,
        noiseSuppression: !1,
        autoGainControl: !1,
      },
    })
  );
}
function Jm(a) {
  (a.getTracks().forEach((i) => {
    ((i.onended = null), (i.onmute = null), i.stop());
  }),
    rs("playback"));
}
class ly {
  constructor(i, c) {
    this.stream = i;
    const s = hn(),
      p = ry.find((m) => MediaRecorder.isTypeSupported(m));
    ((this.recorder = new MediaRecorder(i, p ? { mimeType: p } : void 0)),
      (this.recorder.ondataavailable = (m) => {
        m.data.size && this.chunks.push(m.data);
      }),
      (this.recorder.onerror = c),
      (this.source = s.createMediaStreamSource(i)),
      (this.analyser = s.createAnalyser()),
      (this.analyser.fftSize = 2048),
      this.source.connect(this.analyser));
    for (const m of i.getAudioTracks())
      ((m.onended = c),
        (m.onmute = () => {
          setTimeout(() => m.muted && c(), 1e3);
        }));
  }
  stream;
  chunks = [];
  recorder;
  source;
  analyser;
  startTime = 0;
  start() {
    const i = hn();
    return new Promise((c) => {
      let s = !1;
      const p = () => {
        s || ((s = !0), (this.startTime = i.currentTime), c());
      };
      ((this.recorder.onstart = p),
        setTimeout(p, 600),
        this.recorder.start(500));
    });
  }
  peak() {
    return Qm(this.analyser);
  }
  async stop() {
    return (
      this.recorder.state !== "inactive" &&
        (await new Promise((i) => {
          ((this.recorder.onstop = () => i()), setTimeout(i, 1500));
          try {
            this.recorder.stop();
          } catch {
            i();
          }
        })),
      this.source.disconnect(),
      Jm(this.stream),
      new Blob(this.chunks, {
        type: this.recorder.mimeType || this.chunks[0]?.type,
      })
    );
  }
}
function iy(a = 20) {
  let i = [],
    c = [];
  return {
    push(s) {
      (i.push(s), i.length > a && i.shift(), (c = []));
    },
    undo(s) {
      const p = i.pop();
      return p === void 0 ? null : (c.push(s), p);
    },
    redo(s) {
      const p = c.pop();
      return p === void 0 ? null : (i.push(s), p);
    },
    clear() {
      ((i = []), (c = []));
    },
    canUndo: () => i.length > 0,
    canRedo: () => c.length > 0,
  };
}
const sy = "2si-studio",
  Br = "project",
  $n = "audio",
  Zm = "current";
let Aa = null,
  Ia = new Set();
function os() {
  return (
    (Aa ??= new Promise((a, i) => {
      const c = indexedDB.open(sy, 1);
      ((c.onupgradeneeded = () => {
        (c.result.createObjectStore(Br), c.result.createObjectStore($n));
      }),
        (c.onsuccess = () => {
          const s = c.result;
          ((s.onclose = () => (Aa = null)), a(s));
        }),
        (c.onerror = () => i(c.error)));
    }).catch((a) => {
      throw ((Aa = null), a);
    })),
    Aa
  );
}
const ed = (a) =>
    new Promise((i, c) => {
      ((a.onsuccess = () => i(a.result)), (a.onerror = () => c(a.error)));
    }),
  eg = (a) =>
    new Promise((i, c) => {
      ((a.oncomplete = () => i()),
        (a.onerror = () => c(a.error)),
        (a.onabort = () => c(a.error)));
    });
async function xd(a) {
  try {
    return await a();
  } catch (i) {
    if (i?.name === "QuotaExceededError") throw i;
    return (Aa?.then((c) => c.close()).catch(() => {}), (Aa = null), a());
  }
}
function uy() {
  return xd(async () => {
    const a = (await os()).transaction([Br, $n], "readonly"),
      i = ed(a.objectStore(Br).get(Zm)),
      c = ed(a.objectStore($n).getAllKeys());
    return ((Ia = new Set((await c).map(String))), (await i) ?? null);
  });
}
async function cy(a) {
  const i = (await os()).transaction($n, "readonly"),
    c = await ed(i.objectStore($n).get(a));
  if (!c) throw new Error("audio absent");
  return new Blob([c.data], { type: c.type });
}
function dy(a, i) {
  return xd(async () => {
    const c = new Set(a.takes.map((x) => x.audioId));
    a.beat && c.add(a.beat.audioId);
    const s = [];
    for (const x of c) {
      const b = i.get(x);
      !Ia.has(x) &&
        b &&
        s.push([x, { data: await b.arrayBuffer(), type: b.type }]);
    }
    const p = [...Ia].filter((x) => !c.has(x)),
      m = (await os()).transaction([Br, $n], "readwrite"),
      f = eg(m),
      h = m.objectStore($n);
    (p.forEach((x) => h.delete(x)),
      s.forEach(([x, b]) => h.put(b, x)),
      m.objectStore(Br).put(a, Zm),
      await f,
      p.forEach((x) => Ia.delete(x)),
      s.forEach(([x]) => Ia.add(x)));
  });
}
function fy() {
  return xd(async () => {
    const a = (await os()).transaction([Br, $n], "readwrite"),
      i = eg(a);
    (a.objectStore(Br).clear(), a.objectStore($n).clear(), await i, Ia.clear());
  });
}
const Pt = 428,
  Da = 1600,
  py = 29,
  td = py / ((60 / 105) * 4),
  Ai = 760,
  hy = 600,
  vd = ["lead", "comp", "double", "back", "adlib"],
  Wi = Re,
  J = () => Wi.getState(),
  xe = (a) => Wi.setState(a);
let ot = null,
  it = [],
  ls = 1,
  Oa = {};
const is = new Map(),
  cl = iy(20);
let ue = null,
  pr = !1,
  on = tg("2si-latency", 0, -500, 500);
const al = new Map();
function tg(a, i, c, s) {
  try {
    const p = localStorage.getItem(a),
      m = p === null ? NaN : Number(p);
    return Number.isFinite(m) ? Math.min(s, Math.max(c, m)) : i;
  } catch {
    return i;
  }
}
function yd(a, i) {
  try {
    localStorage.setItem(a, String(i));
  } catch {}
}
const ng = (a) => vd.includes(a),
  Rc = (a) => Va.includes(a),
  Ac = (a) => J().tracks.find((i) => i.id === a)?.name ?? a;
function ss(a) {
  const i = a.start + ((a.recorded ? on : 0) + a.shiftMs) / 1e3,
    c = Math.max(0, -i);
  return {
    id: a.id,
    buffer: a.buffer,
    at: i + c,
    offset: a.offset + c,
    duration: Math.max(0, a.duration - c),
    fadeIn: a.fadeIn,
    fadeOut: a.fadeOut,
  };
}
function Ba() {
  let a = ot?.buffer.duration ?? 0;
  for (const i of it) {
    if (!i.active) continue;
    const c = ss(i);
    a = Math.max(a, c.at + c.duration);
  }
  return a;
}
const rg = (a) => (a > 0 ? Math.min(td, (Da - Pt) / a) : td),
  Hi = () => Ba() || (Da - Pt) / J().pps,
  Xi = () => (J().head - Pt) / J().pps,
  On = (a) => Math.min(Da, Pt + a * J().pps),
  ag = (a) =>
    it
      .filter((i) => i.track === a && i.active)
      .sort((i, c) => i.start - c.start);
function Ic(a, i, c, s, p) {
  let m = al.get(a);
  return (m || ((m = ny(i, c, s, p)), al.set(a, m)), m);
}
function us() {
  const a = Xi(),
    i = Ba(),
    c = rg(i),
    s = {},
    p = (m) => {
      const f = new Array(Ai).fill(0),
        h = i / Ai;
      for (const x of m) {
        const b = Math.min(Ai - 1, Math.floor(x.at / h)),
          S = Math.max(1, Math.min(Ai - b, Math.round(x.duration / h)));
        Ic(
          `${x.key}:e:${x.offset}:${x.duration}:${S}`,
          x.buffer,
          x.offset,
          x.duration,
          S,
        ).forEach((C, E) => {
          f[b + E] = Math.max(f[b + E], C * 48);
        });
      }
      return f;
    };
  if (ot) {
    const { buffer: m } = ot,
      f = {
        key: `beat${ot.audioId}`,
        buffer: m,
        at: 0,
        offset: 0,
        duration: m.duration,
      };
    s.instr = {
      duration: m.duration,
      clip: Ic(`${f.key}:c`, m, 0, m.duration, 420),
      editor: p([f]),
    };
  }
  for (const m of vd) {
    const f = ag(m)
      .map(ss)
      .filter((h) => h.duration > 0.01);
    f.length &&
      (s[m] = {
        duration: i,
        editor: p(f.map((h) => ({ ...h, key: `v${h.id}` }))),
        clips: f.map((h) => {
          const x = Math.max(
            8,
            Math.min(420, Math.round(h.duration * c * 1.5)),
          );
          return {
            id: h.id,
            start: h.at,
            duration: h.duration,
            peaks: Ic(
              `v${h.id}:c:${h.offset}:${h.duration}:${x}`,
              h.buffer,
              h.offset,
              h.duration,
              x,
            ),
          };
        }),
      });
  }
  (al.size > 400 && al.clear(),
    xe({
      files: s,
      pps: c,
      duration: i,
      head: Math.min(Da, Pt + a * c),
      live: !0,
    }));
}
function og() {
  const a = J().channels,
    i = a.some((s) => s.solo && s.id !== "master" && s.id !== "stereo"),
    c = {};
  for (const s of Va) {
    const p = a.find((f) => f.id === s),
      m = !p.mute && (!i || p.solo) && p.db > -60;
    c[s] = m ? 10 ** (p.db / 20) : 0;
  }
  return c;
}
function ol() {
  const a = og();
  for (const i of Va) ey(i, a[i]);
}
function Gi(a) {
  const i = {};
  ot &&
    (i.instr = [
      { buffer: ot.buffer, at: 0, offset: 0, duration: ot.buffer.duration },
    ]);
  for (const c of vd) c !== a && (i[c] = ag(c).map(ss));
  return i;
}
function Yo(a) {
  (Yt(),
    Gm(Gi(), a, void 0, { loop: je.loopRange() }),
    xe({ playing: !0, live: !0, head: On(a), tick: J().tick + 1 }));
}
function an() {
  const a = je.transport.looping;
  (as(),
    xe({
      playing: !1,
      head: On(Math.min(rl(), a ? 1 / 0 : Hi())),
      tick: J().tick + 1,
    }));
}
function $a(a, i) {
  dd({ title: a, message: i, cancel: "OK" });
}
function Ki(a = {}) {
  xe({
    playing: !1,
    recording: !1,
    countIn: 0,
    recordStart: null,
    livePeaks: [],
    ...a,
  });
}
function my() {
  if (ue) return Or();
  const a = J(),
    i = a.channels.find((m) => m.arm && ng(m.id));
  if (!i) return a.notify("Armez au moins une piste (bouton R)");
  if (pr) return a.notify("Finalisation de la prise…");
  if (!ay())
    return $a(
      "Micro indisponible",
      "Ouvrez l'application dans Safari à jour, avec une adresse en https://.",
    );
  (a.playing && an(), Yt());
  const c = i.id;
  let s = Math.max(0, Xi());
  const p = je.planPunch(s);
  if (typeof p == "string") return a.notify(p);
  (p ? (s = p.recStart) : ot && s >= ot.buffer.duration - 0.05 && (s = 0),
    p || (s = je.recordStart(s)),
    gy(c, s, p));
}
async function gy(a, i, c) {
  if (ue || pr) return;
  const s = J(),
    p =
      c && c.inT - i >= 0.99 * (240 / s.bpm)
        ? 0
        : s.countInBars * s.signature[0],
    m = {
      phase: "requesting",
      punch: c,
      track: a,
      start: i,
      beats: p,
      beatSeconds: 60 / s.bpm,
      beatStart: 0,
      take: null,
      live: [],
    };
  ((ue = m), (pr = !0));
  const f = (b) => {
      (b ? Jm(b) : rs("playback"), (pr = !1), ue === m && ((ue = null), Ki()));
    },
    h = oy();
  (ul(),
    Ki({
      recording: !0,
      countIn: p,
      recordStart: On(i),
      head: On(i),
      live: !0,
    }));
  let x;
  try {
    x = await h;
  } catch (b) {
    const S = ue === m;
    if ((f(), !S)) return;
    const C = b.name;
    C === "NotAllowedError" || C === "SecurityError"
      ? $a(
          "Accès au micro refusé",
          "Pour enregistrer, autorisez le micro : dans Safari, touchez « aA » (ou ⋯) près de l'adresse > Réglages du site web > Micro > Autoriser. Sinon : Réglages de l'iPhone > Apps > Safari > Micro. Puis touchez de nouveau Enregistrer.",
        )
      : C === "NotFoundError"
        ? $a(
            "Aucun micro détecté",
            "Branchez ou activez un micro, puis réessayez.",
          )
        : $a(
            "Micro indisponible",
            "Le micro est peut-être utilisé par une autre application (appel en cours ?). Réessayez.",
          );
    return;
  }
  if (ue !== m) return f(x);
  try {
    const b = hn();
    if (
      (b.state !== "running" &&
        (await Promise.race([
          b.resume(),
          new Promise((E) => setTimeout(E, 1500)),
        ])),
      b.state !== "running")
    )
      throw new Error("audio");
    const S = new ly(x, () => {
      ue === m && Or(!0);
    });
    if (((m.take = S), await S.start(), ue !== m)) {
      (await S.stop(), (pr = !1));
      return;
    }
    const C = b.currentTime + 0.15;
    ((m.beatStart = C + p * m.beatSeconds),
      ty(C, p, m.beatSeconds, s.signature[0]),
      Gm(
        c ? Gi() : Gi(a),
        i,
        m.beatStart,
        c ? { punch: { track: a, inT: c.inT, outT: c.outT } } : void 0,
      ),
      (m.phase = "running"),
      xe({ playing: !0 }));
  } catch {
    (as(), Km());
    const b = m.take;
    (b && (await b.stop()),
      f(b ? void 0 : x),
      $a(
        "Enregistrement impossible",
        "L'audio n'a pas pu démarrer. Touchez de nouveau Enregistrer.",
      ));
  }
}
async function Or(a = !1) {
  const i = ue;
  if (!i) return;
  if (((ue = null), Km(), i.phase !== "running")) {
    (Ki(), J().notify("Enregistrement annulé"));
    return;
  }
  const c = hn().currentTime - i.beatStart;
  (as(), Ki({ head: On(i.start), tick: J().tick + 1 }));
  const s = i.take;
  try {
    const p = await s.stop();
    if (c < 0.2) return J().notify("Enregistrement annulé");
    const m = await Ym(p),
      f = Math.max(0, i.beatStart - s.startTime),
      h = Math.min(c, m.duration - f);
    if (h < 0.1) return J().notify("Aucun son capté");
    if (i.punch) {
      const x = je.applyPunch(
        it,
        {
          track: i.track,
          inT: i.punch.inT,
          outT: i.punch.outT,
          recStart: i.start,
          buffer: m,
          audioId: Qi(p),
          bufferOffset: f,
          captured: h,
          latency: on / 1e3,
        },
        nd,
        rd,
      );
      if (!x)
        return J().notify(
          "Punch annulé : arrêt avant le point d'entrée, rien n'a changé",
        );
      (Ua(),
        (it = x.takes),
        qa(),
        fl(),
        xe({ head: On(x.at) }),
        J().notify(`Punch enregistré sur ${Ac(i.track)}`));
      return;
    }
    (lg(
      rd(i.track, m, Qi(p), {
        offset: f,
        start: i.start,
        duration: h,
        recorded: !0,
      }),
    ),
      J().notify(
        a
          ? `Interruption : prise conservée sur ${Ac(i.track)}`
          : `Prise enregistrée sur ${Ac(i.track)}`,
      ));
  } catch {
    $a(
      "Prise illisible",
      "Le son capté n'a pas pu être relu. L'ancien enregistrement est conservé.",
    );
  } finally {
    ((pr = !1), Zv());
  }
}
const nd = (a) => ((a.recorded ? on : 0) + a.shiftMs) / 1e3,
  cs = (a, i) => {
    const c = a.start + nd(a),
      s = i.start + nd(i);
    return (
      a.track === i.track &&
      c < s + i.duration - 0.02 &&
      s < c + a.duration - 0.02
    );
  };
function Qi(a) {
  const i = `a${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return (is.set(i, a), i);
}
function rd(a, i, c, s) {
  const p = (Oa[a] ?? 0) + 1;
  return (
    (Oa = { ...Oa, [a]: p }),
    {
      id: ls++,
      track: a,
      number: p,
      name: `Prise ${p}`,
      buffer: i,
      audioId: c,
      shiftMs: 0,
      active: !0,
      ...s,
    }
  );
}
function lg(a) {
  (Ua(),
    (it = [
      ...it.map((i) => (i.active && cs(i, a) ? { ...i, active: !1 } : i)),
      a,
    ]),
    qa(),
    fl(),
    xe({ head: On(a.start) }));
}
function ig(a) {
  const i = [...a];
  for (const c of [...a].sort((s, p) => p.id - s.id)) {
    const s = i.findIndex((p) => p.id === c.id);
    !i[s].active &&
      !i.some((p) => p.active && cs(p, c)) &&
      (i[s] = { ...i[s], active: !0 });
  }
  return i;
}
const Dt = () => !!ue || pr,
  $c = () => ot?.buffer.duration ?? 0;
function by(a, i) {
  const c = it.filter((m) => m.track === a),
    s = c.find((m) => m.id === i);
  if (!s) return c.sort((m, f) => m.number - f.number);
  const p = new Set([s]);
  for (const m of p) for (const f of c) cs(m, f) && p.add(f);
  return [...p].sort((m, f) => m.number - f.number);
}
const In = (a) => it.find((i) => i.id === a);
function ds(a, i = !0) {
  Dt() || (Yt(), i && Ua(), (it = a()), qa());
}
function xy(a) {
  const i = In(a);
  !i ||
    i.active ||
    (ds(() =>
      ig(
        it.map((c) =>
          c.id === a
            ? { ...c, active: !0 }
            : cs(c, i)
              ? { ...c, active: !1 }
              : c,
        ),
      ),
    ),
    fg());
}
function vy(a, i) {
  const c = i.trim().slice(0, 40);
  !c ||
    In(a)?.name === c ||
    ds(() => it.map((s) => (s.id === a ? { ...s, name: c } : s)));
}
function yy(a) {
  const i = In(a);
  i &&
    (ds(() => {
      const c = je.restoreAfterDelete(
        it.filter((s) => s.id !== a),
        i,
      );
      return i.active ? ig(c) : c;
    }),
    fg());
}
function wy(a, i) {
  const c = Math.min(500, Math.max(-500, Math.round(i))),
    s = In(a);
  !s ||
    s.shiftMs === c ||
    Dt() ||
    (ug(`shift:${a}`),
    ds(() => it.map((p) => (p.id === a ? { ...p, shiftMs: c } : p)), !1));
}
function ky() {
  !ot || Dt() || (J().playing && an(), Ua(), (ot = null), qa());
}
let _r = null;
function Yt() {
  if (_r) {
    _r.onended = null;
    try {
      _r.stop();
    } catch {}
    (_r.disconnect(), (_r = null), __fx.endPreview(), xe({ previewId: null })); // [FX]
  }
}
function Sy(a) {
  const i = J().previewId === a;
  Yt();
  const c = In(a);
  if (i || !c || Dt()) return;
  (J().playing && an(), ul());
  const s = hn(),
    p = ss(c);
  (_r = je.scheduleSource(s, { ...p, at: 0 }, __fx.preview(s, c.track), s.currentTime)) && // [FX]
    ((_r.onended = Yt), xe({ previewId: a }));
}
const sg = () => ({
  beat: ot,
  takes: it,
  dbs: Object.fromEntries(J().channels.map((a) => [a.id, a.db])),
  fx: __fx.snapshot(), // [FX]
});
let Hr = null,
  dm = 0,
  ad = !1;
const dl = () => xe({ rev: J().rev + 1 });
function Ua() {
  ((Hr = null), cl.push(sg()), dl());
}
function ug(a) {
  (Hr !== a && (Ua(), (Hr = a)), cg());
}
function cg() {
  (clearTimeout(dm), ad || (dm = window.setTimeout(() => (Hr = null), 600)));
}
function dg(a) {
  if (Dt()) return;
  const i = sg(),
    c = cl[a](i);
  if (!c) return;
  ((Hr = null), Yt());
  const s = c.beat !== i.beat || c.takes !== i.takes;
  (s && J().playing && an(),
    (ot = c.beat),
    (it = c.takes),
    xe({
      channels: J().channels.map((p) =>
        p.db === c.dbs[p.id] ? p : { ...p, db: c.dbs[p.id] ?? p.db },
      ),
    }),
    __fx.restore(c.fx), // [FX]
    s ? qa() : dl(),
    J().notify(a === "undo" ? "Action annulée" : "Action rétablie"));
}
const Ny = () => dg("undo"),
  jy = () => dg("redo"),
  Cy = () => !Dt() && cl.canUndo(),
  My = () => !Dt() && cl.canRedo();
function qa() {
  (us(), ol(), dl(), il());
}
function fg() {
  J().playing && Yo(rl());
}
let Fr = !1,
  Yi = !1,
  Ji = 0,
  Zi = Promise.resolve(),
  es = [],
  ll = null,
  pg = {};
function Ey() {
  const a = J();
  return {
    version: 1,
    beat: ot ? { audioId: ot.audioId } : ll,
    takes: [...it.map(({ buffer: i, ...c }) => c), ...es],
    channels: a.channels.map(({ id: i, db: c, mute: s, solo: p, arm: m }) => ({
      id: i,
      db: c,
      mute: s,
      solo: p,
      arm: m,
    })),
    bpm: a.bpm,
    countInBars: a.countInBars,
    latency: on,
    ext: je.serialize(a),
    fx: __fx.serialize(), // [FX]
    nextId: ls,
    counters: Oa,
  };
}
function od(a) {
  if (!a) return xe({ saveState: "Sauvegardé", saveStamp: Date.now() });
  const i = a?.name === "QuotaExceededError",
    c = i
      ? "Stockage plein : projet non sauvegardé"
      : "Erreur : projet non sauvegardé",
    s = J().saveState !== c;
  (xe({ saveState: c, saveStamp: Date.now() }),
    s &&
      i &&
      !ue &&
      dd({
        title: "Stockage plein",
        message:
          "Le projet n'a pas pu être sauvegardé. Supprimez des prises ou libérez de l'espace sur l'iPhone, puis modifiez un réglage pour réessayer.",
        cancel: "OK",
      }));
}
function fl() {
  (clearTimeout(Ji),
    Fr &&
      ((Yi = !1),
      (Zi = Zi.then(async () => {
        try {
          (await dy(Ey(), is), od());
        } catch (a) {
          ((Yi = !0), od(a));
        }
      }))));
}
function il() {
  Fr && ((Yi = !0), clearTimeout(Ji), (Ji = window.setTimeout(fl, 250)));
}
async function fm(a) {
  const i = await cy(a),
    c = await i.arrayBuffer(),
    s = new OfflineAudioContext(1, 1, 48e3),
    p = await new Promise((m, f) => {
      s.decodeAudioData(c, m, f);
    });
  return (is.set(a, i), p);
}
async function Py() {
  navigator.storage?.persist?.().catch(() => {});
  try {
    const a = await uy();
    if (a) {
      if ((xe({ restoring: !0 }), a.beat))
        try {
          ot = { audioId: a.beat.audioId, buffer: await fm(a.beat.audioId) };
        } catch {
          ll = a.beat;
        }
      const i = new Map(),
        c = (s) => i.get(s) ?? i.set(s, fm(s)).get(s);
      for (const s of a.takes)
        try {
          it = [...it, { ...s, track: s.track, buffer: await c(s.audioId) }];
        } catch {
          es.push(s);
        }
      ((ls = a.nextId),
        (Oa = a.counters),
        (on = a.latency),
        yd("2si-latency", on),
        xe({
          ...je.restore(a.ext),
          bpm: je.clampBpm(a.bpm),
          countInBars: a.countInBars,
          channels: J().channels.map((s) => ({
            ...s,
            ...a.channels.find((p) => p.id === s.id),
          })),
        }),
        __fx.load(a.fx), // [FX] ancien projet : effets désactivés
        us(),
        ol(),
        xe({ head: Pt }),
        (es.length || ll) &&
          J().notify("Certains sons sauvegardés sont illisibles"));
    }
    Fr = !0;
  } catch {
    xe({
      saveState: "Erreur : sauvegarde indisponible dans ce navigateur",
      saveStamp: Date.now(),
    });
  } finally {
    (xe({ restoring: !1 }), dl());
  }
}
function zy() {
  Dt() ||
    !Fr ||
    (Yt(),
    J().playing && an(),
    clearTimeout(Ji),
    (Fr = !1),
    xe({ restoring: !0 }),
    (Zi = Zi.then(async () => {
      try {
        await fy();
      } catch (a) {
        ((Fr = !0), xe({ restoring: !1 }), od(a));
        return;
      }
      ((ot = null),
        (it = []),
        (es = []),
        (ll = null),
        (Oa = {}),
        (ls = 1),
        (on = 0),
        (Hr = null),
        cl.clear(),
        is.clear(),
        al.clear());
      try {
        for (const a of ["2si-latency", "2si-bpm", "2si-notes"])
          localStorage.removeItem(a);
      } catch {}
      (xe({ ...pg, restoring: !1 }),
        __fx.load(null), // [FX]
        xe({ head: Pt }),
        us(),
        ol(),
        xe({ head: Pt }),
        dl(),
        (Fr = !0),
        il(),
        J().notify("Nouveau projet"));
    })));
}
function Ly() {
  if (Dt()) return J().notify("Arrêtez d'abord l'enregistrement");
  dd({
    title: "Nouveau projet ?",
    message:
      "Le beat, les voix, toutes les prises et les réglages seront définitivement effacés.",
    confirm: "Tout effacer",
    cancel: "Annuler",
    onConfirm: zy,
  });
}
const Ty = () => ({ tracks: Gi(), gains: og(), seconds: Ba() });
function Ry() {
  (Yt(), J().playing && an());
}
async function Ay(a, i) {
  let c, s;
  try {
    ((s = new Blob([await i.arrayBuffer()], { type: i.type })),
      (c = await Ym(s)));
  } catch {
    J().notify("Fichier audio illisible");
    return;
  }
  Dt() ||
    (J().playing && an(),
    Yt(),
    a === "instr"
      ? (Ua(), (ot = { buffer: c, audioId: Qi(s) }), (ll = null), qa(), fl())
      : lg(
          rd("lead", c, Qi(s), {
            offset: 0,
            start: 0,
            duration: c.duration,
            recorded: !1,
          }),
        ),
    xe({ head: Pt }));
}
function Iy(a) {
  if (ue) return J().notify("Arrêtez d'abord l'enregistrement");
  const i = document.createElement("input");
  ((i.type = "file"),
    (i.accept =
      "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/x-m4a,.mp3,.wav,.m4a"),
    (i.dataset.slot = a),
    (i.style.display = "none"),
    (i.onchange = () => {
      const c = i.files?.[0];
      (i.remove(), c && Ay(a, c));
    }),
    document.querySelectorAll("input[data-slot]").forEach((c) => c.remove()),
    document.body.appendChild(i),
    ul(),
    i.click());
}
const ts = () => on;
function $y(a) {
  ((on = Math.min(500, Math.max(-500, Math.round(a)))),
    yd("2si-latency", on),
    il(),
    !(ue || !it.length) && (us(), J().playing && Yo(rl())));
}
function Oy(a) {
  if (ue) return;
  const i = je.clampBpm(a);
  (yd("2si-bpm", i), xe({ bpm: i, tick: J().tick + 1 }));
}
function _y() {
  je = K1({
    React: re,
    getState: J,
    setState: xe,
    subscribeStore: Wi.subscribe,
    Button: Fe,
    styles: () => ({ card: pl, row: wt, hint: Ha }),
    setBpm: Oy,
    position: () => (je.transport.running ? rl() : Math.max(0, Xi())),
    duration: Ba,
    scale: () => gd.current || 1,
    openPanel: (f) => mr({ panel: f }),
    closePanel: cd,
    save: il,
    restartPlayback: (f) => !ue && Yo(f),
    notify: (f) => J().notify(f),
  });
  const a = J(),
    i = () => J().notify("Bientôt"),
    c = (f) =>
      Math.max(
        0,
        Math.min(
          1,
          f >= -20 ? 0.72 + f * 0.022 : 0.28 * Math.max(0, (f + 60) / 40),
        ),
      );
  Jv({
    keepContext: () => pr,
    onInterrupted: () => {
      ue?.phase === "running" ? Or(!0) : !ue && J().playing && an();
    },
  });
  for (const f of ["touchend", "pointerup", "click", "keydown"])
    window.addEventListener(f, ul, { capture: !0, passive: !0 });
  const s = () => {
    ue && Or(!0);
  };
  (document.addEventListener("visibilitychange", () => document.hidden && s()),
    window.addEventListener("pagehide", s));
  const p = Object.fromEntries(
    [
      "setRepeat",
      "setPreroll",
      "setListen",
      "setMonitorVolume",
      "setMonitoring",
      "setInput",
      "setCompressor",
      "setLimiter",
      "setRegion",
      "assignPlugin",
      "toggleBypass",
      "removeInsert",
    ].map((f) => [f, i]),
  );
  (xe({
    ...p,
    files: {},
    pps: td,
    duration: 0,
    live: !1,
    livePeaks: [],
    bpm: tg("2si-bpm", a.bpm, 60, 200),
    ...je.defaults(),
    channels: a.channels.map((f) => ({ ...f, arm: f.id === "lead" })),
    importFile: Iy,
    soon: i,
    record: my,
    selectSlot: (f, h) => {
      (J().setSelected(f), xe({ selectedSlot: h }), i());
    },
    setRecord: (f) => {
      const h = Object.keys(f),
        x = [
          "countInBars",
          "punchInOn",
          "punchIn",
          "punchOutOn",
          "punchOut",
          "punchGrid",
          "autoPunch",
        ];
      if (!h.every((b) => x.includes(b))) return i();
      xe(f);
    },
    update: (f, h) => {
      const x = J().channel(f),
        b = Object.keys(h).filter((S) => h[S] !== x[S]);
      if (b.length) {
        if (
          (b.includes("db") && Rc(f) && !Dt() && ug(`db:${f}`),
          b.includes("arm"))
        ) {
          if (ue)
            return J().notify("Arrêtez l'enregistrement pour changer de piste");
          if (h.arm && !ng(f))
            return J().notify("Enregistrement : pistes 1 à 5");
          xe({
            channels: J().channels.map((S) =>
              S.id === f ? { ...S, arm: h.arm } : h.arm ? { ...S, arm: !1 } : S,
            ),
          });
          return;
        }
        if (!Rc(f) || b.some((S) => !["db", "mute", "solo"].includes(S)))
          return i();
        a.update(f, h);
      }
    },
    play: () => {
      if (ue) return void Or();
      if (J().playing) return an();
      let f = Xi();
      (f >= Hi() - 0.02 && (f = 0), Yo(je.playFrom(Math.max(0, f))));
    },
    stop: () => {
      if (ue) return void Or();
      if (J().playing) return an();
      (as(), xe({ head: Pt, live: !0 }));
    },
    seek: (f) => {
      if (ue) return;
      const h = ot ? Hi() : (Da - Pt) / J().pps,
        x = Math.max(0, Math.min((f - Pt) / J().pps, h));
      if (J().playing) return Yo(x);
      xe({ head: On(x), live: !0 });
    },
    advance: () => {
      const f = J();
      if (!f.playing) return;
      if (ue) {
        if (ue.phase !== "running") return;
        const x = hn().currentTime - ue.beatStart;
        if (x < 0) {
          xe({
            countIn: Math.min(ue.beats, -x / ue.beatSeconds),
            tick: f.tick + 1,
          });
          return;
        }
        if (
          x >= hy ||
          (ue.punch &&
            ue.start + x >= ue.punch.outT + 0.5 + Math.max(0, -on / 1e3))
        )
          return void Or();
        const b = ue.start + x,
          S = rg(Math.max(Ba(), b));
        ue.live.push(ue.take.peak());
        const C = Math.ceil(ue.live.length / 300),
          E = ue.live.filter((V, D) => D % C === 0);
        xe({
          countIn: 0,
          pps: S,
          head: Math.min(Da, Pt + b * S),
          recordStart:
            Pt + (ue.punch ? Math.max(ue.start, ue.punch.inT) : ue.start) * S,
          livePeaks: E,
          tick: f.tick + 1,
        });
        return;
      }
      const h = rl();
      if (!je.transport.looping && h >= Hi()) return an();
      xe({ head: On(h), tick: f.tick + 1 });
    },
    tickMeters: (f) => {
      const h = ue?.take?.peak() ?? 0,
        x = Math.max(-90, Math.min(0, Zc(h))),
        b = J().meters;
      xe({
        meters: {
          time: b.time + f,
          input: x,
          out: x,
          gr: __fx.compGr(J().selectedTrack), // [FX]
            history: [],
        },
      });
    },
    level: (f, h = 0) =>
      ue?.take && f === ue.track
        ? c(Zc(ue.take.peak()))
        : J().playing
          ? Rc(f)
            ? c(cm(f))
            : f === "master" || f === "stereo"
              ? c(cm("out"))
              : 0
          : a.level(f, h),
  }),
    xe({ rev: 0, previewId: null, restoring: !1, saveState: "", saveStamp: 0 }),
    Wi.subscribe((f, h) => {
      (f.channels !== h.channels && ol(),
        (f.channels !== h.channels ||
          f.bpm !== h.bpm ||
          f.countInBars !== h.countInBars) &&
          il());
    }),
    window.addEventListener(
      "pointerdown",
      () => {
        ((ad = !0), (Hr = null));
      },
      { capture: !0, passive: !0 },
    ));
  for (const f of ["pointerup", "pointercancel"])
    window.addEventListener(
      f,
      () => {
        ((ad = !1), cg());
      },
      { capture: !0, passive: !0 },
    );
  const m = () => {
    Yi && fl();
  };
  (document.addEventListener("visibilitychange", () => document.hidden && m()),
    window.addEventListener("pagehide", m),
    ol(),
    (pg = {
      ...je.defaults(),
      channels: J().channels,
      bpm: a.bpm,
      countInBars: a.countInBars,
      notes: {},
      selected: a.selected,
      selectedTrack: a.selectedTrack,
      selectedRegion: null,
    }),
    Py());
}
_y();
// [FX] Branchement des effets (src/ext)
__fx.install({
  React: re,
  createRoot: sx.createRoot,
  getState: J,
  setState: xe,
  subscribe: Wi.subscribe,
  groupUndo: ug,
  pushUndo: Ua,
  undo: Ny,
  redo: jy,
  canUndo: Cy,
  canRedo: My,
  isRecording: Dt,
  save: il,
});
const sl = {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    background: "rgba(0,0,0,.45)",
    touchAction: "manipulation",
  },
  pl = {
    width: "min(320px, 100%)",
    maxHeight: "100%",
    overflowY: "auto",
    padding: 14,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,.15)",
    background: "#26272b",
    color: "#f4f4f5",
    fontSize: 14,
    lineHeight: 1.4,
    boxShadow: "0 20px 50px #000c",
  },
  wt = { display: "flex", gap: 8, marginTop: 12 },
  Ha = { marginTop: 8, fontSize: 12, color: "#a1a1aa" };
function Fe(a) {
  return u.jsx("button", {
    onClick: a.onClick,
    disabled: a.disabled,
    style: {
      flex: 1,
      minHeight: 44,
      minWidth: 44,
      padding: "0 6px",
      borderRadius: 8,
      fontWeight: 600,
      background: a.primary ? "#1668d9" : "#3a3b40",
      opacity: a.disabled ? 0.4 : 1,
    },
    children: a.children,
  });
}
function hg(a) {
  const { value: i, onChange: c, steps: s } = a,
    [p, m] = s;
  return u.jsxs("div", {
    style: pl,
    role: "dialog",
    "aria-label": a.title,
    onClick: (f) => f.stopPropagation(),
    children: [
      u.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          gap: 8,
          fontWeight: 600,
        },
        children: [
          u.jsx("span", { children: a.title }),
          u.jsxs("span", {
            style: { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
            children: [i > 0 && a.min < 0 ? "+" : "", i, " ", a.unit],
          }),
        ],
      }),
      u.jsx("input", {
        type: "range",
        className: "hslider",
        "aria-label": a.title,
        min: a.min,
        max: a.max,
        value: i,
        onChange: (f) => c(+f.target.value),
        style: {
          width: "100%",
          marginTop: 10,
          "--c": "#1e90ff",
          "--v": `${((i - a.min) / (a.max - a.min)) * 100}%`,
        },
      }),
      u.jsx("div", {
        style: wt,
        children: [-m, -p, p, m].map((f) =>
          u.jsx(
            Fe,
            { onClick: () => c(i + f), children: f > 0 ? `+${f}` : `−${-f}` },
            f,
          ),
        ),
      }),
      a.children,
    ],
  });
}
const Go = 48e3,
  pm = Go * 2,
  Oc = () => new Promise((a) => setTimeout(a, 0));
async function Fy(a, i, c, s) {
  c += __fx.exportTail(a, i); // [FX] fin de la réverbe et du delay
  const p = Math.ceil(c * Go),
    m = new OfflineAudioContext(2, p, Go),
    fxIn = await __fx.buildOffline(m, i); // [FX] même chaîne qu'à la lecture
  for (const D of Va) for (const $ of a[D] ?? []) je.scheduleSource(m, $, fxIn[D]);
  for (let D = 1; D < 10; D++)
    try {
      m.suspend((c * D) / 10)
        .then(async () => {
          (s((D / 10) * 0.7), await Oc(), await m.resume());
        })
        .catch(() => {});
    } catch {
      break;
    }
  const f = await m.startRendering();
  (s(0.7), await Oc());
  const h = [f.getChannelData(0), f.getChannelData(1)];
  let x = 0;
  for (const D of h)
    for (let z = 0; z < D.length; z++) {
      const $ = Math.abs(D[z]);
      $ > x && (x = $);
    }
  const b = x > 1 ? 1 / x : 1,
    S = p * 4,
    C = new DataView(new ArrayBuffer(44 + S)),
    E = (D, z) => {
      for (let $ = 0; $ < z.length; $++) C.setUint8(D + $, z.charCodeAt($));
    };
  (E(0, "RIFF"),
    C.setUint32(4, 36 + S, !0),
    E(8, "WAVE"),
    E(12, "fmt "),
    C.setUint32(16, 16, !0),
    C.setUint16(20, 1, !0),
    C.setUint16(22, 2, !0),
    C.setUint32(24, Go, !0),
    C.setUint32(28, Go * 4, !0),
    C.setUint16(32, 4, !0),
    C.setUint16(34, 16, !0),
    E(36, "data"),
    C.setUint32(40, S, !0));
  const V = (D) => Math.max(-32768, Math.min(32767, Math.round(D * b * 32767)));
  for (let D = 0; D < p; D += pm) {
    const z = Math.min(p, D + pm);
    for (let $ = D; $ < z; $++)
      (C.setInt16(44 + $ * 4, V(h[0][$]), !0),
        C.setInt16(46 + $ * 4, V(h[1][$]), !0));
    (s(0.7 + (z / p) * 0.3), await Oc());
  }
  return new Blob([C.buffer], { type: "audio/wav" });
}
function _n(a) {
  return re.useSyncExternalStore(Re.subscribe, () => a(Re.getState()));
}
const Dy = { ...pl, width: "min(360px, 100%)" },
  By = { fontWeight: 700 },
  ld = (a) => `${Math.floor(a / 60)}:${(a % 60).toFixed(1).padStart(4, "0")}`,
  mg = (a) => `${a > 0 ? "+" : ""}${a} ms`;
function hr() {
  (Yt(), px());
}
function wd({ label: a, children: i }) {
  return u.jsx("div", {
    style: sl,
    onClick: hr,
    children: u.jsxs("div", {
      style: Dy,
      role: "dialog",
      "aria-label": a,
      onClick: (c) => c.stopPropagation(),
      children: [u.jsx("div", { style: By, children: a }), i],
    }),
  });
}
function kd() {
  return u.jsxs("div", {
    style: wt,
    children: [
      u.jsx(Fe, { onClick: Ny, disabled: !Cy(), children: "↶ Annuler" }),
      u.jsx(Fe, { onClick: jy, disabled: !My(), children: "↷ Rétablir" }),
    ],
  });
}
function Hy() {
  const a = _n((m) => m.channels),
    i = _n((m) => m.recording),
    c = Re.getState(),
    s = () => {
      (a.forEach((m) => c.update(m.id, { arm: !1 })), hr());
    },
    p = () => {
      (a.forEach((m) => c.update(m.id, { mute: !1, solo: !1 })), hr());
    };
  return u.jsxs(wd, {
    label: "Édition",
    children: [
      u.jsx(kd, {}),
      u.jsxs("div", {
        style: wt,
        children: [
          u.jsx(Fe, { onClick: s, disabled: i, children: "Tout désarmer" }),
          u.jsx(Fe, { onClick: p, children: "Réactiver toutes les pistes" }),
        ],
      }),
      u.jsxs("div", {
        style: wt,
        children: [
          u.jsx(Fe, {
            primary: !0,
            disabled: Dt(),
            onClick: () => Vr({ type: "export" }),
            children: "Exporter en WAV",
          }),
          u.jsx(Fe, {
            disabled: Dt(),
            onClick: () => {
              (Yt(), Ly());
            },
            children: "Nouveau projet",
          }),
        ],
      }),
      u.jsx(Vy, {}),
      u.jsx("div", {
        style: wt,
        children: u.jsx(Fe, { onClick: hr, children: "Fermer" }),
      }),
    ],
  });
}
function Vy() {
  const a = _n((i) => i.saveState);
  return a
    ? u.jsx("div", {
        style: { ...Ha, color: a === "Sauvegardé" ? "#a1a1aa" : "#f87171" },
        children: a,
      })
    : null;
}
function Uy({ take: a }) {
  const i = _n((m) => m.previewId === a.id),
    [c, s] = re.useState(null),
    p = () => {
      (c !== null && vy(a.id, c), s(null));
    };
  return u.jsxs("div", {
    style: {
      marginTop: 10,
      padding: 8,
      borderRadius: 10,
      background: "#1c1d20",
      border: a.active ? "1px solid #1e90ff" : "1px solid rgba(255,255,255,.1)",
    },
    children: [
      c === null
        ? u.jsxs("div", {
            style: { display: "flex", justifyContent: "space-between", gap: 8 },
            children: [
              u.jsx("span", {
                style: { fontWeight: 600, overflowWrap: "anywhere" },
                children: a.name,
              }),
              u.jsxs("span", {
                style: { color: "#a1a1aa", fontSize: 12, textAlign: "right" },
                children: [
                  "à ",
                  ld(a.start),
                  " · ",
                  ld(a.duration),
                  a.shiftMs ? ` · ${mg(a.shiftMs)}` : "",
                ],
              }),
            ],
          })
        : u.jsxs("form", {
            style: { display: "flex", gap: 8 },
            onSubmit: (m) => {
              (m.preventDefault(), p());
            },
            children: [
              u.jsx("input", {
                autoFocus: !0,
                "aria-label": "Nom de la prise",
                value: c,
                maxLength: 40,
                onChange: (m) => s(m.target.value),
                style: {
                  flex: 1,
                  minWidth: 0,
                  minHeight: 44,
                  fontSize: 16,
                  padding: "0 8px",
                  borderRadius: 8,
                  background: "#0b0c0e",
                },
              }),
              u.jsx("button", {
                type: "submit",
                style: {
                  minWidth: 56,
                  minHeight: 44,
                  borderRadius: 8,
                  fontWeight: 600,
                  background: "#1668d9",
                },
                children: "OK",
              }),
            ],
          }),
      u.jsxs("div", {
        style: { ...wt, marginTop: 8 },
        children: [
          u.jsx(Fe, {
            onClick: () => Sy(a.id),
            children: i ? "■ Stop" : "▶ Écouter",
          }),
          u.jsx(Fe, {
            primary: a.active,
            disabled: a.active,
            onClick: () => xy(a.id),
            children: a.active ? "✓ Active" : "Choisir",
          }),
        ],
      }),
      u.jsxs("div", {
        style: { ...wt, marginTop: 8 },
        children: [
          u.jsx(Fe, {
            onClick: () => {
              (Yt(), Vr({ type: "shift", track: a.track, takeId: a.id }));
            },
            children: "Calage",
          }),
          u.jsx(Fe, { onClick: () => s(a.name), children: "Renommer" }),
          u.jsx(Fe, { onClick: () => yy(a.id), children: "Supprimer" }),
        ],
      }),
    ],
  });
}
function qy({ track: a, takeId: i }) {
  const c = _n((h) => h.tracks.find((x) => x.id === a)?.name ?? a),
    s = re.useRef(new Set()),
    p = In(i) ? i : [...s.current].find((h) => In(h));
  (p === void 0 && s.current.size ? [] : by(a, p ?? 0)).forEach((h) =>
    s.current.add(h.id),
  );
  const m = [...s.current]
      .map(In)
      .filter((h) => !!h)
      .sort((h, x) => h.number - x.number),
    f = (h) => {
      (hr(), Re.getState().importFile(h));
    };
  return u.jsxs(wd, {
    label: a === "instr" ? c : `Prises · ${c}`,
    children: [
      a === "instr"
        ? u.jsxs(u.Fragment, {
            children: [
              u.jsx("div", {
                style: Ha,
                children: $c()
                  ? `Beat importé · ${ld($c())}`
                  : "Aucun beat importé.",
              }),
              u.jsxs("div", {
                style: wt,
                children: [
                  u.jsx(Fe, {
                    onClick: () => f("instr"),
                    children: "Importer un beat",
                  }),
                  $c() > 0 &&
                    u.jsx(Fe, { onClick: ky, children: "Retirer le beat" }),
                ],
              }),
            ],
          })
        : u.jsxs(u.Fragment, {
            children: [
              m.map((h) => u.jsx(Uy, { take: h }, h.id)),
              !m.length &&
                u.jsx("div", {
                  style: Ha,
                  children: "Aucune prise sur cette piste.",
                }),
              a === "lead" &&
                u.jsx("div", {
                  style: wt,
                  children: u.jsx(Fe, {
                    onClick: () => f("lead"),
                    children: "Importer une voix",
                  }),
                }),
            ],
          }),
      u.jsx(kd, {}),
      u.jsxs("div", {
        style: wt,
        children: [
          u.jsx(Fe, {
            onClick: () => Vr({ type: "edit" }),
            children: "Projet / Export",
          }),
          u.jsx(Fe, { onClick: hr, children: "Fermer" }),
        ],
      }),
    ],
  });
}
function Wy({ track: a, takeId: i }) {
  const c = In(i),
    s = () => Vr({ type: "clip", track: a, takeId: i });
  if (!c) return null;
  const p = (m) => wy(i, m);
  return u.jsx("div", {
    style: sl,
    onClick: hr,
    children: u.jsxs(hg, {
      title: `Calage · ${c.name}`,
      value: c.shiftMs,
      unit: "ms",
      min: -500,
      max: 500,
      steps: [1, 10],
      onChange: p,
      children: [
        u.jsxs("div", {
          style: Ha,
          children: [
            "Voix en retard : valeur négative. En avance : positive. Effet à la lecture suivante.",
            c.recorded &&
              ts() !== 0 &&
              ` Le réglage général (${mg(ts())}) s'ajoute.`,
          ],
        }),
        u.jsx(kd, {}),
        u.jsxs("div", {
          style: wt,
          children: [
            u.jsx(Fe, { onClick: () => p(0), children: "Remettre à 0" }),
            u.jsx(Fe, { primary: !0, onClick: s, children: "OK" }),
          ],
        }),
      ],
    }),
  });
}
function Xy() {
  const [a, i] = re.useState(0),
    [c, s] = re.useState(null),
    [p, m] = re.useState("");
  re.useEffect(() => {
    let x = !1;
    const b = setTimeout(async () => {
      Ry();
      const S = Ty();
      if (S.seconds <= 0)
        return m("Rien à exporter : importez un beat ou enregistrez une voix.");
      try {
        const C = await Fy(S.tracks, S.gains, S.seconds, (V) => !x && i(V)),
          E = new Date()
            .toLocaleString("sv-SE")
            .slice(0, 16)
            .replace(" ", "-")
            .replace(":", "h");
        x || s(new File([C], `2SI-Studio-mix-${E}.wav`, { type: "audio/wav" }));
      } catch {
        x ||
          m(
            "L'export a échoué (mémoire insuffisante ?). Fermez d'autres applications et réessayez.",
          );
      }
    }, 0);
    return () => {
      ((x = !0), clearTimeout(b));
    };
  }, []);
  const f = (x) => {
      const b = URL.createObjectURL(x),
        S = document.createElement("a");
      ((S.href = b),
        (S.download = x.name),
        document.body.appendChild(S),
        S.click(),
        S.remove(),
        setTimeout(() => URL.revokeObjectURL(b), 6e4));
    },
    h = () => {
      c &&
        (navigator.share && navigator.canShare?.({ files: [c] })
          ? navigator
              .share({ files: [c] })
              .catch((x) => x?.name !== "AbortError" && f(c))
          : f(c));
    };
  return u.jsxs(wd, {
    label: "Exporter le mix (WAV)",
    children: [
      p
        ? u.jsx("div", { style: { marginTop: 8 }, children: p })
        : u.jsxs(u.Fragment, {
            children: [
              u.jsx("div", {
                style: {
                  marginTop: 10,
                  height: 8,
                  borderRadius: 4,
                  background: "#0b0c0e",
                  overflow: "hidden",
                },
                children: u.jsx("div", {
                  style: {
                    height: "100%",
                    width: `${(c ? 1 : a) * 100}%`,
                    background: "#1e90ff",
                  },
                }),
              }),
              u.jsx("div", {
                style: Ha,
                role: "status",
                children: c
                  ? `${c.name} · ${(c.size / 1e6).toFixed(1)} Mo`
                  : `Mixage en cours… ${Math.round(a * 100)} %`,
              }),
            ],
          }),
      u.jsxs("div", {
        style: wt,
        children: [
          u.jsx(Fe, { onClick: hr, children: "Fermer" }),
          c &&
            u.jsx(Fe, {
              primary: !0,
              onClick: h,
              children: "Partager / Enregistrer",
            }),
        ],
      }),
    ],
  });
}
function Gy({ sheet: a }) {
  return (
    _n((i) => i.rev),
    _n((i) => i.restoring)
      ? u.jsx("div", {
          style: sl,
          children: u.jsx("div", {
            style: pl,
            role: "status",
            children: "Chargement du projet…",
          }),
        })
      : a
        ? a.type === "edit"
          ? u.jsx(Hy, {})
          : a.type === "export"
            ? u.jsx(Xy, {})
            : a.type === "shift"
              ? u.jsx(Wy, { ...a })
              : u.jsx(
                  qy,
                  { track: a.track, takeId: a.takeId },
                  `${a.track}-${a.takeId}`,
                )
        : null
  );
}
function Ky() {
  const a = _n((m) => m.saveState),
    i = _n((m) => m.saveStamp),
    [c, s] = re.useState(!1),
    p = a === "Sauvegardé";
  return (
    re.useEffect(() => {
      if (!i || (s(!0), !p)) return;
      const m = setTimeout(() => s(!1), 1500);
      return () => clearTimeout(m);
    }, [i, p]),
    c
      ? u.jsx("div", {
          role: "status",
          style: {
            position: "fixed",
            right: "calc(6px + env(safe-area-inset-right))",
            bottom: "calc(6px + env(safe-area-inset-bottom))",
            zIndex: 110,
            pointerEvents: "none",
            padding: "2px 8px",
            borderRadius: 6,
            fontSize: 11,
            border: "1px solid rgba(255,255,255,.15)",
            background: "#2b2c31",
            color: p ? "#d4d4d8" : "#f87171",
          },
          children: a,
        })
      : null
  );
}
function Qy() {
  const [a, i] = re.useState(ts),
    c = (s) => {
      ($y(s), i(ts()));
    };
  return u.jsxs(hg, {
    title: "Décalage de la voix",
    value: a,
    unit: "ms",
    min: -500,
    max: 500,
    steps: [5, 25],
    onChange: c,
    children: [
      u.jsx("div", {
        style: { marginTop: 8, fontSize: 12, color: "#a1a1aa" },
        children:
          "Voix en retard sur le beat : choisissez une valeur négative. En avance : positive.",
      }),
      u.jsxs("div", {
        style: wt,
        children: [
          u.jsx(Fe, { onClick: () => c(0), children: "Remettre à 0" }),
          u.jsx(Fe, { primary: !0, onClick: cd, children: "OK" }),
        ],
      }),
    ],
  });
}
function Yy() {
  const {
    panel: a,
    dialog: i,
    sheet: c,
  } = re.useSyncExternalStore(_0.subscribe, _0.get);
  return i
    ? u.jsx("div", {
        style: sl,
        children: u.jsxs("div", {
          style: pl,
          role: "alertdialog",
          "aria-label": i.title,
          children: [
            u.jsx("div", {
              style: { fontWeight: 700, marginBottom: 6 },
              children: i.title,
            }),
            u.jsx("div", { children: i.message }),
            u.jsxs("div", {
              style: wt,
              children: [
                u.jsx(Fe, { onClick: F0, children: i.cancel }),
                i.confirm &&
                  u.jsx(Fe, {
                    primary: !0,
                    onClick: () => {
                      (F0(), i.onConfirm?.());
                    },
                    children: i.confirm,
                  }),
              ],
            }),
          ],
        }),
      })
    : a
      ? u.jsx("div", {
          style: sl,
          onClick: cd,
          children:
            a === "bpm"
              ? u.jsx(je.ui.TempoPanel, {})
              : a.startsWith("marker:")
                ? u.jsx(je.ui.MarkerPanel, { id: Number(a.slice(7)) }, a)
                : u.jsx(Qy, {}),
        })
      : u.jsx(Gy, { sheet: c });
}
function Jy() {
  return u.jsxs(u.Fragment, {
    children: [u.jsx(Yy, {}), u.jsx(Ky, {}), u.jsx(je.ui.Countdown, {})],
  });
}
function Zy() {
  return u.jsxs(u.Fragment, { children: [u.jsx(Yv, {}), u.jsx(Jy, {})] });
}
const gg = document.createElement("style");
gg.textContent = ux;
document.head.appendChild(gg);
sx.createRoot(document.getElementById("root")).render(
  u.jsx(re.StrictMode, { children: u.jsx(Zy, {}) }),
);
