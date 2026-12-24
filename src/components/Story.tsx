"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Photo from "./Photo";
import type { Lang } from "@/data/shop";
import { text } from "@/data/text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Down-scroll moves this strip sideways. Without motion it is a normal sideways scroller,
 *  and on phones a short stacked section (see globals.css). */
export default function Story({ lang }: { lang: Lang }) {
  const t = text[lang].story;
  const root = useRef<HTMLElement>(null), strip = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-width: 761px)", () => {
        const el = root.current!, s = strip.current!;
        el.classList.add("play");
        const run = () => s.scrollWidth - document.documentElement.clientWidth;
        const size = () => { el.style.height = run() + innerHeight + "px"; };
        size();
        ScrollTrigger.addEventListener("refreshInit", size);
        const move = gsap.to(s, { x: () => -run(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } });
        gsap.utils.toArray<HTMLElement>(".blur", el).forEach((b) =>
          gsap.from(b, { filter: "blur(14px)", opacity: 0, x: 70, ease: "none", scrollTrigger: { trigger: b, containerAnimation: move, start: "left 96%", end: "left 62%", scrub: true } }));
        gsap.utils.toArray<HTMLElement>(".par img", el).forEach((im) =>
          gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: im.parentElement!, containerAnimation: move, start: "left right", end: "right left", scrub: true } }));
        return () => { ScrollTrigger.removeEventListener("refreshInit", size); el.classList.remove("play"); el.style.height = ""; };
      });
    },
    { scope: root },
  );
  return (
    <section id="story" ref={root}>
      <div className="stage"><div className="strip" ref={strip}>
        <div className="p1"><h2>{t.title}</h2><p>{t.text}</p><a className="btn line" href="#order">{t.cta}</a></div>
        <div className="p2 par"><Photo name="stitch" alt={t.alt1} sizes="(max-width: 820px) 88vw, 543px" loading="lazy" /></div>
        <div className="p3"><p className="say2 blur">{t.say}</p></div>
        <div className="p4"><div className="wide par"><Photo name="table" alt={t.alt2} sizes="(max-width: 760px) 110vw, 1463px" loading="lazy" /></div>
          <div className="c1"><h3>{t.care}</h3></div>
          <div className="c2"><ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        </div>
      </div></div>
    </section>
  );
}
