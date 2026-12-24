import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anek-tamil";
import "@fontsource/tiro-tamil";
import "lenis/dist/lenis.css";
import "@/app/globals.css";
import SmoothScroll from "./SmoothScroll";
import { shop, site, type Lang } from "@/data/shop";
import { text } from "@/data/text";

export const viewport: Viewport = { themeColor: "#5c0812" };

export function metadataFor(lang: Lang): Metadata {
  const { title, description, home } = text[lang];
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: home, languages: { ta: text.ta.home, en: text.en.home, "x-default": text.ta.home } },
    openGraph: { url: home, siteName: shop.name.en, images: ["/og.jpg"], locale: lang === "ta" ? "ta_IN" : "en_IN", type: "website" },
  };
}

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": site + "/#shop",
  name: shop.name.en,
  alternateName: shop.name.ta,
  url: site + "/",
  image: site + "/og.jpg",
  telephone: "+" + shop.phoneIntl,
  email: shop.email,
  address: { "@type": "PostalAddress", addressLocality: "Kallagam", addressRegion: "Tamil Nadu", postalCode: "621653", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: shop.geo.lat, longitude: shop.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: week, opens: "08:00", closes: "20:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "08:00", closes: "16:00" },
  ],
  sameAs: ["https://www.instagram.com/" + shop.instagram + "/"],
};

/** The whole <html>, shared by the Tamil and English layouts. */
export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body>
        {children}
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
