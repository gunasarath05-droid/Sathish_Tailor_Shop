import BlouseDrawing from "./BlouseDrawing";
import MakingVideo from "./MakingVideo";
import { makingVideo } from "@/data/shop";

export default function Making() {
  return makingVideo ? <MakingVideo src={makingVideo} /> : <BlouseDrawing />;
}
