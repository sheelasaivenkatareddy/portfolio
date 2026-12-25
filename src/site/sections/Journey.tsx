import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import journey from "../../data/journey.json";
import { prefersReducedMotion } from "../../core/navigate";
import { Label, Lines } from "../ui";

/** On laptops the section pins and the timeline slides sideways as you scroll; on phones it is a vertical list. */
export function Journey() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      const track = root.current?.querySelector<HTMLElement>(".j-track");
      if (!track) return;
      const distance = () => track.scrollWidth - window.innerWidth;
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(".j-bar i", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.8 },
      });
      gsap.utils.toArray<HTMLElement>(".j-card").forEach((card) => {
        gsap.from(card, {
          y: 60,
          rotate: 3,
          opacity: 0.2,
          ease: "power2.out",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 95%", end: "left 60%", scrub: true },
        });
      });
    });
    mm.add("(max-width: 960px)", () => {
      gsap.utils.toArray<HTMLElement>(".j-card").forEach((card) => {
        gsap.from(card, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 90%", once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="journey" id="journey" ref={root} data-tone="light" aria-labelledby="journey-title">
      <div className="j-inner">
        <div className="wrap j-head">
          <div>
            <Label n="04">Journey</Label>
            <Lines id="journey-title" lines={["Two years, one", "step at a time."]} accent={["time."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            From the first plantation drive to two registered companies. Keep scrolling to move along the timeline.
          </p>
        </div>

        <div className="j-track">
          {journey.map((j, i) => (
            <article className={`j-card glass${j.highlight ? " is-key" : ""}`} key={j.title}>
              <div className="j-top">
                <span className="j-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="j-tag">{j.tag}</span>
              </div>
              <span className="j-when">{j.when}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </article>
          ))}
        </div>

        <div className="wrap">
          <span className="j-bar" aria-hidden="true">
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
