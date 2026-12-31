import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import studioCss from "./studio/studio.css?raw";
import App from "./App";

// Feuille de style d'origine, injectée telle quelle (comme dans la version Bloc 1).
const style = document.createElement("style");
style.textContent = studioCss;
document.head.appendChild(style);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
