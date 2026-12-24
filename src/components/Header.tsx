"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { shop } from "@/data/shop";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Clear over the hero photo, ivory after it. The measuring tape pulls out as the page scrolls. */
export default function Header() {
  const bar = useRef<HTMLElement>(null), tape = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(tape.current, { xPercent: -100 }, { xPercent: 0, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    ScrollTrigger.create({ start: () => innerHeight * 0.12, end: "max", onToggle: (s) => bar.current?.classList.toggle("solid", s.isActive) });
  });
  return (
    <header ref={bar}>
      <div className="in">
        <a href="#top" className="logo" aria-label="சதீஷ் Tailor Shop"><img className="lt" src="logo-light.png" alt="" /><img className="dk" src="logo.png" alt="" /></a>
        <a className="n" href="#services">சேவைகள்</a>
        <a className="n" href="#making">எப்படி தைக்கிறோம்</a>
        <a className="n" href="#visit">கடை முகவரி</a>
        <a className="btn" href={"tel:+" + shop.phoneIntl}>{shop.phone}</a>
      </div>
      <div className="pull" aria-hidden="true"><div ref={tape} /></div>
    </header>
  );
}
