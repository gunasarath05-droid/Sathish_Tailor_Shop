"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/data/shop";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scrolling plays the video forward and back, and the step names follow it.
 *  Encode with every frame a keyframe so it moves smoothly:
 *  ffmpeg -i in.mp4 -an -vf scale=1600:-2 -c:v libx264 -g 1 -crf 26 -pix_fmt yuv420p -movflags +faststart public/making.mp4 */
export default function MakingVideo({ src }: { src: string }) {
  const root = useRef<HTMLElement>(null), vid = useRef<HTMLVideoElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!, v = vid.current!;
        const li = gsap.utils.toArray<HTMLElement>("li", el);
        el.classList.add("play");
        v.controls = false;
        gsap.set(li.slice(1), { autoAlpha: 0, y: 24 });

        // whole file in memory: jumping to any frame needs no network
        let url = "", gone = false;
        const load = () => fetch(src).then((r) => r.blob()).then((b) => { if (!gone) { url = URL.createObjectURL(b); v.src = url; v.load(); } }).catch(() => {});
        const near = ScrollTrigger.create({ trigger: el, start: "top 350%", once: true, onEnter: load });

        let goal = 0, now = 0, step = 0;
        const tick = () => {
          if (!v.duration || v.seeking) return;
          now += (goal - now) * 0.25;
          if (Math.abs(v.currentTime - now * v.duration) > 0.02) v.currentTime = Math.min(now * v.duration, v.duration - 0.05);
        };
        gsap.ticker.add(tick);
        const st = ScrollTrigger.create({
          trigger: el, start: "top top", end: "bottom bottom",
          onUpdate: (s) => {
            goal = s.progress;
            const next = Math.min(li.length - 1, Math.floor(s.progress * li.length));
            if (next === step) return;
            const d = next > step ? 1 : -1;
            gsap.to(li.filter((_, i) => i !== next), { autoAlpha: 0, y: -24 * d, duration: 0.25, overwrite: true });
            gsap.fromTo(li[next], { autoAlpha: 0, y: 24 * d }, { autoAlpha: 1, y: 0, duration: 0.45, delay: 0.1, overwrite: true });
            step = next;
          },
        });
        gsap.from(".film", { scale: 0.86, borderRadius: 60, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top top", scrub: true } });
        return () => { gone = true; if (url) URL.revokeObjectURL(url); gsap.ticker.remove(tick); st.kill(); near.kill(); v.controls = true; el.classList.remove("play"); };
      });
    },
    { scope: root },
  );
  return (
    <section id="making" className="mv" ref={root}>
      <div className="stick"><div className="film">
        <video ref={vid} src={src} poster="making.jpg" muted playsInline preload="none" controls aria-label="துணி பிளவுஸாக மாறும் வீடியோ" />
        <div className="cap"><h2>துணியிலிருந்து பிளவுஸ் வரை</h2><ol>{steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol></div>
      </div></div>
    </section>
  );
}
