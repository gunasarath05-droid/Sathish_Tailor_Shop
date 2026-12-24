import Header from "./Header";
import Hero from "./Hero";
import Services from "./Services";
import Making from "./Making";
import Story from "./Story";
import Gallery from "./Gallery";
import Order from "./Order";
import Visit from "./Visit";
import type { Lang } from "@/data/shop";

export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} />
      <main id="top">
        <Hero lang={lang} />
        <Services lang={lang} />
        <Making lang={lang} />
        <Story lang={lang} />
        <Gallery lang={lang} />
        <Order lang={lang} />
        <Visit lang={lang} />
      </main>
    </>
  );
}
