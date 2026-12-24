# Sathish Tailor Shop website

Next.js + GSAP ScrollTrigger + Lenis + React Bits.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build    # ready site goes to /out
```

## Change details
Phone, services, steps: `src/data/shop.ts`. All other wording: `src/data/text.ts`. Every text has a Tamil (`ta`, shown at `/`) and an English (`en`, shown at `/en/`) version: change both.

Opening hours are in three places: `src/data/text.ts` (shown), `isOpen` in `src/components/Visit.tsx` (open/closed line) and `src/components/Shell.tsx` (Google).

## Photos
`npm run dev` and `npm run build` first download the free Pexels photos listed in `src/data/photos.json` into `public/photos/`. The photo page for any of them is `https://www.pexels.com/photo/<id>/`. If a download fails, the picture in `public/fallback/` is used. Small WebP copies are then made from each `.jpg` by `scripts/optimize-photos.mjs`; the site shows those.

- **Use your own photo:** save it as `public/photos/<name>.jpg` with the same name (hero, blouse, shirt ...). It is never overwritten.
- **Show clothes you stitched:** put photos in `public/gallery/` (portrait 4:5, 1080x1350) and add one line per photo to `gallery` in `src/data/shop.ts`. The gallery section then appears by itself.

## Blouse video
Save it as `public/making.mp4` and set `makingVideo = "making.mp4"` in `src/data/shop.ts`. Phones use the smaller `public/making-m.mp4`: replace it too, or set `makingVideoMobile = ""`. Both encoding commands are in `src/components/MakingVideo.tsx`.

## Put it online
Import the project in Vercel (or upload `/out` to Netlify). Set `NEXT_PUBLIC_SITE_URL` to your address, e.g. `https://sathishtailor.vercel.app`, so WhatsApp link previews, `sitemap.xml` and `robots.txt` use the right address.

React Bits components in `src/components/reactbits` keep their own licence (LICENSE.md there).
