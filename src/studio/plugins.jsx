/** Plug-ins génériques de la bibliothèque (aucune marque). */
const line = (d, color = "#4aa8ff", width = 2.5) => <path d={d} fill="none" stroke={color} strokeWidth={width} />;
const bars = (heights, color) =>
  heights.map((h, k) => <rect key={k} x={7 + k * 10} y={60 - h} width="7" height={h} fill={color} opacity={0.55 + (k % 3) * 0.2} />);
const dial = (color) => (
  <>
    <circle cx="40" cy="32" r="20" fill="#3c3f46" stroke={color} strokeWidth="4" strokeDasharray="95 126" transform="rotate(135 40 32)" />
    {line("M40 32V15", "#fff", 3)}
  </>
);
const echoes = (color) =>
  [0, 1, 2, 3].map((k) => <circle key={k} cx={20 + k * 15} cy="32" r={15 - k * 3} fill={color} opacity={1 - k * 0.22} />);

export const CATEGORIES = [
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
];

const plugin = (name, cat, art) => ({ name, cat, art });

export const PLUGINS = [
  plugin("Compresseur", "Dynamique", dial("#4aa8ff")),
  plugin("Dé-esseur", "Dynamique", line("M5 32h12l4-8 4 18 5-26 5 30 5-22 5 14 4-9 5 3h21")),
  plugin("Limiteur", "Dynamique", line("M6 58L42 20H74", "#f59e0b")),
  plugin("Porte de bruit", "Dynamique", line("M6 56H30V16H58V56H74", "#4ade80")),
  plugin("Maximiseur", "Dynamique", bars([40, 48, 52, 52, 52, 48, 52], "#f59e0b")),
  plugin("Gain", "E/S", dial("#a3e635")),
  plugin("Module d'entrée/sortie", "E/S", line("M8 22H58l-9-9M72 42H22l9 9", "#9fd0ff", 3)),
  plugin("Chorus", "Modulation", <>{line("M5 28q9-18 18 0t18 0 18 0 16 0", "#c084fc")}{line("M5 40q9-18 18 0t18 0 18 0 16 0", "#f0abfc", 1.5)}</>),
  plugin("Flanger", "Modulation", line("M5 32q5-24 10 0t12 0 14 0 16 0 18 0", "#c084fc")),
  plugin("Correction tonale", "Modulation", line("M10 48H28V36H44V24H60V16H72", "#2a8cff", 4)),
  plugin("Réverbération", "Réverbération", bars([30, 46, 38, 52, 26, 40, 20], "#2a8cff")),
  plugin("Réverbération à plaque", "Réverbération", bars([52, 44, 37, 30, 23, 17, 12], "#22d3ee")),
  plugin("Delay écho", "Delay", echoes("#f472b6")),
  plugin("Delay stéréo", "Delay", echoes("#fb7185")),
  plugin("Saturation", "Distorsion", line("M6 56C30 56 30 12 48 12H74", "#fb923c", 3)),
  plugin("Distorsion", "Distorsion", line("M5 32L14 14H28L34 50H48L54 14H68L75 32", "#ef4444")),
  plugin("Égaliseur de canal", "Filtre", <>{line("M5 32H75M27 6V58M53 6V58", "#ffffff20", 1)}{line("M5 55C20 50 22 22 40 20S60 18 75 14", "#9fd0ff")}</>),
  plugin("Filtre passe-haut", "Filtre", line("M8 58C18 30 24 20 40 20H74", "#4ade80", 3)),
  plugin("Élargisseur stéréo", "Imagerie stéréo", line("M36 14L12 32l24 18M44 14l24 18-24 18", "#2dd4bf", 3)),
  plugin("Analyseur de spectre", "Utilitaires", bars([18, 34, 50, 42, 30, 22, 14], "#4ade80")),
  plugin("Accordeur", "Utilitaires", <>{line("M14 48A28 28 0 0 1 66 48", "#9fd0ff")}{line("M40 50L46 20", "#4ade80", 3)}</>),
  plugin("Instrument audio générique", "Unités audio", line("M12 16h56v32H12zM24 16v18M36 16v18M52 16v18", "#d4d4d8", 2)),
  plugin("Finalisation", "Unités audio", dial("#f472b6")),
];
