"use client";
import { useEffect, useState } from "react";
import ClickSpark from "./reactbits/ClickSpark";
import Magnet from "./reactbits/Magnet";
import { items, shop } from "@/data/shop";

const blank = { name: "", item: items[0], qty: "1", date: "", note: "" };
const KEY = "order-draft";

export default function Order() {
  const [f, setF] = useState(blank);
  const [today, setToday] = useState("");
  const [loaded, setLoaded] = useState(false);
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

  const on = (k: keyof typeof blank) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const msg = [
    `வணக்கம், ${shop.name}!`,
    f.name.trim() && "பெயர்: " + f.name.trim(),
    `தைக்க: ${f.item} × ${f.qty || 1}`,
    f.date && "தேவைப்படும் தேதி: " + f.date.split("-").reverse().join("-"),
    f.note.trim() && "விவரம்: " + f.note.trim(),
  ].filter(Boolean).join("\n");

  return (
    <section id="order">
      <ClickSpark sparkColor="#f6a91b" sparkSize={12} sparkRadius={26} sparkCount={9}>
        <div className="in o">
          <div>
            <h2 data-rv>என்ன தைக்க வேண்டும், சொல்லுங்கள்</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <label>உங்கள் பெயர்<input id="oname" autoComplete="name" value={f.name} onChange={on("name")} /></label>
              <div className="r">
                <label>என்ன தைக்க வேண்டும்<select id="oitem" value={f.item} onChange={on("item")}>{items.map((i) => <option key={i}>{i}</option>)}</select></label>
                <label>எத்தனை<input id="oqty" type="number" min={1} max={99} inputMode="numeric" value={f.qty} onChange={on("qty")} /></label>
              </div>
              <label>எப்போது வேண்டும்<input id="odate" type="date" min={today} value={f.date} onChange={on("date")} /></label>
              <label>வேறு விவரம்<textarea id="onote" rows={3} placeholder="நெக் டிசைன், லைனிங், அளவு…" value={f.note} onChange={on("note")} /></label>
            </form>
          </div>
          <div className="slip" data-rv>
            <h3>உங்கள் மெசேஜ்</h3>
            <pre>{msg}</pre>
            <Magnet padding={40} magnetStrength={8} wrapperClassName="full"><a className="btn" target="_blank" rel="noopener" href={`https://wa.me/${shop.phoneIntl}?text=${encodeURIComponent(msg)}`}>WhatsApp-இல் அனுப்ப</a></Magnet>
            <small>WhatsApp திறந்ததும் Send அழுத்துங்கள். டிசைன் படத்தையும் அங்கேயே அனுப்பலாம்.</small>
          </div>
        </div>
      </ClickSpark>
    </section>
  );
}
