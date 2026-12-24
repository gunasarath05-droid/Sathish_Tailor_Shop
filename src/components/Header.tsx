"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { shop, type Lang } from "@/data/shop";
import { text } from "@/data/text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Clear over the hero photo, ivory after it. */
export default function Header({ lang }: { lang: Lang }) {
  const t = text[lang];
  const bar = useRef<HTMLElement>(null);
  useGSAP(() => {
    ScrollTrigger.create({ start: () => innerHeight * 0.12, end: "max", onEnter: () => bar.current?.classList.add("solid"), onLeaveBack: () => bar.current?.classList.remove("solid") });
  });
  return (
    <header ref={bar}>
      <div className="in">
        <a href="#top" className="logo" aria-label={t.logo}><img className="lt" src="/logo-light.webp" alt="" width={500} height={360} /><img className="dk" src="/logo.webp" alt="" width={297} height={200} /></a>
        <a className="n" href="#services">{t.nav.services}</a>
        <a className="n" href="#making">{t.nav.making}</a>
        <a className="n" href="#visit">{t.nav.visit}</a>
        <a className="lang" href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang}>{t.other.label}</a>
        <a className="btn" href={"tel:+" + shop.phoneIntl}>{shop.phone}</a>
      </div>
    </header>
  );
}
