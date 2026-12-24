import BlouseDrawing from "./BlouseDrawing";
import MakingVideo from "./MakingVideo";
import { makingVideo, type Lang } from "@/data/shop";

export default function Making({ lang }: { lang: Lang }) {
  return makingVideo ? <MakingVideo lang={lang} /> : <BlouseDrawing lang={lang} />;
}
