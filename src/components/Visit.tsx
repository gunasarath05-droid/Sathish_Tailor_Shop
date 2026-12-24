"use client";
import { useEffect, useState } from "react";
import { shop, type Lang } from "@/data/shop";
import { text } from "@/data/text";

const icons = {
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  call: "M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.4 11.4 0 003.57.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z",
};
const Icon = ({ name }: { name: keyof typeof icons }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icons[name]} /></svg>;

const isOpen = () => {
  const t = new Date(Date.now() + 5.5 * 36e5); // India time
  const h = t.getUTCHours() + t.getUTCMinutes() / 60;
  return h >= 8 && h < (t.getUTCDay() ? 20.5 : 16);
};

export default function Visit({ lang }: { lang: Lang }) {
  const t = text[lang], v = t.visit;
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOpen(isOpen());
    const id = setInterval(() => setOpen(isOpen()), 60000);
    return () => clearInterval(id);
  }, []);
  const tel = "tel:+" + shop.phoneIntl, chat = `https://wa.me/${shop.phoneIntl}?text=${encodeURIComponent(t.float.hello)}`;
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
      <footer>
        <div className="in ft">
          <a href="#top"><img src="/logo-light.webp" alt={t.logo} width={500} height={360} loading="lazy" /></a>
          <nav aria-label={t.contact}>
            <a href={tel}>{shop.phone}</a>
            <a href={chat} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`https://www.instagram.com/${shop.instagram}/`} target="_blank" rel="noopener">Instagram</a>
            <a href={"mailto:" + shop.email}>{shop.email}</a>
          </nav>
        </div>
        <div className="in fb"><span>© 2026 {shop.name[lang]}</span><span>{shop.address[lang]}</span></div>
      </footer>
      <nav className="float" aria-label={t.float.label}>
        <a className="call" href={tel} aria-label={t.float.call}><Icon name="call" /></a>
        <a className="wa" href={chat} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
      </nav>
    </>
  );
}
