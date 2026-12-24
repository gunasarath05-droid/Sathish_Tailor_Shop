"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps, type Lang } from "@/data/shop";
import { text } from "@/data/text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const body = "M255 100 298 84Q300 210 350 214V420Q300 420 264 408L256 250Q250 210 236 190 250 140 255 100Z";
const sleeve = "M255 100Q200 125 172 190L146 268 218 292 240 215Q240 200 236 190 250 140 255 100Z";
const mirror = "translate(700 0) scale(-1 1)";
const seams = ["M350 216V418", "M255 102Q250 142 236 190L240 214", "M445 102Q450 142 464 190L460 214", "M300 404Q294 340 312 292", "M400 404Q406 340 388 292"];
const borders = ["M298 84Q300 210 350 214T402 84", "M149 261 220 285", "M551 261 480 285", "M264 403Q350 432 436 403"];
// where each cut piece lies on the flat cloth
const laid = { ".sl": { x: -98, y: 128, rotation: -10 }, ".bl": { x: -52, y: 8, rotation: 0 }, ".br": { x: 52, y: 8, rotation: 0 }, ".sr": { x: 98, y: 128, rotation: 10 } };

/** Scroll turns a plain cloth into a finished blouse. Without motion, the finished blouse and all steps show. */
export default function BlouseDrawing({ lang }: { lang: Lang }) {
  const t = text[lang].making;
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        el.classList.add("play");
        const li = gsap.utils.toArray<HTMLElement>("li", el);
        Object.entries(laid).forEach(([k, v]) => gsap.set(k, { ...v, transformOrigin: "50% 50%" }));
        gsap.set(".chalk", { strokeDasharray: 1, strokeDashoffset: 1, opacity: 1 });
        gsap.set(".cloth", { autoAlpha: 1 });
        gsap.set(".piece", { autoAlpha: 0 }); // hidden until the cloth is fully open
        gsap.set(".sew", { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".border", { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".hanger", { y: -140, autoAlpha: 0 });
        gsap.set(".tapeline", { x: -760, autoAlpha: 1 });
        gsap.set(".cutter", { x: -130, y: 250, autoAlpha: 1 });
        gsap.set(li.slice(1), { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
        const swap = (i: number, at: number) =>
          tl.to(li[i - 1], { autoAlpha: 0, y: -14, duration: 0.15 }, at).to(li[i], { autoAlpha: 1, y: 0, duration: 0.25 }, at + 0.15);
        tl.fromTo(".clothIn", { scaleX: 0.55, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.8, ease: "power2.out" }, 0).set(".piece", { autoAlpha: 1 }, 1.15);
        swap(1, 1);
        tl.to(".tapeline", { x: 0, duration: 0.5 }, 1).to(".chalk", { strokeDashoffset: 0, duration: 0.8, stagger: 0.08 }, 1.2).to(".tapeline", { x: 760, duration: 0.4 }, 1.95);
        swap(2, 2.2);
        tl.to(".cutter", { x: 900, duration: 1 }, 2.2)
          .to(".blade1", { rotation: 16, svgOrigin: "0 0", duration: 0.1, repeat: 9, yoyo: true }, 2.2)
          .to(".blade2", { rotation: -16, svgOrigin: "0 0", duration: 0.1, repeat: 9, yoyo: true }, 2.2)
          .to(".cloth", { autoAlpha: 0, y: 60, duration: 0.6 }, 2.6)
          .to(".chalk", { opacity: 0, duration: 0.3 }, 3.1);
        swap(3, 3.3);
        tl.to(".piece", { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "power2.inOut" }, 3.3).to(".sew", { strokeDashoffset: 0, duration: 0.55, stagger: 0.08 }, 3.8);
        swap(4, 4.6);
        tl.to(".border", { strokeDashoffset: 0, duration: 0.5, stagger: 0.08 }, 4.6)
          .to(".hanger", { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out" }, 4.9)
          .to(".blouse", { rotation: 3, svgOrigin: "350 20", duration: 0.2 }, 5.3).to(".blouse", { rotation: 0, duration: 0.3, ease: "power2.out" }, 5.5)
          .to({}, { duration: 0.5 });
        return () => el.classList.remove("play");
      });
    },
    { scope: root },
  );
  return (
    <section id="making" ref={root}>
      <div className="stick">
        <div className="in mk">
          <div className="say"><h2>{t.title}</h2>
            <ol>{steps.map((s) => <li key={s[lang].name}><h3>{s[lang].name}</h3><p>{s[lang].text}</p></li>)}</ol>
          </div>
          <svg viewBox="0 0 700 520" role="img" aria-label={t.drawing}>
            <defs>
              <pattern id="silk" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b3182c" /><path d="M0 22H44M22 0V44" stroke="#c3283b" strokeWidth="1" /><path d="M11 5q6 6 0 12-6-6 0-12Zm22 22q6 6 0 12-6-6 0-12Z" fill="#f6a91b" /></pattern>
              {seams.map((d, i) => <mask key={d} id={"s" + i} maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="520"><path className="sew" pathLength={1} d={d} fill="none" stroke="#fff" strokeWidth="12" /></mask>)}
            </defs>
            <g className="cloth"><g className="clothIn"><rect x="20" y="30" width="660" height="460" fill="url(#silk)" /><path d="M20 44H680M20 476H680" stroke="#f6a91b" strokeWidth="16" /><path d="M20 58H680M20 462H680" stroke="#7d0c1c" strokeWidth="4" /></g></g>
            <g className="blouse">
              <g className="hanger"><path d="M350 62V44q0-10 9-13a15 15 0 1 0-20-14" fill="none" stroke="#5b3a20" strokeWidth="6" strokeLinecap="round" /><path d="M350 56 246 104q-8 12 8 12h192q16 0 8-12Z" fill="none" stroke="#8a5a30" strokeWidth="12" strokeLinejoin="round" /></g>
              {([["sl", sleeve, ""], ["sr", sleeve, mirror], ["bl", body, ""], ["br", body, mirror]] as const).map(([c, d, m]) => (
                <g key={c} className={"piece " + c}><g transform={m || undefined}><path d={d} fill="url(#silk)" stroke="#8d0f20" strokeWidth="1.5" /><path className="chalk" pathLength={1} d={d} fill="none" stroke="#fff" strokeWidth="4" /></g></g>
              ))}
              {seams.map((d, i) => <path key={d} d={d} mask={`url(#s${i})`} fill="none" stroke="#ffe3b0" strokeWidth="3" strokeDasharray="9 6" />)}
              {borders.map((d) => <path key={d} className="border" pathLength={1} d={d} fill="none" stroke="#f6a91b" strokeWidth="13" />)}
            </g>
            <g className="tapeline"><rect x="0" y="236" width="700" height="38" fill="#f6a91b" />{Array.from({ length: 35 }, (_, i) => <path key={i} d={`M${i * 20 + 10} 236v${i % 5 ? 10 : 20}`} stroke="#241300" strokeWidth="2" />)}{Array.from({ length: 7 }, (_, i) => <text key={i} x={i * 100 + 16} y="268" fontSize="16" fontWeight="700" fill="#241300">{i + 1}</text>)}</g>
            <g className="cutter"><g className="blade1"><path d="M-8-5 88 -2 96 4 0 8Z" fill="#dfe5ee" /><path d="M-4 0-46 22" stroke="#0b1b45" strokeWidth="9" /><circle cx="-62" cy="31" r="19" fill="none" stroke="#0b1b45" strokeWidth="9" /></g><g className="blade2"><path d="M-8 5 88 2 96-4 0-8Z" fill="#b9c4d6" /><path d="M-4 0-46-22" stroke="#0b1b45" strokeWidth="9" /><circle cx="-62" cy="-31" r="19" fill="none" stroke="#0b1b45" strokeWidth="9" /></g><circle r="5" fill="#0b1b45" /></g>
          </svg>
        </div>
      </div>
    </section>
  );
}
