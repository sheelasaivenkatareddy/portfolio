import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../core/navigate";

/**
 * One place for all scroll-driven motion. Elements opt in with data attributes:
 *  - data-reveal="up"       fade + rise (batched, staggered)
 *  - data-reveal="clip"     image wipes open from the bottom and settles from a slight zoom
 *  - data-reveal="scale"    soft pop-in
 *  - data-split             headings built with <SplitText>: words rise from their masks
 *  - data-parallax="0.15"   drifts vertically while scrolling (negative = opposite way)
 *  - data-scrub             paragraph whose words light up as you read down the page
 * Runs once `ready` is true (after the preloader), and skips everything under reduced motion.
 */
export function useScrollAnimations(ready: boolean) {
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Headings
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".split-word > span"), {
          yPercent: 110,
          rotate: 4,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Fade-ups and pops, batched so neighbours stagger together
      const ups = gsap.utils.toArray<HTMLElement>("[data-reveal='up']");
      gsap.set(ups, { opacity: 0, y: 40 });
      ScrollTrigger.batch(ups, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.09,
            overwrite: true,
            clearProps: "transform,opacity",
          }),
      });

      const pops = gsap.utils.toArray<HTMLElement>("[data-reveal='scale']");
      if (pops.length) gsap.set(pops, { opacity: 0, scale: 0.92, y: 24 });
      if (pops.length) ScrollTrigger.batch(pops, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.9,
            ease: "back.out(1.4)",
            stagger: 0.07,
            overwrite: true,
            clearProps: "transform,opacity",
          }),
      });

      // Image wipes
      gsap.utils.toArray<HTMLElement>("[data-reveal='clip']").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" },
        );
        if (img) tl.from(img, { scale: 1.3, duration: 1.6, ease: "expo.out", clearProps: "transform" }, "<0.2");
      });

      // Parallax drift
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Read-along paragraphs
      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".scrub-word"),
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
          },
        );
      });
    });

    // Images that load late change layout; re-measure once everything is in.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [ready]);
}
