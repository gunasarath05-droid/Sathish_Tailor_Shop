"use client";
import { useEffect, useState, type FormEvent } from "react";
import ClickSpark from "./reactbits/ClickSpark";
import { services, shop, type Lang } from "@/data/shop";
import { text } from "@/data/text";

const blank = { name: "", item: services[0].photo, qty: "1", date: "", note: "" };
const KEY = "order-draft";

/** Submitting the form opens WhatsApp with the order already written. */
export default function Order({ lang }: { lang: Lang }) {
  const t = text[lang].order;
  const [f, setF] = useState(blank);
  const [today, setToday] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [link, setLink] = useState("");
  useEffect(() => {
    const d = new Date(), p = (n: number) => String(n).padStart(2, "0");
    setToday(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`);
    try { const s = sessionStorage.getItem(KEY); if (s) { const d = { ...blank, ...JSON.parse(s) }; if (!services.some((x) => x.photo === d.item)) d.item = blank.item; setF(d); } } catch {}
    setLoaded(true);
    const pick = (e: Event) => setF((o) => ({ ...o, item: (e as CustomEvent<string>).detail }));
    window.addEventListener("pick-item", pick);
    return () => window.removeEventListener("pick-item", pick);
  }, []);
  useEffect(() => { if (loaded) try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch {} }, [f, loaded]);

  const on = (k: keyof typeof blank) => (e: { target: { value: string } }) => { const v = e.target.value; setF((o) => ({ ...o, [k]: v })); setLink(""); };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const m = t.msg, item = services.find((s) => s.photo === f.item)![lang].name;
    const msg = [
      `${m.hello}, ${shop.name[lang]}!`,
      m.name + ": " + f.name.trim(),
      `${m.item}: ${item} × ${f.qty || 1}`,
      f.date && m.date + ": " + f.date.split("-").reverse().join("-"),
      f.note.trim() && m.note + ": " + f.note.trim(),
    ].filter(Boolean).join("\n");
    const url = `https://wa.me/${shop.phoneIntl}?text=${encodeURIComponent(msg)}`;
    setLink(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="order">
      <ClickSpark sparkColor="#f6a91b" sparkSize={12} sparkRadius={26} sparkCount={9}>
        <div className="in o">
          <div className="oi">
            <h2 data-rv>{t.title}</h2>
            <p>{t.text}</p>
          </div>
          <form onSubmit={send}>
            <label>{t.name}<input id="oname" required pattern=".*\S.*" autoComplete="name" value={f.name} onChange={on("name")} /></label>
            <div className="r">
              <label>{t.item}<select id="oitem" value={f.item} onChange={on("item")}>{services.map((s) => <option key={s.photo} value={s.photo}>{s[lang].name}</option>)}</select></label>
              <label>{t.qty}<input id="oqty" type="number" min={1} max={99} inputMode="numeric" value={f.qty} onChange={on("qty")} /></label>
            </div>
            <label>{t.date}<input id="odate" type="date" min={today} value={f.date} onChange={on("date")} /></label>
            <label>{t.note}<textarea id="onote" rows={3} placeholder={t.hint} value={f.note} onChange={on("note")} /></label>
            <button className="btn big" type="submit">{t.send}</button>
            <p className="sent" role="status">{link && <>{t.failed}{" "}<a href={link} target="_blank" rel="noopener">{t.retry}</a></>}</p>
          </form>
        </div>
      </ClickSpark>
    </section>
  );
}
