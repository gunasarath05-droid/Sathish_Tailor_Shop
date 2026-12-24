// Downloads the free Pexels photos listed in src/data/photos.json into public/photos.
// Runs by itself before `npm run dev` and `npm run build`. If a download fails, the
// picture in public/fallback is used and the download is tried again next time.
// To use your own picture: save it as public/photos/<name>.jpg, it is never overwritten.
import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";

const list = JSON.parse(await readFile("src/data/photos.json", "utf8"));
const has = (p) => stat(p).then(() => true, () => false);
await mkdir("public/photos", { recursive: true });

await Promise.all(list.map(async ({ name, id, w, h }) => {
  const out = `public/photos/${name}.jpg`, mark = `public/photos/.${name}.fallback`;
  if ((await has(out)) && !(await has(mark))) return;
  try {
    const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
    const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(30000) });
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error("HTTP " + res.status);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    await rm(mark, { force: true });
    console.log("photo ok      ", name);
  } catch (e) {
    await copyFile(`public/fallback/${name}.jpg`, out);
    await writeFile(mark, "");
    console.log("photo fallback", name, "-", e.message);
  }
}));
