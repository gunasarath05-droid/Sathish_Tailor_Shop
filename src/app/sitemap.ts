import type { MetadataRoute } from "next";
import { site } from "@/data/shop";
import { text } from "@/data/text";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { ta: site + text.ta.home, en: site + text.en.home };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
