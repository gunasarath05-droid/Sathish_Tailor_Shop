"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "./reactbits/SplitText";
import Magnet from "./reactbits/Magnet";
import Photo from "./Photo";
import type { Lang } from "@/data/shop";
import { text } from "@/data/text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const floats = ["silk", "threads", "cut", "saree"];

/** Full-screen photo closes into a rounded card, loose photos drift up, and the statement comes into focus. */
export default function Hero({ lang }: { lang: Lang }) {
  const t = text[lang].hero;
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: "(prefers-reduced-motion: no-preference)", small: "(max-width: 760px)" }, (c) => {
        const { ok, small } = c.conditions as { ok: boolean; small: boolean };
        if (!ok) return;
        const el = root.current!;
        el.classList.add("play");

        // on load: photo settles, text comes into focus
        gsap.from(".frame img", { scale: 1.16, duration: 2.2, ease: "power3.out" });
        gsap.from(".copy p, .copy .acts", { y: 24, opacity: 0, filter: "blur(10px)", duration: 1, delay: 0.6, stagger: 0.14, ease: "power3.out" });

        // on scroll
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 } });
        tl.to(".copy", { autoAlpha: 0, y: -60, duration: 0.18 }, 0.02)
          .fromTo(".frame", { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: small ? "inset(33% 8% 33% 8% round 24px)" : "inset(24% 23% 24% 23% round 30px)", duration: 0.42 }, 0)
          .to(".shade", { opacity: 0, duration: 0.3 }, 0.1)
          .to(".frame", { yPercent: -90, duration: 0.45, ease: "power1.in" }, 0.45)
          .from(".state h2", { filter: "blur(16px)", autoAlpha: 0, y: 60, duration: 0.3 }, 0.62)
          .to({}, { duration: 0.08 });
        gsap.utils.toArray<HTMLElement>(".floats img", el).forEach((im, i) =>
          tl.from(im, { y: () => innerHeight * (1.05 + i * 0.22), rotation: i % 2 ? 7 : -7, duration: 0.62 }, 0.3));
        return () => el.classList.remove("play");
      });
    },
    { scope: root },
  );
  return (
    <section className="hero" ref={root}>
      <div className="stage">
        <div className="frame">
          <picture>
            <source media="(max-aspect-ratio: 9/14)" srcSet="/photos/hero-tall.webp" />
            <Photo name="hero" alt={t.alt} sizes="max(100vw, 158vh)" fetchPriority="high" />
          </picture>
          <div className="shade" />
          <div className="copy">
            <SplitText tag="h1" text={t.title} splitType="words" mask from={{ yPercent: 115 }} to={{ yPercent: 0 }} delay={120} duration={1.1} trigger="load" />
            <p>{t.text}</p>
            <div className="acts"><Magnet padding={50} magnetStrength={5}><a className="btn big" href="#order">{t.cta}</a></Magnet></div>
          </div>
        </div>
        <div className="floats" aria-hidden="true">{floats.map((f) => <Photo key={f} name={f} sizes="(max-width: 820px) 46vw, 24vw" />)}</div>
        <div className="state"><h2>{t.state}</h2></div>
      </div>
    </section>
  );
}
