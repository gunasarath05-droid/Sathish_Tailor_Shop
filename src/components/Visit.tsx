"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services, shop, type Lang } from "@/data/shop";
import { text } from "@/data/text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const isOpen = () => {
  const t = new Date(Date.now() + 5.5 * 36e5); // India time
  const h = t.getUTCHours() + t.getUTCMinutes() / 60;
  return h >= 8 && h < (t.getUTCDay() ? 20.5 : 16);
};

export default function Visit({ lang }: { lang: Lang }) {
  const t = text[lang], v = t.visit, f = t.footer;
  const [open, setOpen] = useState<boolean | null>(null);
  const foot = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(isOpen());
    const id = setInterval(() => setOpen(isOpen()), 60000);
    return () => clearInterval(id);
  }, []);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".word span", { yPercent: 70, opacity: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: ".word", start: "top 100%", end: "bottom 100%", scrub: 0.4 } });
      });
    },
    { scope: foot },
  );
  const tel = "tel:+" + shop.phoneIntl, chat = `https://wa.me/${shop.phoneIntl}?text=${encodeURIComponent(t.bar.hello)}`;
  return (
    <>
      <section id="visit">
        <div className="in v">
          <div>
            <h2 data-rv>{v.title}</h2>
            <p>{shop.address[lang]}</p>
            <div className="acts"><a className="btn" href={shop.maps} target="_blank" rel="noopener">{v.maps}</a><a className="btn line" href={tel}>{shop.phone}</a></div>
          </div>
          <div>
            <p id="now">{open === null ? "\u00a0" : open ? v.open : v.closed}</p>
            <dl>{v.hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <footer ref={foot}>
        <div className="in ft">
          <div className="fl"><a href="#top"><img src="/logo-light.webp" alt={t.logo} width={500} height={360} loading="lazy" /></a><p>{f.text}</p></div>
          <nav aria-label={t.nav.services}><h3>{t.nav.services}</h3>{services.map((s) => <a key={s.photo} href="#services">{s[lang].name}</a>)}</nav>
          <nav aria-label={f.see}><h3>{f.see}</h3><a href="#making">{t.nav.making}</a><a href="#order">{t.story.cta}</a><a href="#visit">{f.hours}</a><a href={shop.maps} target="_blank" rel="noopener">Google Maps</a></nav>
          <nav aria-label={f.contact}><h3>{f.contact}</h3><a href={tel}>{shop.phone}</a><a href={chat} target="_blank" rel="noopener">WhatsApp</a><a href={`https://www.instagram.com/${shop.instagram}/`} target="_blank" rel="noopener">@{shop.instagram}</a><a href={"mailto:" + shop.email}>{shop.email}</a></nav>
        </div>
        <div className="word" aria-hidden="true"><span>{f.word[0]}</span> <span>{f.word[1]}</span></div>
        <div className="in fb"><span>© 2026 {shop.name.en}</span><span>{shop.address[lang]}</span></div>
      </footer>
      <nav className="bar" aria-label={t.bar.label}><a className="btn" href="#order">{t.bar.order}</a><a className="btn wa" href={chat} target="_blank" rel="noopener">WhatsApp</a><a className="btn call" href={tel}>{t.bar.call}</a></nav>
    </>
  );
}
