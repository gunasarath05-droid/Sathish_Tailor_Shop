"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const points = ["உங்கள் அளவை நேரில் எடுத்துத் தைக்கிறோம்", "போட்டுப் பார்த்த பிறகு வாங்கிக் கொள்ளலாம்", "பழைய உடைகளுக்கு ஆல்டரேஷன் உண்டு", "WhatsApp-இல் டிசைன் அனுப்பி ஆர்டர் செய்யலாம்"];

/** Down-scroll moves this strip sideways. Without motion it is a normal sideways scroller. */
export default function Story() {
  const root = useRef<HTMLElement>(null), strip = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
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
        <div className="p1"><h2>விசேஷத்துக்கும், தினசரிக்கும்</h2><p>கல்யாண பிளவுஸ் முதல் பள்ளி யூனிஃபார்ம் வரை, ஒவ்வொன்றையும் அணிபவரின் அளவுக்கே தைக்கிறோம்.</p><a className="btn line" href="#order">ஆர்டர் செய்ய</a></div>
        <div className="p2 par"><img src="photos/stitch.jpg" alt="தையல் மெஷினில் பட்டுத் துணி தைக்கும் கை" /></div>
        <div className="p3"><p className="say2 blur">சரியாகப் பொருந்தும் உடையில் ஒரு தனி நம்பிக்கை உண்டு.</p></div>
        <div className="p4"><div className="wide par"><img src="photos/table.jpg" alt="நூல்களும், துணி அளக்கும் கைகளும்" /></div>
          <div className="c1"><h3>அவசரமில்லாமல் அளந்து, கவனமாகத் தைப்பது எங்கள் வழக்கம்.</h3></div>
          <div className="c2"><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        </div>
      </div></div>
    </section>
  );
}
