import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anek-tamil";
import "@fontsource/tiro-tamil";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { shop } from "@/data/shop";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sathishtailor.vercel.app"),
  title: "Sathish Tailor Shop, Kallagam | சதீஷ் டெய்லர் ஷாப், கல்லகம்",
  description:
    "Ladies and gents tailor in Kallagam: blouse, bridal blouse, chudidhar, shirt, pant, uniform stitching and alterations. Order on WhatsApp: 95515 48148.",
  openGraph: { images: ["/og.jpg"], locale: "ta_IN", type: "website" },
};
export const viewport: Viewport = { themeColor: "#5c0812" };

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: shop.nameEn,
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta">
      <body>
        {children}
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
