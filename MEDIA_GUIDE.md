# Media & Documentary Integration Guide

This guide explains how to replace schematic placeholders with verified historical photographs, archival video clips, permitted YouTube embeds, and your completed documentary MP4.

---

## 1. Where to Source Authentic Public-Domain & Official Archival Media

Always verify the licence of every file you download and record its attribution in `src/data/mediaRegistry.js`:

- **Archaeological Survey of India (ASI)**: <https://asi.nic.in/>
- **National Museum, New Delhi**: <https://www.nationalmuseumindia.gov.in/>
- **Indian Culture Portal (Ministry of Culture)**: <https://indianculture.gov.in/>
- **National Archives of India (Abhilekh Patal)**: <https://www.abhilekh-patal.in/>
- **NFDC – National Film Archive of India (Newsreels)**: <https://nfai.nfdcindia.com/>
- **Constitution of India Digital Archive**: <https://www.constitutionofindia.net/>
- **ISRO Official Missions Archive**: <https://www.isro.gov.in/>
- **Wikimedia Commons**: Search for `Public Domain` or `CC BY / CC BY-SA` photographs of Mohenjo-daro, Sarnath Lion Capital, Qutb Minar, Taj Mahal, Dandi March (1930), and 1947 Independence Day photographs.

---

## 2. Managing & Replacing Historical Photographs

17 curated historical images are already integrated under `public/media/galleries/`:
- `ancient/mohenjo-daro-ruins.jpg`, `ancient/indus-tiger-seal.jpg`, `ancient/indus-valley-sites-map.jpg`
- `empires/ashoka-empire-map.jpg`, `empires/sanchi-stupa-relief.jpg`, `empires/chandragupta-maurya-depiction.jpg`
- `medieval/buland-darwaza-fatehpur-sikri.jpg`, `medieval/taj-mahal-agra.jpg`, `medieval/amber-fort-jaipur.jpg`
- `freedom/east-india-company-money-brothers.jpg`, `freedom/dandi-salt-march-1930.jpg`, `freedom/gandhi-bose-patel-1938.jpg`, `freedom/dandi-march-relief.jpg`
- `independent/independence-1947-red-fort.jpg`, `independent/transfer-of-power-1947.jpg`, `independent/first-assam-ministry-1947.jpg`, `independent/gandhi-funeral-procession-1948.jpg`

To add more photographs or update a file's exact citation:
1. Save your verified `.jpg` or `.webp` image into the matching gallery folder under `public/media/galleries/`.
2. Open `src/data/mediaRegistry.js` and update the corresponding entry's `src`, `creatorOrArchive`, `sourceUrl`, and `licence`:
   ```js
   {
     id: 'ancient-great-bath',
     galleryId: 'ancient',
     type: 'image',
     src: 'media/galleries/ancient/mohenjo-daro-great-bath.jpg', // <-- replace null with path
     sourceUrl: 'https://commons.wikimedia.org/wiki/File:YOUR_VERIFIED_FILE',
     licence: { en: 'CC BY-SA 4.0 (Photographer Name)', hi: 'CC BY-SA 4.0' },
     // ...
   }
   ```

> **Quick Demo Tip**: Every exhibit card also has a **"Test Local Image"** / **"Test Local Video"** button so you can preview files directly from your computer during a presentation without modifying code.

---

## 3. Adding Archival Video Clips or Permitted YouTube Embeds

### Option A: Local HTML5 Video (`.mp4` / `.webm`)
1. Copy your clip into `public/media/galleries/freedom/freedom-archival-clip.mp4` (or `independent/republic-archival-clip.mp4`).
2. In `src/data/mediaRegistry.js`, set `type: 'video'` and `src: 'media/galleries/freedom/freedom-archival-clip.mp4'`.

### Option B: Permitted YouTube Embed
1. Verify the video allows external embedding and originates from an official/permitted archival channel.
2. In `src/data/mediaRegistry.js`, change the item's `type` and `youtubeId`:
   ```js
   type: 'youtube',
   youtubeId: 'YOUR_11_CHAR_YOUTUBE_ID',
   ```

---

## 4. Adding Your Completed Documentary MP4 (`INDIA – THE JOURNEY THROUGH TIME`)

You have **three ways** to run your finished 2–3 minute MP4 documentary in the Documentary Theatre:

### Method 1: Drop into `src/assets/documentary/` (Zero Code Edits)
1. Copy your completed `.mp4` or `.webm` file into `src/assets/documentary/`.
2. Vite automatically bundles/serves it and switches the Documentary Theatre from the Interactive Storyboard Preview to your MP4 video.

### Method 2: Place in `public/media/documentary/` (Recommended for Large MP4 Files)
1. Save your video as `public/media/documentary/india-journey-through-time.mp4` (and optionally replace `poster.svg` or update `defaultPosterPath` to `poster.jpg`).
2. Open `src/data/documentaryData.js` and change `useBundledMp4: false` to:
   ```js
   useBundledMp4: true,
   ```

### Method 3: Live Browser Upload (No Rebuild Needed)
Click **"Load Local MP4"** directly in the top-right bar of the Documentary Theatre and select any `.mp4` file from your computer for immediate classroom playback with subtitles and chapter navigation.

### Customizing Subtitles & Chapter Timestamps
- English captions: `public/media/documentary/subtitles-en.vtt`
- Hindi captions: `public/media/documentary/subtitles-hi.vtt`
- Chapter markers & scene descriptions: `DOCUMENTARY_CHAPTERS` inside `src/data/documentaryData.js`
