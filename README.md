# BHARAT – The Digital History Museum

**Explore India's Past. Experience Its History. Discover Its Legacy.**

An interactive, bilingual (`EN | हिंदी`) Indian History Digital Museum built with **React**, **Vite**, **HTML5**, **CSS3**, **Three.js**, **Lucide Icons**, and **`@svg-maps/india`**. Designed as a cinematic, museum-grade academic exhibition covering five millennia of Indian civilization—from the Indus Valley Civilization to the Constitution of India and modern space exploration.

---

## Key Features

- **Cinematic Museum Entrance**: Full-screen dark-navy & gold/cyan holographic stage with a Three.js atmospheric field, animated holographic map of India, pause/resume motion control, and clickable floating artefact chips.
- **Five Historical Galleries**:
  1. **Ancient India** (*प्राचीन भारत*): Indus Valley Civilization, Harappa & Mohenjo-daro, urban planning & drainage, Lothal maritime trade, Dholavira, archaeological discoveries.
  2. **Great Empires** (*महान साम्राज्य*): Mauryan Empire, Chandragupta Maurya & Kautilya, Emperor Ashoka & Kalinga War, Dhamma edicts, Gupta classical age & Aryabhata.
  3. **Medieval India** (*मध्यकालीन भारत*): Delhi Sultanate, Mughal Empire, architectural milestones (Qutb Minar, Humayun's Tomb, Fatehpur Sikri, Taj Mahal), miniature art, literature & Bhakti/Sufi culture.
  4. **Freedom Struggle** (*स्वतंत्रता संग्राम*): Revolt of 1857, Mahatma Gandhi & Dandi Salt March (1930), Bhagat Singh, Subhas Chandra Bose & Azad Hind Fauj, Quit India movement.
  5. **Independent India** (*स्वतंत्र भारत*): Independence in 1947, Partition & princely state integration, Constitution of 1950 (Dr. B.R. Ambedkar), ISRO space milestones (Aryabhata to Chandrayaan-3), and modern digital India.
- **Honest Media & Archival Attribution System**: Reusable `<MediaExhibit />` component + native `<dialog>` **Image Lightbox** supporting local historical photographs, maps, and artworks (17 curated images integrated across all 5 galleries), HTML5 `<video>`, and privacy-enhanced YouTube embeds (`youtube-nocookie.com`) with Title, Period, Creator/Archive, Source URL, Licence, and Caption. Artistic depictions and unsupplied video slots are explicitly labelled so they are never confused with archival photographs.
- **Interactive Documentary Theatre (`INDIA – THE JOURNEY THROUGH TIME`)**: 2:40 player with Play/Pause, seekable timeline, 5 clickable chapter markers, `EN | हिंदी` selector, synchronized WebVTT subtitles (`subtitles-en.vtt` & `subtitles-hi.vtt`), fullscreen, playback speed, interactive canvas storyboard preview, and instant **"Load Local MP4"** button.
- **3D Artefact Explorer**: Interactive Three.js WebGL models (Indus Seal, Sarnath 24-spoke Dharmachakra, Mughal Brass Astrolabe, Swadeshi Charkha, Aryabhata Satellite) with pointer-drag orbit, zoom, wireframe holographic scan toggle, and clear educational reconstruction labelling.
- **Interactive Timeline, Historical Map & Quiz**: Era-filtered timeline, 15-site clickable historical map of India, and a 10-question bilingual quiz with instant historical explanations and final curator score.

---

## Project Folder Structure

```text
bharat/
├── index.html                        # Document shell + Google Fonts (Cinzel, Plus Jakarta Sans, Noto Sans Devanagari)
├── package.json                      # Project dependencies (react, three, lucide-react, @svg-maps/india, vite)
├── vite.config.js                    # Vite build config (base: './' + manualChunks)
├── README.md                         # Setup, architecture, and hosting guide
├── MEDIA_GUIDE.md                    # Step-by-step guide to adding real photos, archival clips & MP4 documentary
├── .github/workflows/deploy.yml      # Optional GitHub Pages auto-deploy workflow
├── public/
│   └── media/
│       ├── documentary/
│       │   ├── poster.svg            # Documentary poster thumbnail
│       │   ├── subtitles-en.vtt      # Synchronized English WebVTT captions
│       │   └── subtitles-hi.vtt      # Synchronized Hindi WebVTT captions
│       └── galleries/                # Drop-in folders for verified historical photos & videos
│           ├── ancient/
│           ├── empires/
│           ├── medieval/
│           ├── freedom/
│           └── independent/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/documentary/           # Alternative auto-detected folder for your documentary MP4
    ├── i18n/
    │   ├── LanguageContext.jsx       # EN | हिंदी state & HTML lang synchronization
    │   └── translations.js           # Bilingual UI dictionary
    ├── styles/
    │   ├── tokens.css                # Palette (#071426, #0B1930, #D6AD60, #42D9E8, #F4F4F4) & fonts
    │   ├── base.css                  # Reset, accessibility, native <dialog> top-layer scroll rules
    │   ├── layout.css                # Responsive header, mobile drawer, sections, footer
    │   └── museum.css                # Glassmorphism cards, tabs, theatre, map, quiz, lightbox
    ├── data/
    │   ├── mediaRegistry.js          # Central media metadata & file path registry
    │   ├── galleriesData.js          # 5 historical galleries (intros, personalities, timelines, facts, sources)
    │   ├── timelineData.js           # Master interactive timeline milestones
    │   ├── mapData.js                # @svg-maps/india integration + 15 historical site coordinates
    │   ├── artefactsData.js          # 5 3D artefact descriptions & metadata
    │   ├── documentaryData.js        # Documentary config, 5 chapters & synchronized subtitle cues
    │   └── quizData.js               # 10 bilingual MCQ quiz questions
    ├── utils/
    │   └── scrollToSection.js
    └── components/
        ├── common/                   # MediaExhibit, ImageLightbox, SchematicPlate, BackToTop
        ├── layout/                   # MuseumHeader, MuseumFooter
        ├── hero/                     # MuseumHero, HeroCanvas3D, HolographicIndiaMap
        ├── galleries/                # GalleriesSection, PersonalityCard
        ├── timeline/                 # InteractiveTimeline
        ├── map/                      # HistoricalMapSection
        ├── artefacts/                # ArtefactExplorer, ArtefactViewer3D
        ├── documentary/              # DocumentaryTheatre
        └── quiz/                     # HistoricalQuiz
```

---

## Running Locally

Prerequisites: **Node.js 18+** (or 20+/24+) and **npm**.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).
3. Build for production and preview locally:
   ```bash
   npm run build
   npm run preview
   ```

---

## Adding Real Photographs, Archival Videos & Your Documentary MP4

See **[MEDIA_GUIDE.md](./MEDIA_GUIDE.md)** for complete instructions on:
- Replacing placeholder plates with real public-domain or properly licensed historical photographs and videos
- Testing local photos/videos directly in the browser before committing files
- Embedding permitted YouTube archival footage safely
- Adding your own completed 2–3 minute MP4 documentary (`INDIA – THE JOURNEY THROUGH TIME`)

---

## Free Hosting Instructions (GitHub Pages & Other Free Static Hosts)

`vite.config.js` is already configured with `base: './'`, so built assets work out of the box on both root domains and GitHub Pages project subpaths (`https://<username>.github.io/<repo-name>/`).

### Option 1: GitHub Pages (Automated via Included Workflow)
1. Push this project to a GitHub repository (`main` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow file `.github/workflows/deploy.yml` automatically builds (`npm run build`) and deploys `dist/` whenever you push to `main`.

### Option 2: Netlify / Vercel / Cloudflare Pages (Free Tier)
- **Build command**: `npm run build`
- **Publish / Output directory**: `dist`
- No environment variables or paid APIs required.

---

## Academic & Archival Disclaimer

This exhibition distinguishes strictly between **verified archival media** and **educational visualizations**:
- Unsupplied image/video slots render schematic museum plates rather than fabricating archival photographs.
- Interactive 3D models in the **3D Artefact Explorer** are schematic geometric reconstructions for educational study.
- Always verify item-level licences (Public Domain / Creative Commons / Institutional Archive permission) when supplying historical images or newsreel footage.
