import { useCallback, useState } from "react";
import { useMotion } from "./site/useMotion";
import { Loader } from "./site/Loader";
import { Cursor } from "./site/Cursor";
import { Header } from "./site/Header";
import { Hero } from "./site/sections/Hero";
import { Band } from "./site/sections/Band";
import { About } from "./site/sections/About";
import { Milestones } from "./site/sections/Milestones";
import { Ventures } from "./site/sections/Ventures";
import { Journey } from "./site/sections/Journey";
import { Work } from "./site/sections/Work";
import { Gallery } from "./site/sections/Gallery";
import { Skills } from "./site/sections/Skills";
import { Awards } from "./site/sections/Awards";
import { Contact } from "./site/sections/Contact";
import { Footer } from "./site/sections/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  const onLoaded = useCallback(() => setReady(true), []);
  useMotion(ready);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Loader onDone={onLoaded} />
      <Cursor />
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Band />
        <About />
        <Milestones />
        <Ventures />
        <Journey />
        <Work />
        <Gallery />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
