import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.tsx";
import { initScrollEngine } from "./core/TickerBridge";

// Dark (the brand look) unless the visitor picked light before.
const savedTheme = localStorage.getItem("ssr-theme");
document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark";
if (savedTheme === "light") {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#f5f5f7");
}

// Smooth scrolling starts before React renders so the preloader can pause it.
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
