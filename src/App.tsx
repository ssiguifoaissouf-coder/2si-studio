import { useEffect, useState } from "react";
// @ts-ignore
import { useStudio } from "./studio/store.js";
// @ts-ignore
import { useStudioEngine } from "./studio/audio.js";
// @ts-ignore
import { uiScale } from "./components/ui.jsx";
// @ts-ignore
import { TransportBar } from "./components/TransportBar.jsx";
// @ts-ignore
import { RecordView } from "./components/RecordView.jsx";
// @ts-ignore
import { MixView } from "./components/mix/MixView.jsx";

/** Surface de travail fixe, mise à l'échelle de la fenêtre. */
const WIDTH = 2048;
const HEIGHT = 1152;

export default function App() {
  const mode = useStudio((s: any) => s.mode);
  const toast = useStudio((s: any) => s.toast);
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useStudioEngine();

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scale = Math.min(size.w / WIDTH, size.h / HEIGHT);
  uiScale.current = scale;

  return (
    <div className="fixed inset-0 overflow-hidden bg-black">
      <main
        className="absolute select-none overflow-hidden bg-[#17181b] text-zinc-100"
        style={{
          width: WIDTH,
          height: HEIGHT,
          transformOrigin: "0 0",
          transform: `translate(${(size.w - WIDTH * scale) / 2}px, ${(size.h - HEIGHT * scale) / 2}px) scale(${scale})`,
        }}
      >
        <TransportBar />
        <div hidden={mode !== "rec"}>
          <RecordView />
        </div>
        <div hidden={mode !== "mix"}>
          <MixView />
        </div>
        {toast && (
          <div role="status" className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl">
            {toast}
          </div>
        )}
      </main>
    </div>
  );
}
