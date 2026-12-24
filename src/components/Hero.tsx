"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "./reactbits/SplitText";
import Magnet from "./reactbits/Magnet";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const floats = ["silk", "threads", "cut", "saree"];

/** Full-screen photo closes into a rounded card, loose photos drift up, and the statement comes into focus. */
export default function Hero() {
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
          <img src="photos/hero.jpg" alt="பழைய தையல் மெஷினில் துணி தைக்கும் கைகள்" />
          <div className="shade" />
          <div className="copy">
            <SplitText tag="h1" text="உங்கள் அளவுக்கே அழகாகத் தைக்கிறோம்" splitType="words" mask from={{ yPercent: 115 }} to={{ yPercent: 0 }} delay={120} duration={1.1} trigger="load" />
            <p>பெண்கள், ஆண்கள், குழந்தைகள் அனைவருக்கும் கல்லகத்தில் தைத்துத் தருகிறோம்.</p>
            <div className="acts"><Magnet padding={50} magnetStrength={5}><a className="btn big" href="#order">WhatsApp-இல் ஆர்டர் செய்ய</a></Magnet></div>
          </div>
        </div>
        <div className="floats" aria-hidden="true">{floats.map((f) => <img key={f} src={`photos/${f}.jpg`} alt="" />)}</div>
        <div className="state"><h2>துணி உங்களுடையது. அதை உங்களுக்கே பொருந்த வைப்பது எங்கள் வேலை.</h2></div>
      </div>
    </section>
  );
}
