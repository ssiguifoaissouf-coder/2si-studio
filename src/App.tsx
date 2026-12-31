import { StudioScreen } from "./studio/ui";
import "./studio/controller";
import Overlays from "./studio/Overlays";

export default function App() {
  return (
    <>
      <StudioScreen />
      <Overlays />
    </>
  );
}
