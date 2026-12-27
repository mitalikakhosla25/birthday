# How to Personalise Piyuuu's 16th Birthday Scrapbook

Everything you need to customise is organized in just **3 simple places**:

## 1. Replace or Add Photographs (`public/photos/`)
- All 8 photos from your `pics/` folder have already been copied into `public/photos/` (and the adorable toddler birthday cake photo was rotated upright automatically!).
- To swap a photo: drop your new image into `public/photos/` (for example, `my-photo.jpg`).
- Then update the `src` path (like `'/photos/my-photo.jpg'`) inside `src/data/scrapbookData.ts`.

| File in `public/photos/` | Description |
|---|---|
| `sisters-together.jpg` | Both sisters together (hero & gallery) |
| `baby-birthday.jpg` | Toddler birthday cake photo (rotated upright!) |
| `little-knight.jpg` | Childhood photo beside the knight armor |
| `riverside-bloom.jpg` | Pink embroidered shirt by the river |
| `sunset-swing.jpg` | Golden hour swing overlooking the valley |
| `mountain-sunglasses.jpg` | Mountain selfie in sunglasses |
| `windy-smile.jpg` | Candid mountain smile |
| `mountain-fence.jpg` | Standing by the white picket fence |

## 2. Edit All Text, Letter, 16 Reasons & Gifts (`src/data/scrapbookData.ts`)
Open `src/data/scrapbookData.ts` in any editor to update:
- `BIRTHDAY_CONFIG` — Sister's name, subtitle, signature, song title & dedication.
- `SCRAPBOOK_PHOTOS` — Titles, captions, dates, locations, Polaroid tilt, tape color & stickers.
- `BIRTHDAY_LETTER` — Greeting, every paragraph, signature & postscript.
- `SIXTEEN_THINGS` — All 16 interactive note cards.
- `GIFT_SURPRISES` — The 4 gift boxes, vouchers, codes, and throwback image.
- `FINAL_MESSAGE` — Closing birthday message & candle-wish text.

## 3. Add Your Own Song (`public/music/song.mp3`)
- Save any `.mp3` file as `public/music/song.mp3`.
- Update `featuredSong.title` and `featuredSong.artist` in `src/data/scrapbookData.ts`.
- Until you add `song.mp3`, the music player automatically plays a gentle built-in music-box birthday lullaby when she taps **Play**! (Audio never autoplays before she clicks.)

## Running the Website Locally
```bash
npm install
npm run dev
```
To create a production build to host on Vercel, Netlify, or GitHub Pages:
```bash
npm run build
```
