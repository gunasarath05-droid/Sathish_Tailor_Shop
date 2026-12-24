"use client";
import { useEffect, useState, type FormEvent } from "react";
import ClickSpark from "./reactbits/ClickSpark";
import { items, shop } from "@/data/shop";

const blank = { name: "", item: items[0], qty: "1", date: "", note: "" };
const KEY = "order-draft";

/** Submitting the form opens WhatsApp with the order already written. */
export default function Order() {
  const [f, setF] = useState(blank);
  const [today, setToday] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [link, setLink] = useState("");
  useEffect(() => {
    const d = new Date(), p = (n: number) => String(n).padStart(2, "0");
    setToday(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`);
    try { const s = sessionStorage.getItem(KEY); if (s) setF({ ...blank, ...JSON.parse(s) }); } catch {}
    setLoaded(true);
    const pick = (e: Event) => setF((o) => ({ ...o, item: (e as CustomEvent<string>).detail }));
    window.addEventListener("pick-item", pick);
    return () => window.removeEventListener("pick-item", pick);
  }, []);
  useEffect(() => { if (loaded) try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch {} }, [f, loaded]);

  const on = (k: keyof typeof blank) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setLink(""); };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      `வணக்கம், ${shop.name}!`,
      "பெயர்: " + f.name.trim(),
      `தைக்க: ${f.item} × ${f.qty || 1}`,
      f.date && "தேவைப்படும் தேதி: " + f.date.split("-").reverse().join("-"),
      f.note.trim() && "விவரம்: " + f.note.trim(),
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
            <h2 data-rv>என்ன தைக்க வேண்டும், சொல்லுங்கள்</h2>
            <p>இதை நிரப்பி அனுப்பினால், உங்கள் ஆர்டர் எழுதப்பட்ட நிலையில் WhatsApp திறக்கும். அங்கே Send அழுத்துங்கள். டிசைன் படத்தையும் சேர்த்து அனுப்பலாம்.</p>
          </div>
          <form onSubmit={send}>
            <label>உங்கள் பெயர்<input id="oname" required pattern=".*\S.*" autoComplete="name" value={f.name} onChange={on("name")} /></label>
            <div className="r">
              <label>என்ன தைக்க வேண்டும்<select id="oitem" value={f.item} onChange={on("item")}>{items.map((i) => <option key={i}>{i}</option>)}</select></label>
              <label>எத்தனை<input id="oqty" type="number" min={1} max={99} inputMode="numeric" value={f.qty} onChange={on("qty")} /></label>
            </div>
            <label>எப்போது வேண்டும்<input id="odate" type="date" min={today} value={f.date} onChange={on("date")} /></label>
            <label>வேறு விவரம்<textarea id="onote" rows={3} placeholder="நெக் டிசைன், லைனிங், அளவு…" value={f.note} onChange={on("note")} /></label>
            <button className="btn big" type="submit">WhatsApp-இல் அனுப்ப</button>
            <p className="sent" role="status">{link && <>WhatsApp திறக்கவில்லையா? <a href={link} target="_blank" rel="noopener">இங்கே தொடுங்கள்</a></>}</p>
          </form>
        </div>
      </ClickSpark>
    </section>
  );
}
