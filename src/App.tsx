import { useCallback, useState } from "react";
import { useScrollAnimations } from "./hooks/useScrollAnimations";
import { useInteractions } from "./hooks/useInteractions";
import { ScrollTop } from "./components/ScrollTop";
import { CursorRing } from "./components/CursorRing";
import { Preloader } from "./components/Preloader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/sections/Hero";
import { Stats } from "./components/sections/Stats";
import { Highlights } from "./components/sections/Highlights";
import { About } from "./components/sections/About";
import { Milestones } from "./components/sections/Milestones";
import { Ventures } from "./components/sections/Ventures";
import { Journey } from "./components/sections/Journey";
import { Moments } from "./components/sections/Moments";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { Recognition } from "./components/sections/Recognition";
import { Contact } from "./components/sections/Contact";
import { CtaBand } from "./components/sections/CtaBand";
import { Footer } from "./components/sections/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  const onLoaded = useCallback(() => setReady(true), []);
  useScrollAnimations(ready);
  useInteractions(ready);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={onLoaded} />
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="cursor-glow" aria-hidden="true" />
      <CursorRing />
      <div id="app">
        <Nav />
        <main id="main">
          <Hero ready={ready} />
          <Highlights />
          <Stats />
          <About />
          <Milestones ready={ready} />
          <Ventures />
          <Journey ready={ready} />
          <Moments ready={ready} />
          <Projects />
          <Skills />
          <Recognition />
          <CtaBand ready={ready} />
          <Contact />
        </main>
        <Footer />
        <ScrollTop />
      </div>
    </>
  );
}
