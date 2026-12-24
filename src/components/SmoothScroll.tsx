"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scroll driven by GSAP's clock, plus the soft blur-in on every [data-rv]. */
export default function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.09, anchors: { offset: -70 } });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      gsap.set("[data-rv]", { autoAlpha: 0, y: 34, filter: "blur(12px)" });
      ScrollTrigger.batch("[data-rv]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.12, ease: "power2.out", clearProps: "filter,transform" }),
      });
      // sections above became taller when their scroll scenes switched on: measure again
      ScrollTrigger.refresh();
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
