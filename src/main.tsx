import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/site.css";
import App from "./App.tsx";
import { initScrollEngine } from "./core/TickerBridge";

// Both tones are dark shades; useMotion switches between them as sections take the screen.
document.body.dataset.tone = "light";
localStorage.removeItem("ssr-theme");

// Smooth scrolling starts before React renders so the loader can pause it.
initScrollEngine();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Offline support + installability. Only in production builds so dev HMR isn't cached.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // The site works fine without it
    });
  });
}
