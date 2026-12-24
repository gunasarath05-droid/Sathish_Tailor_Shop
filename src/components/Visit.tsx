"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services, shop } from "@/data/shop";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const isOpen = () => {
  const t = new Date(Date.now() + 5.5 * 36e5); // India time
  const h = t.getUTCHours() + t.getUTCMinutes() / 60;
  return h >= 8 && h < (t.getUTCDay() ? 20.5 : 16);
};

export default function Visit() {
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
  const tel = "tel:+" + shop.phoneIntl;
  return (
    <>
      <section id="visit">
        <div className="in v">
          <div>
            <h2 data-rv>கடைக்கு வாருங்கள்</h2>
            <p>{shop.address}</p>
            <div className="acts"><a className="btn" href={shop.maps} target="_blank" rel="noopener">Google Maps-இல் திறக்க</a><a className="btn line" href={tel}>{shop.phone}</a></div>
          </div>
          <div>
            <p id="now">{open === null ? "\u00a0" : open ? "இப்போது கடை திறந்திருக்கிறது" : "இப்போது கடை மூடியிருக்கிறது"}</p>
            <dl><div><dt>திங்கள் – சனி</dt><dd>காலை 8 – இரவு 8:30</dd></div><div><dt>ஞாயிறு</dt><dd>காலை 8 – மாலை 4</dd></div></dl>
          </div>
        </div>
      </section>
      <footer ref={foot}>
        <div className="in ft">
          <div className="fl"><a href="#top"><img src="logo-light.png" alt="சதீஷ் Tailor Shop" /></a><p>பெண்கள், ஆண்கள், குழந்தைகள் அனைவருக்கும் அளவுக்கேற்ற தையல்.</p></div>
          <nav aria-label="சேவைகள்"><h3>சேவைகள்</h3>{services.map((s) => <a key={s.name} href="#services">{s.name}</a>)}</nav>
          <nav aria-label="பக்கங்கள்"><h3>பார்க்க</h3><a href="#making">எப்படி தைக்கிறோம்</a><a href="#order">ஆர்டர் செய்ய</a><a href="#visit">கடை நேரம்</a><a href={shop.maps} target="_blank" rel="noopener">Google Maps</a></nav>
          <nav aria-label="தொடர்பு"><h3>தொடர்பு</h3><a href={tel}>{shop.phone}</a><a href={"https://wa.me/" + shop.phoneIntl} target="_blank" rel="noopener">WhatsApp</a><a href={`https://www.instagram.com/${shop.instagram}/`} target="_blank" rel="noopener">@{shop.instagram}</a><a href={"mailto:" + shop.email}>{shop.email}</a></nav>
        </div>
        <div className="word" aria-hidden="true"><span>சதீஷ்</span> <span>டெய்லர்</span></div>
        <div className="in fb"><span>© 2026 {shop.nameEn}</span><span>{shop.address}</span></div>
      </footer>
      <nav className="bar" aria-label="விரைவு தொடர்பு"><a className="btn" href="#order">ஆர்டர்</a><a className="btn" href={tel}>அழைக்க</a></nav>
    </>
  );
}
