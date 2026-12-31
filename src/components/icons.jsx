import { createElement } from "react";

export const makeIcon = (i, o) =>
  function ({ size: h = 24, strokeWidth: r = 2, className: m = void 0, ...b }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={h}
        height={h}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={r}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={["lucide", `lucide-${i}`, m].filter(Boolean).join(" ")}
        {...b}
      >
        {o.map(([d, v], j) =>
          createElement(d, {
            key: j,
            ...v,
          }),
        )}
      </svg>
    );
  };

export const AudioLinesIcon = makeIcon("audio-lines", [
  [
    "path",
    {
      d: "M2 10v3",
    },
  ],
  [
    "path",
    {
      d: "M6 6v11",
    },
  ],
  [
    "path",
    {
      d: "M10 3v18",
    },
  ],
  [
    "path",
    {
      d: "M14 8v7",
    },
  ],
  [
    "path",
    {
      d: "M18 5v13",
    },
  ],
  [
    "path",
    {
      d: "M22 10v3",
    },
  ],
]);

export const BlendIcon = makeIcon("blend", [
  [
    "circle",
    {
      cx: "15",
      cy: "9",
      r: "7",
    },
  ],
  [
    "circle",
    {
      cx: "9",
      cy: "15",
      r: "7",
    },
  ],
]);

export const CableIcon = makeIcon("cable", [
  [
    "path",
    {
      d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z",
    },
  ],
  [
    "path",
    {
      d: "M17 21v-2",
    },
  ],
  [
    "path",
    {
      d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10",
    },
  ],
  [
    "path",
    {
      d: "M21 21v-2",
    },
  ],
  [
    "path",
    {
      d: "M3 5V3",
    },
  ],
  [
    "path",
    {
      d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z",
    },
  ],
  [
    "path",
    {
      d: "M7 5V3",
    },
  ],
]);

export const ChartIcon = makeIcon("chart-column", [
  [
    "path",
    {
      d: "M3 3v16a2 2 0 0 0 2 2h16",
    },
  ],
  [
    "path",
    {
      d: "M18 17V9",
    },
  ],
  [
    "path",
    {
      d: "M13 17V5",
    },
  ],
  [
    "path",
    {
      d: "M8 17v-3",
    },
  ],
]);

export const ChevronDownIcon = makeIcon("chevron-down", [
  [
    "path",
    {
      d: "m6 9 6 6 6-6",
    },
  ],
]);

export const ChevronRightIcon = makeIcon("chevron-right", [
  [
    "path",
    {
      d: "m9 18 6-6-6-6",
    },
  ],
]);

export const CircleIcon = makeIcon("circle", [
  [
    "circle",
    {
      cx: "12",
      cy: "12",
      r: "10",
    },
  ],
]);

export const PasteIcon = makeIcon("clipboard-paste", [
  [
    "path",
    {
      d: "M12 14h8",
    },
  ],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v2.37",
    },
  ],
  [
    "path",
    {
      d: "m17 17 3-3-3-3",
    },
  ],
  [
    "path",
    {
      d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37",
    },
  ],
  [
    "rect",
    {
      x: "8",
      y: "2",
      width: "8",
      height: "4",
      rx: "1",
    },
  ],
]);

export const CropIcon = makeIcon("crop", [
  [
    "path",
    {
      d: "M6 2v14a2 2 0 0 0 2 2h14",
    },
  ],
  [
    "path",
    {
      d: "M18 22V8a2 2 0 0 0-2-2H2",
    },
  ],
]);

export const DiamondIcon = makeIcon("diamond", [
  [
    "path",
    {
      d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z",
    },
  ],
]);

export const NoteIcon = makeIcon("eighth-note", [
  [
    "path",
    {
      d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18",
    },
  ],
  [
    "circle",
    {
      cx: "9",
      cy: "18",
      r: "4",
    },
  ],
]);

export const EraserIcon = makeIcon("eraser", [
  [
    "path",
    {
      d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
    },
  ],
  [
    "path",
    {
      d: "m5.082 11.09 8.828 8.828",
    },
  ],
]);

export const HeadphonesIcon = makeIcon("headphones", [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
    },
  ],
]);

export const LinkIcon = makeIcon("link-horizontal", [
  [
    "path",
    {
      d: "M9 17H7A5 5 0 0 1 7 7h2",
    },
  ],
  [
    "path",
    {
      d: "M15 7h2a5 5 0 1 1 0 10h-2",
    },
  ],
  [
    "line",
    {
      x1: "8",
      x2: "16",
      y1: "12",
      y2: "12",
    },
  ],
]);

export const LockIcon = makeIcon("lock", [
  [
    "rect",
    {
      width: "18",
      height: "11",
      x: "3",
      y: "11",
      rx: "2",
      ry: "2",
    },
  ],
  [
    "path",
    {
      d: "M7 11V7a5 5 0 0 1 10 0v4",
    },
  ],
]);

export const MaximizeIcon = makeIcon("maximize-2", [
  [
    "path",
    {
      d: "M15 3h6v6",
    },
  ],
  [
    "path",
    {
      d: "m21 3-7 7",
    },
  ],
  [
    "path",
    {
      d: "m3 21 7-7",
    },
  ],
  [
    "path",
    {
      d: "M9 21H3v-6",
    },
  ],
]);

export const MicIcon = makeIcon("mic", [
  [
    "path",
    {
      d: "M12 19v3",
    },
  ],
  [
    "path",
    {
      d: "M19 10v2a7 7 0 0 1-14 0v-2",
    },
  ],
  [
    "rect",
    {
      x: "9",
      y: "2",
      width: "6",
      height: "13",
      rx: "3",
    },
  ],
]);

export const PointerIcon = makeIcon("mouse-pointer-2", [
  [
    "path",
    {
      d: "M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",
    },
  ],
]);

export const PanelTopIcon = makeIcon("panel-top", [
  [
    "rect",
    {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
    },
  ],
  [
    "path",
    {
      d: "M3 9h18",
    },
  ],
]);

export const PauseIcon = makeIcon("pause", [
  [
    "rect",
    {
      x: "14",
      y: "3",
      width: "5",
      height: "18",
      rx: "1",
    },
  ],
  [
    "rect",
    {
      x: "5",
      y: "3",
      width: "5",
      height: "18",
      rx: "1",
    },
  ],
]);

export const PinIcon = makeIcon("pin", [
  [
    "path",
    {
      d: "M12 17v5",
    },
  ],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
    },
  ],
]);

export const PlayIcon = makeIcon("play", [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
    },
  ],
]);

export const PlusIcon = makeIcon("plus", [
  [
    "path",
    {
      d: "M5 12h14",
    },
  ],
  [
    "path",
    {
      d: "M12 5v14",
    },
  ],
]);

export const RefreshIcon = makeIcon("refresh-cw", [
  [
    "path",
    {
      d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
    },
  ],
  [
    "path",
    {
      d: "M21 3v5h-5",
    },
  ],
  [
    "path",
    {
      d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
    },
  ],
  [
    "path",
    {
      d: "M8 16H3v5",
    },
  ],
]);

export const RepeatIcon = makeIcon("repeat", [
  [
    "path",
    {
      d: "m17 2 4 4-4 4",
    },
  ],
  [
    "path",
    {
      d: "M3 11v-1a4 4 0 0 1 4-4h14",
    },
  ],
  [
    "path",
    {
      d: "m7 22-4-4 4-4",
    },
  ],
  [
    "path",
    {
      d: "M21 13v1a4 4 0 0 1-4 4H3",
    },
  ],
]);

export const RewindIcon = makeIcon("rewind", [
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
]);

export const ScanLineIcon = makeIcon("scan-line", [
  [
    "path",
    {
      d: "M3 7V5a2 2 0 0 1 2-2h2",
    },
  ],
  [
    "path",
    {
      d: "M17 3h2a2 2 0 0 1 2 2v2",
    },
  ],
  [
    "path",
    {
      d: "M21 17v2a2 2 0 0 1-2 2h-2",
    },
  ],
  [
    "path",
    {
      d: "M7 21H5a2 2 0 0 1-2-2v-2",
    },
  ],
  [
    "path",
    {
      d: "M7 12h10",
    },
  ],
]);

export const ScissorsIcon = makeIcon("scissors", [
  [
    "circle",
    {
      cx: "6",
      cy: "6",
      r: "3",
    },
  ],
  [
    "path",
    {
      d: "M8.12 8.12 12 12",
    },
  ],
  [
    "path",
    {
      d: "M20 4 8.12 15.88",
    },
  ],
  [
    "circle",
    {
      cx: "6",
      cy: "18",
      r: "3",
    },
  ],
  [
    "path",
    {
      d: "M14.8 14.8 20 20",
    },
  ],
]);

export const SearchIcon = makeIcon("search", [
  [
    "path",
    {
      d: "m21 21-4.34-4.34",
    },
  ],
  [
    "circle",
    {
      cx: "11",
      cy: "11",
      r: "8",
    },
  ],
]);

export const SlidersIcon = makeIcon("sliders-horizontal", [
  [
    "path",
    {
      d: "M10 5H3",
    },
  ],
  [
    "path",
    {
      d: "M12 19H3",
    },
  ],
  [
    "path",
    {
      d: "M14 3v4",
    },
  ],
  [
    "path",
    {
      d: "M16 17v4",
    },
  ],
  [
    "path",
    {
      d: "M21 12h-9",
    },
  ],
  [
    "path",
    {
      d: "M21 19h-5",
    },
  ],
  [
    "path",
    {
      d: "M21 5h-7",
    },
  ],
  [
    "path",
    {
      d: "M8 10v4",
    },
  ],
  [
    "path",
    {
      d: "M8 12H3",
    },
  ],
]);

export const SlidersVerticalIcon = makeIcon("sliders-vertical", [
  [
    "path",
    {
      d: "M10 8h4",
    },
  ],
  [
    "path",
    {
      d: "M12 21v-9",
    },
  ],
  [
    "path",
    {
      d: "M12 8V3",
    },
  ],
  [
    "path",
    {
      d: "M17 16h4",
    },
  ],
  [
    "path",
    {
      d: "M19 12V3",
    },
  ],
  [
    "path",
    {
      d: "M19 21v-5",
    },
  ],
  [
    "path",
    {
      d: "M3 14h4",
    },
  ],
  [
    "path",
    {
      d: "M5 10V3",
    },
  ],
  [
    "path",
    {
      d: "M5 21v-7",
    },
  ],
]);

export const SplitIcon = makeIcon("split", [
  [
    "path",
    {
      d: "M16 3h5v5",
    },
  ],
  [
    "path",
    {
      d: "M8 3H3v5",
    },
  ],
  [
    "path",
    {
      d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3",
    },
  ],
  [
    "path",
    {
      d: "m15 9 6-6",
    },
  ],
]);

export const SquareIcon = makeIcon("square", [
  [
    "rect",
    {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
    },
  ],
]);

export const TriangleIcon = makeIcon("triangle", [
  [
    "path",
    {
      d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
    },
  ],
]);

export const VolumeIcon = makeIcon("volume-2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
    },
  ],
  [
    "path",
    {
      d: "M16 9a5 5 0 0 1 0 6",
    },
  ],
  [
    "path",
    {
      d: "M19.364 18.364a9 9 0 0 0 0-12.728",
    },
  ],
]);

export const VolumeOffIcon = makeIcon("volume-x", [
  [
    "path",
    {
      d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
    },
  ],
  [
    "path",
    {
      d: "m16.5 14.5 5-5",
    },
  ],
  [
    "path",
    {
      d: "m16.5 9.5 5 5",
    },
  ],
]);

export const WavesIcon = makeIcon("waves-horizontal", [
  [
    "path",
    {
      d: "M2 12q2.5 2 5 0t5 0 5 0 5 0",
    },
  ],
  [
    "path",
    {
      d: "M2 19q2.5 2 5 0t5 0 5 0 5 0",
    },
  ],
  [
    "path",
    {
      d: "M2 5q2.5 2 5 0t5 0 5 0 5 0",
    },
  ],
]);

export const Y2 = makeIcon("x", [
  [
    "path",
    {
      d: "M18 6 6 18",
    },
  ],
  [
    "path",
    {
      d: "m6 6 12 12",
    },
  ],
]);
