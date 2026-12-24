import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import journey from "../../data/journey.json";
import { SplitText } from "../common/SplitText";
import { prefersReducedMotion } from "../../core/navigate";

/** A vertical timeline: the blue line fills in as you scroll, each entry slides in as it appears. */
export function Journey({ ready }: { ready: boolean }) {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || !ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(line.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
      });
      gsap.utils.toArray<HTMLElement>(".t-item").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 65%",
          onEnter: () => item.classList.add("is-lit"),
          onLeaveBack: () => item.classList.remove("is-lit"),
        });
        gsap.from(item.querySelector(".t-card"), {
          opacity: 0,
          x: 32,
          duration: 0.9,
          ease: "expo.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: item, start: "top 88%", once: true },
        });
        gsap.from(item.querySelector(".t-dot"), {
          scale: 0,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: { trigger: item, start: "top 80%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal="up">
            Journey
          </span>
          <SplitText id="journey-title" className="display" lines={["Two years,", "one step at a time."]} accent={["time."]} />
          <p className="lead" data-reveal="up">
            From the first hackathon to two registered companies.
          </p>
        </div>

        <ol className="timeline" ref={list}>
          <span className="timeline-line" ref={line} aria-hidden="true" />
          {journey.map((j) => (
            <li className="t-item" key={j.title}>
              <span className="t-when">{j.when}</span>
              <span className="t-dot" aria-hidden="true" />
              <article className={`card t-card${j.highlight ? " highlight" : ""}`}>
                <div className="t-head">
                  <h3>{j.title}</h3>
                  <span className="t-tag">{j.tag}</span>
                </div>
                <p>{j.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
