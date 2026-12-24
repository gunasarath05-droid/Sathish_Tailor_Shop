"use client";
import { useRef } from "react";
import ScrollVelocity from "./reactbits/ScrollVelocity";
import { items, services } from "@/data/shop";

const pick = (name: string) => window.dispatchEvent(new CustomEvent("pick-item", { detail: name }));

export default function Services() {
  const rail = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const r = rail.current!;
    r.scrollBy({ left: d * (r.firstElementChild!.clientWidth + 18), behavior: "smooth" });
  };
  return (
    <section id="services">
      <div className="in top"><h2 data-rv>என்னென்ன தைக்கிறோம்</h2>
        <div className="nav"><button onClick={() => go(-1)} aria-label="முந்தையது">←</button><button onClick={() => go(1)} aria-label="அடுத்தது">→</button></div>
      </div>
      <div className="cards" ref={rail} tabIndex={0} aria-label="சேவைகள்">
        {services.map((s) => (
          <article key={s.name} data-rv>
            <div className="ch"><h3>{s.name}</h3><a className="pill" href="#order" onClick={() => pick(s.name)} aria-label={s.name + " ஆர்டர் செய்ய"}>ஆர்டர்</a></div>
            <p>{s.text}</p>
            <div className="ph"><img src={`photos/${s.photo}.jpg`} alt="" loading="lazy" /></div>
          </article>
        ))}
      </div>
      <div className="run" aria-hidden="true"><ScrollVelocity texts={[items.join("  ✂  ") + "  ✂ "]} velocity={40} numCopies={4} /></div>
    </section>
  );
}
