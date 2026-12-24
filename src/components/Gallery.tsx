import { gallery, type Lang } from "@/data/shop";
import { text } from "@/data/text";

/** Shows only when photos are listed in src/data/shop.ts */
export default function Gallery({ lang }: { lang: Lang }) {
  const t = text[lang].gallery;
  if (!gallery.length) return null;
  return (
    <section id="gallery">
      <div className="in"><h2>{t.title}</h2></div>
      <div className="rail" tabIndex={0} aria-label={t.label}>
        {gallery.map((g) => <figure key={g.src}><img src={"/" + g.src} alt={g[lang]} loading="lazy" /><figcaption>{g[lang]}</figcaption></figure>)}
      </div>
    </section>
  );
}
