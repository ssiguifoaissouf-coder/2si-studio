import { box } from "../ui.jsx";
import { ModeSwitch } from "../TransportBar.jsx";
import { Timeline } from "../Timeline.jsx";
import { Console } from "./Console.jsx";
import { LeftColumn } from "./LeftColumn.jsx";
import { PluginLibrary } from "./PluginLibrary.jsx";

export function MixView() {
  return (
    <>
      <div style={box(268, 108, 1392, 573)} className="rounded-lg border border-white/10 bg-[#1f2024]" />
      <ModeSwitch x={272} y={109} w={362} />
      <Timeline />
      <LeftColumn />
      <PluginLibrary />
      <Console />
    </>
  );
}
