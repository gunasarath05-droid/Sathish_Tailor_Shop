"use client";
import { useEffect, useState } from "react";
import { shop } from "@/data/shop";

const isOpen = () => {
  const t = new Date(Date.now() + 5.5 * 36e5); // India time
  const h = t.getUTCHours() + t.getUTCMinutes() / 60;
  return h >= 8 && h < (t.getUTCDay() ? 20.5 : 16);
};

export default function Visit() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOpen(isOpen());
    const id = setInterval(() => setOpen(isOpen()), 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <section id="visit">
        <div className="in v">
          <div>
            <h2 data-rv>கடைக்கு வாருங்கள்</h2>
            <p>{shop.name}<br />கல்லகம், தமிழ்நாடு 621653</p>
            <div className="acts"><a className="btn" href={shop.maps} target="_blank" rel="noopener">Google Maps-இல் திறக்க</a><a className="btn b" href={"tel:+" + shop.phoneIntl}>{shop.phone}</a></div>
          </div>
          <div>
            <p id="now">{open === null ? "\u00a0" : open ? "இப்போது கடை திறந்திருக்கிறது" : "இப்போது கடை மூடியிருக்கிறது"}</p>
            <dl><div><dt>திங்கள் – சனி</dt><dd>காலை 8 – இரவு 8:30</dd></div><div><dt>ஞாயிறு</dt><dd>காலை 8 – மாலை 4</dd></div></dl>
          </div>
        </div>
      </section>
      <footer><div className="in"><span>சதீஷ் Tailor Shop, கல்லகம்</span><a href={`https://www.instagram.com/${shop.instagram}/`} target="_blank" rel="noopener">Instagram: @{shop.instagram}</a><a href={"mailto:" + shop.email}>{shop.email}</a></div></footer>
      <nav className="bar" aria-label="தொடர்பு"><a className="btn" href="#order">ஆர்டர்</a><a className="btn" href={"tel:+" + shop.phoneIntl}>அழைக்க</a></nav>
    </>
  );
}
