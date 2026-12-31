import { regionBadges, regionParams, velocityGain } from "../studio/mixing.js";
import { useState, useEffect, useRef } from "react";
import { BAR_PX, ln, sf } from "../studio/data.js";
import { useStudioPick } from "../studio/store.js";
import {
  BlendIcon,
  CropIcon,
  DiamondIcon,
  EraserIcon,
  LinkIcon,
  PasteIcon,
  PointerIcon,
  ScissorsIcon,
  SlidersVerticalIcon,
  SplitIcon,
  WavesIcon,
} from "./icons.jsx";
import { Menu, Panel, Select, box } from "./ui.jsx";

export const D0 = 183;

export const Ke = 1427;

export const tn = 225;

export const uu = Ke - 50;

export const en = 50;

export const Ti = 249;

export const fu = 760;

export const an = Ke / (fu - 1);

export function J2(i) {
  let o = i * 9301 + 49297;
  const h = () => (o = (o * 9301 + 49297) % 233280) / 233280;
  return Array.from(
    {
      length: fu,
    },
    (r, m) => {
      const b = 0.45 + 0.4 * Math.abs(Math.sin(m / 9 + i)) + 0.15 * Math.sin(m / 3.3);
      return Math.min(1, Math.max(0.04, b * (0.25 + h() * 0.85))) * 48;
    },
  );
}

export const $2 = (i) => ({
  samples: J2(i),
  splits: [],
  fades: [],
  crop: null,
});

export const R0 = (i) => Math.max(0, Math.min(fu - 1, Math.round(i / an)));

export function U0(i, o) {
  return i.reduce((h, r) => {
    if (o < r.from || o > r.to) return h;
    const m = (o - r.from) / (r.to - r.from);
    return h * (r.type === "in" ? m : 1 - m);
  }, 1);
}

export function H0(i) {
  const o = [];
  let h = -1;
  for (let r = 0; r <= i.length; r++)
    i[r] === 0 && h < 0
      ? (h = r)
      : i[r] !== 0 && h >= 0 && (o.push([h * an, Math.min(Ke, r * an)]), (h = -1));
  return o;
}

export const B0 = (i) => `${((i / tn) * sf).toFixed(2).replace(".", ",")} s`;

export function WaveEditor() {
  const i = useStudioPick("tracks", "selectedTrack", "selectedRegion", "head", "notify", "regions"),
    [o, h] = useState("Sélection"),
    [r, m] = useState("Piste"),
    [b, d] = useState([479, 826]),
    [v, j] = useState({}),
    [y, E] = useState({}),
    [A, G] = useState(null),
    [k, ae] = useState("Intelligent"),
    [ie, je] = useState("Zoom"),
    [$, He] = useState(en),
    [fe, Xe] = useState([479, 826]),
    $e = useRef(null),
    Be = useRef(null),
    W = i.selectedTrack,
    qe = i.tracks.find((U) => U.id === W),
    st = i.tracks.indexOf(qe) * 7 + 2,
    F = v[W] ?? $2(st),
    w = y[W],
    Ee = w ?? (W === "lead" ? "#4aa8ff" : qe.wave),
    Le = r === "Région",
    we = Le ? Math.min(8, Math.max(1, (uu * 0.86) / (fe[1] - fe[0]))) : ie === "×2" ? 2 : ie === "×4" ? 4 : 1,
    ut = Ke * we - uu,
    O = (U) => Math.max(Math.min(en, ut), Math.min(ut, U)),
    B = O(Le ? ((fe[0] + fe[1]) / 2) * we - uu / 2 : $),
    Q = (U) => U * we,
    ye = (((689 + (i.head - ln) * (tn / BAR_PX)) % Ke) + Ke) % Ke;
  useEffect(() => m("Piste"), [W]);
  const he = (U) => {
      const Y = U === "×2" ? 2 : U === "×4" ? 4 : 1,
        P = (b[0] + b[1]) / 2;
      (m("Piste"), je(U), He(Y === 1 ? en : P * Y - uu / 2));
    },
    x = (U) =>
      j((Y) => ({
        ...Y,
        [W]: U,
      })),
    R = () => {
      (j((U) => {
        const Y = {
          ...U,
        };
        return (delete Y[W], Y);
      }),
        i.notify("Modifications effacées"));
    },
    q = (U) => {
      if ((h(U), U === "Sélection")) return;
      const [Y, P] = b,
        Ce = P - Y < 4,
        ft = R0(Y),
        Zl = R0(P);
      if (U === "Coller") {
        if (!A) return i.notify("Presse-papiers vide");
        const ge = [...F.samples];
        A.forEach((dt, on) => {
          ft + on < fu && (ge[ft + on] = dt);
        });
        const Pe = Math.min(Ke, Y + A.length * an);
        return (
          x({
            ...F,
            samples: ge,
            fades: F.fades.filter((dt) => dt.to <= Y || dt.from >= Pe),
          }),
          d([Y, Pe]),
          i.notify(`Collé (${B0(Pe - Y)})`)
        );
      }
      if (U === "Scinder") {
        const ge = (Ce ? [Y] : [Y, P]).filter((Pe) => !F.splits.includes(Pe));
        return (
          x({
            ...F,
            splits: [...F.splits, ...ge].sort((Pe, dt) => Pe - dt),
          }),
          i.notify("Région scindée")
        );
      }
      if (Ce) return i.notify("Sélectionnez d'abord une zone de la forme d'onde");
      if (U === "Couper")
        (G(F.samples.slice(ft, Zl + 1).map((ge, Pe) => ge * U0(F.fades, (ft + Pe) * an))),
          x({
            ...F,
            samples: F.samples.map((ge, Pe) => (Pe >= ft && Pe <= Zl ? 0 : ge)),
          }),
          i.notify("Sélection coupée"));
      else if (U === "Fondre") {
        const ge = (dt) => dt.from === Y && dt.to === P;
        if (F.fades.some(ge))
          return (
            x({
              ...F,
              fades: F.fades.filter((dt) => !ge(dt)),
            }),
            i.notify("Fondu retiré")
          );
        const Pe = (Y + P) / 2 < Ke / 2 ? "in" : "out";
        (x({
          ...F,
          fades: [
            ...F.fades,
            {
              from: Y,
              to: P,
              type: Pe,
            },
          ],
        }),
          i.notify(Pe === "in" ? "Fondu d'entrée appliqué" : "Fondu de sortie appliqué"));
      } else if (U === "Rogner") {
        const ge = F.crop && F.crop[0] === Y && F.crop[1] === P;
        (x({
          ...F,
          crop: ge ? null : [Y, P],
        }),
          i.notify(ge ? "Rognage annulé" : "Région rognée"));
      }
    },
    X = (U) => {
      if (k === "Désactivé") return U;
      const Y = k === "Mesure" ? tn : tn / 4,
        P = Ti + Math.round((U - Ti) / Y) * Y;
      if (k !== "Intelligent") return Math.max(0, Math.min(Ke, P));
      const ft = [P, ye, ...F.splits, ...H0(F.samples).flat()].reduce((Zl, ge) =>
        Math.abs(ge - U) < Math.abs(Zl - U) ? ge : Zl,
      );
      return Math.abs(ft - U) * we <= 10 ? Math.max(0, Math.min(Ke, ft)) : U;
    },
    I = (U) => {
      const Y = U.currentTarget.getBoundingClientRect();
      return Math.max(0, Math.min(Ke, ((U.clientX - Y.left) / Y.width) * Ke));
    },
    ne = (U) => {
      U.currentTarget.setPointerCapture(U.pointerId);
      const Y = I(U);
      if (Math.abs(Y - b[0]) * we < 12) $e.current = "a";
      else if (Math.abs(Y - b[1]) * we < 12) $e.current = "b";
      else {
        const P = X(Y);
        (($e.current = P), d([P, P]));
      }
    },
    me = (U) => {
      const Y = $e.current;
      if (Y === null) return;
      const P = X(I(U));
      d(([Ce, ft]) =>
        Y === "a"
          ? [Math.min(P, ft), ft]
          : Y === "b"
            ? [Ce, Math.max(P, Ce)]
            : [Math.min(Y, P), Math.max(Y, P)],
      );
    },
    Ie = (U) => {
      const Y = I(U),
        P = [0, ...F.splits, Ke],
        Ce = P.findIndex((ft) => ft > Y);
      Ce > 0 && d([P[Ce - 1], P[Ce]]);
    },
    _e = F.samples.map((U, Y) => U * U0(F.fades, Y * an)),
    rp = regionParams(i.regions, W, qe.clip),
    vg = velocityGain(rp.velocity),
    Ql = [..._e.map((U, Y) => `${Y},${50 - U * vg}`), ..._e.map((U, Y) => `${Y},${50 + U * 0.85 * vg}`).reverse()].join(
      " ",
    ),
    un =
      k === "Temps" || (k !== "Désactivé" && we >= 2)
        ? Array.from(
            {
              length: 26,
            },
            (U, Y) => Ti + (Y - 4) * (tn / 4),
          ).filter((U) => U > 0 && U < Ke)
        : [],
    cn = 84 / we,
    Ft = ut > en ? ((B - en) / (ut - en)) * (100 - cn) : 0,
    sn = [
      ["Sélection", PointerIcon],
      ["Couper", ScissorsIcon],
      ["Coller", PasteIcon],
      ["Fondre", BlendIcon],
      ["Scinder", SplitIcon],
      ["Rogner", CropIcon],
    ],
    fn = [
      [190, 36, PointerIcon, "Sélection"],
      [238, 36, ScissorsIcon, "Couper"],
      [285, 30, EraserIcon, "Effacer les modifications"],
      [319, 32, WavesIcon, "Forme d'onde"],
      [357, 34, SlidersVerticalIcon, "Réglages"],
      [402, 36, LinkIcon, "Lier"],
      [447, 26, DiamondIcon, "Marqueur"],
    ],
    Vl = (U) => () =>
      E((Y) => {
        const P = {
          ...Y,
        };
        return (U ? (P[W] = U) : delete P[W], P);
      });
  return (
    <>
      <Panel x={12} y={731} w={1602} h={329} />
      <div style={box(25, 740, 600, 30)} className="flex items-center gap-3 text-[16px]">
        <Menu
          label="Édition"
          className="btn"
          items={[
            ["Annuler les modifications", R],
            ["Couper la sélection", () => q("Couper")],
            ["Coller", () => q("Coller")],
          ]}
        />
        <Menu
          label="Fonctions"
          className="btn"
          items={[["Fondu sur la sélection", () => q("Fondre")], ["Normaliser"], ["Inverser la phase"]]}
        />
        <Menu
          label="Présentation"
          className="btn"
          items={[
            ["Zoom ×1", () => he("Zoom")],
            ["Zoom ×2", () => he("×2")],
            ["Zoom ×4", () => he("×4")],
          ]}
        />
      </div>
      <div style={box(705, 741, 260, 28)} className="flex gap-1 text-[16px]">
        {["Piste", "Région"].map((U) => (
          <button
            key={U}
            aria-pressed={r === U}
            onClick={() => {
              if (U === "Région") {
                if (b[1] - b[0] < 4) return i.notify("Sélectionnez d'abord une région");
                Xe(b);
              }
              m(U);
            }}
            className={`w-[72px] rounded-md ${r === U ? "bg-[#1673f0]" : "hover:bg-white/10"}`}
          >
            {U}
          </button>
        ))}
        <Menu
          label="Couleur"
          className={`btn h-full ${w ? "!border-[#1673f0]" : ""}`}
          items={[
            ["Couleur de piste", Vl(null)],
            ["Turquoise", Vl("#2dd4bf")],
            ["Rose", Vl("#f472b6")],
            ["Orange", Vl("#fb923c")],
            ["Vert", Vl("#4ade80")],
          ]}
        />
      </div>
      {Le && (
        <div style={box(980, 745, 420, 22)} className="truncate text-[14px] text-sky-300">
          {i.selectedRegion?.name ?? qe.clip ?? qe.name}
          {" · mesure"} {(15 + (fe[0] - Ti) / tn).toFixed(2).replace(".", ",")}
          {" · durée"} {B0(fe[1] - fe[0])}
          {regionBadges(rp).map((b) => ` · ${b}`)}
        </div>
      )}
      <div style={box(1418, 741, 190, 28)} className="flex items-center gap-2 text-[16px]">
        {"Aimant : "}
        <Select
          label="Aimant"
          options={["Intelligent", "Mesure", "Temps", "Désactivé"]}
          value={k}
          onChange={ae}
          className="h-[28px] flex-1"
        />
      </div>
      <div style={box(14, 776, 160, 282)} className="border-r border-t border-white/10 pt-2">
        {sn.map(([U, Y]) => (
          <button
            key={U}
            onClick={() => q(U)}
            className={`mx-2 flex h-[34.5px] w-[142px] items-center gap-4 rounded-md px-2 text-[16px] ${o === U ? "bg-white/10" : "hover:bg-white/5"}`}
          >
            <Y size={20} /> {U}
          </button>
        ))}
      </div>
      <div style={box(D0, 780, Ke, 36)} className="border-y border-white/10 bg-[#26272b]" />
      {fn.map(([U, Y, P, Ce]) => (
        <button
          key={Ce}
          title={Ce}
          aria-label={Ce}
          style={box(U, 785, Y, 26)}
          onClick={() =>
            Ce === "Effacer les modifications"
              ? R()
              : Ce === "Couper" || Ce === "Sélection"
                ? q(Ce)
                : i.notify(`« ${Ce} » : pas encore disponible`)
          }
          className={`flex items-center justify-center rounded border border-white/10 ${o === Ce ? "bg-white/15" : "bg-[#1d1e22] hover:bg-white/10"}`}
        >
          <P size={17} />
        </button>
      ))}
      <div style={box(486, 785, 80, 26)}>
        <Select
          label="Zoom"
          options={["Zoom", "×2", "×4"]}
          value={ie}
          onChange={he}
          className="h-full w-full text-[15px]"
        />
      </div>
      <div style={box(D0, 817, 50, 224)} className="bg-[#232428] text-right text-[13px] text-zinc-400">
        {[
          ["0 dB", 26],
          ["-6", 70],
          ["0", 104],
          ["-6", 146],
          ["-∞", 186],
        ].map(([U, Y], P) => (
          <span
            key={P}
            className="absolute right-1"
            style={{
              top: Y,
            }}
          >
            {U}
          </span>
        ))}
      </div>
      <div
        style={box(233, 817, uu, 224)}
        className="overflow-hidden"
        onWheel={(U) => !Le && He(O(B + U.deltaX + U.deltaY))}
      >
        <div
          data-testid="wave"
          onPointerDown={ne}
          onPointerMove={me}
          onPointerUp={() => ($e.current = null)}
          onDoubleClick={Ie}
          className="absolute top-0 h-full cursor-crosshair touch-none"
          style={{
            left: -B,
            width: Q(Ke),
          }}
        >
          <div
            className="absolute inset-x-0 bottom-0 top-[32px] bg-[#0b3a7a]"
            style={
              w
                ? {
                    background: `color-mix(in srgb, ${w} 28%, #101216)`,
                  }
                : void 0
            }
          />
          <div className="absolute inset-x-0 bottom-1 top-[36px]">
            <svg viewBox={`0 0 ${fu - 1} 100`} preserveAspectRatio="none" className="h-full w-full">
              <polygon points={Ql} fill={Ee} />
            </svg>
          </div>
          {un.map((U) => (
            <div
              key={U}
              className="absolute bottom-0 top-[32px] border-l border-dashed border-white/10"
              style={{
                left: Q(U),
              }}
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((U) => (
            <div
              key={U}
              className="absolute inset-y-0 border-l border-white/20 pl-1 text-[15px]"
              style={{
                left: Q([249, 479, 704, 929, 1152, 1374][U]),
              }}
            >
              {15 + U}
            </div>
          ))}
          {H0(F.samples).map(([U, Y]) => (
            <div
              key={U}
              data-testid="silence"
              className="absolute bottom-0 top-[32px] flex items-center justify-center bg-[#10192b]"
              style={{
                left: Q(U),
                width: Q(Y - U),
              }}
            >
              <div className="h-px w-full bg-blue-300/60" />
            </div>
          ))}
          {F.fades.map((U) => (
            <svg
              key={`${U.from}-${U.to}`}
              data-testid="fade"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[32px] h-[calc(100%-32px)]"
              style={{
                left: Q(U.from),
                width: Q(U.to - U.from),
              }}
            >
              <polygon
                points={U.type === "in" ? "0,0 100,0 0,100" : "0,0 100,0 100,100"}
                fill="#1c1d20"
                opacity="0.75"
              />
              <line
                x1="0"
                y1={U.type === "in" ? 100 : 0}
                x2="100"
                y2={U.type === "in" ? 0 : 100}
                stroke="#fff"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          ))}
          {F.crop &&
            [
              [0, F.crop[0]],
              [F.crop[1], Ke],
            ].map(([U, Y], P) => (
              <div
                key={P}
                data-testid="crop"
                className="absolute bottom-0 top-[32px] bg-black/75"
                style={{
                  left: Q(U),
                  width: Q(Y - U),
                }}
              />
            ))}
          {Le &&
            [
              [0, fe[0]],
              [fe[1], Ke],
            ].map(([U, Y], P) => (
              <div
                key={P}
                className="pointer-events-none absolute bottom-0 top-[32px] bg-black/50"
                style={{
                  left: Q(U),
                  width: Q(Y - U),
                }}
              />
            ))}
          {F.splits.map((U) => (
            <div
              key={U}
              data-testid="split"
              className="absolute bottom-0 top-[32px] w-[2px] bg-yellow-300"
              style={{
                left: Q(U),
              }}
            />
          ))}
          <div
            className="pointer-events-none absolute bottom-[6px] top-[32px] border-2 border-white/80 bg-sky-200/25"
            style={{
              left: Q(b[0]),
              width: Q(b[1] - b[0]),
            }}
          >
            {[
              "-left-[5px] -top-[1px]",
              "-right-[5px] -top-[1px]",
              "-left-[5px] -bottom-[1px]",
              "-right-[5px] -bottom-[1px]",
            ].map((U) => (
              <span key={U} className={`absolute size-[9px] rounded-[2px] bg-white ${U}`} />
            ))}
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-white"
            style={{
              left: Q(ye),
            }}
          >
            <span
              className="absolute -left-[6px] top-0 h-[17px] w-[14px] bg-zinc-200"
              style={{
                clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)",
              }}
            />
          </div>
        </div>
      </div>
      <div style={box(226, 1044, 1375, 10)} className="rounded-full bg-[#2e2f33]">
        <div
          className="absolute h-full cursor-grab touch-none rounded-full bg-[#56575d]"
          style={{
            width: `${cn}%`,
            left: `${Ft}%`,
          }}
          onPointerDown={(U) => {
            (U.currentTarget.setPointerCapture(U.pointerId),
              (Be.current = {
                x: U.clientX,
                pan: B,
              }));
          }}
          onPointerMove={(U) => {
            const Y = Be.current,
              P = U.currentTarget.parentElement.getBoundingClientRect().width;
            Y && !Le && He(O(Y.pan + ((U.clientX - Y.x) / P) * Ke * we));
          }}
          onPointerUp={() => (Be.current = null)}
        />
      </div>
    </>
  );
}
