import { gallery } from "@/data/shop";

/** Shows only when photos are listed in src/data/shop.ts */
export default function Gallery() {
  if (!gallery.length) return null;
  return (
    <section id="gallery">
      <div className="in"><h2>நாங்கள் தைத்தவை</h2></div>
      <div className="rail" tabIndex={0} aria-label="தைத்த உடைகளின் படங்கள்">
        {gallery.map((g) => <figure key={g.src}><img src={g.src} alt={g.name} loading="lazy" /><figcaption>{g.name}</figcaption></figure>)}
      </div>
    </section>
  );
}
