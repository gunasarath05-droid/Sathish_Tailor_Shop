import type { ImgHTMLAttributes } from "react";
import photos from "@/data/photos.json";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & { name: string; sizes: string };

/** Picture from public/photos. The browser takes the smallest WebP that is sharp enough.
 *  The widths are made by scripts/optimize-photos.mjs: change both together. */
export default function Photo({ name, alt = "", ...rest }: Props) {
  const { w, h } = photos.find((p) => p.name === name)!;
  const widths = [480, 680, ...(w > 1200 ? [1100] : []), w];
  return <img {...rest} alt={alt} width={w} height={h} srcSet={widths.map((x) => `/photos/${name}-${x}.webp ${x}w`).join(", ")} src={`/photos/${name}-${w}.webp`} />;
}
