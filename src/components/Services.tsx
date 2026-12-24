"use client";
import { useRef } from "react";
import ScrollVelocity from "./reactbits/ScrollVelocity";
import Photo from "./Photo";
import { services, type Lang } from "@/data/shop";
import { text } from "@/data/text";

const pick = (photo: string) => window.dispatchEvent(new CustomEvent("pick-item", { detail: photo }));

export default function Services({ lang }: { lang: Lang }) {
  const t = text[lang].services;
  const rail = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const r = rail.current!;
    r.scrollBy({ left: d * (r.firstElementChild!.clientWidth + 18), behavior: "smooth" });
  };
  return (
    <section id="services">
      <div className="in top"><h2 data-rv>{t.title}</h2>
        <div className="nav"><button onClick={() => go(-1)} aria-label={t.prev}>←</button><button onClick={() => go(1)} aria-label={t.next}>→</button></div>
      </div>
      <div className="cards" ref={rail} tabIndex={0} aria-label={text[lang].nav.services}>
        {services.map((s) => (
          <article key={s.photo} data-rv>
            <div className="ch"><h3>{s[lang].name}</h3><a className="pill" href="#order" onClick={() => pick(s.photo)} aria-label={t.orderItem(s[lang].name)}>{t.order}</a></div>
            <p>{s[lang].text}</p>
            <div className="ph"><Photo name={s.photo} sizes="(max-width: 500px) 78vw, 382px" loading="lazy" /></div>
          </article>
        ))}
      </div>
      <div className="run" aria-hidden="true"><ScrollVelocity texts={[services.map((s) => s[lang].name).join("  ✂  ") + "  ✂ "]} velocity={40} numCopies={4} /></div>
    </section>
  );
}
