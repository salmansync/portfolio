# Salman Farsi | Creator · Developer · Engineer

Personal portfolio website built with **Next.js (App Router)**, **Tailwind CSS**, and custom CSS/JS theme synchronization (`themeSync.ts`). Designed for fast rendering, smooth scrolling, and crisp dark/light mode consistency.

> **LinkedIn:** [in/salmansync](https://www.linkedin.com/in/salmansync/) · **YouTube:** [@sunixzo](https://www.youtube.com/@sunixzo)

---

## ✨ Key Features

- **Hero (`Hero.jsx`)**
  - Hanging ID card with spring-physics tilt, hover swing, and live Dhaka clock (`Asia/Dhaka`).
  - Sequential multi-bot cursor choreography (photo upload, role pill, bio-box sketch, typing effect, and button sketch).
- **About (`AboutSection.jsx`)**
  - Click-to-arm **radial hover dissolve portrait** (`155px` mask radius / `310px` brush ring) revealing a secondary photo underneath.
  - Multi-line formatted tabs (`whitespace-pre-line`) for **Skills**, **Experience**, and **Education**.
- **Why Me (`WhyMe.jsx`)**
  - Category filters: All, Academic Honors (2×), NSDA Level-3 (3×), Bootcamps & IA (Loading), Competitions.
  - High-contrast white status pills (`bg-white text-[#09090b]`) with glowing accent dots (`emerald` `#22c55e`, `red` `#ef4444`, `amber` `#f59e0b`).
  - Centered **lightbox modal** (`max-w-3xl`) displaying unclipped certificates (`object-contain`), **double-click to zoom** (`scale(1)` ↔ `scale(1.75)` inside a pannable `overflow-auto` container), plus `ESC` and backdrop close.
  - **Moments in My Life** gallery grid sharing the same lightbox.
- **Contact (`Contact.jsx`)**
  - Scroll/nav-triggered animated email form (`mailto:salmansync.now@gmail.com`).
  - Smooth SVG perimeter-tracing `BUILD` cursor loop (no external image dependencies).
- **Header (`Header.jsx`)**
  - Fixed glass navbar with `SALMANSYNC` bat logo, active section tracking, `ThemeToggle`, mobile drawer, and direct CV download.

---

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS + CSS custom properties (`globals.css`)
- **Theme Sync:** `themeSync.ts` for light/dark exception handling
- **Graphics:** Inline SVGs + local optimized assets under `public/`

---

## 📁 Project Structure

```text
├── public/
│   ├── about/
│   │   ├── salman-primary.jpg       # Primary About portrait (dissolves on hover)
│   │   └── salman-alt.jpg           # Secondary portrait (revealed under dissolve)
│   ├── certificates/
│   │   └── <id>.jpg                 # Certificate thumbnails & lightbox previews
│   ├── cv/
│   │   └── Md_Salman_Farsi_CV.pdf   # Downloadable CV linked in Header
│   ├── gallery/
│   │   └── <id>.jpg                 # "Moments in my life" gallery cards
│   └── images/
│       └── profile.jpg              # Hanging ID card portrait in Hero
└── src/
    ├── components/
    │   ├── AboutSection.jsx         # Dissolve portrait + tabbed profile
    │   ├── Contact.jsx              # Animated email form + SVG BUILD cursor
    │   ├── Header.jsx               # Navbar, ThemeToggle & CV download
    │   ├── Hero.jsx                 # Spring-physics ID card + bot choreography
    │   ├── ThemeToggle.jsx          # Dark/light mode switch
    │   └── WhyMe.jsx                # Certificates, filters, gallery & zoom lightbox
    └── data/
        ├── aboutData.js             # Bio, tabs copy & /about/ image paths
        ├── heroData.js              # Hero copy, stats & /images/profile.jpg path
        └── whyMeData.js             # Certificates, highlights & /gallery/ paths
```

---

## Asset Mapping (`public/`)

In Next.js, files inside `public/` are served from the root (`/`) — omit the `public/` prefix in data files:

| Component          | Data Key                       | Disk Location                      | Fallback             |
| ------------------ | ------------------------------ | ---------------------------------- | -------------------- |
| `Hero.jsx`         | `heroData.badge.photo`         | `public/images/profile.jpg`        | Initials (`MSF`)     |
| `AboutSection.jsx` | `ABOUT_PROFILE.primaryImage`   | `public/about/salman-primary.jpg`  | Layer 01 placeholder |
| `AboutSection.jsx` | `ABOUT_PROFILE.secondaryImage` | `public/about/salman-alt.jpg`      | Layer 02 placeholder |
| `Header.jsx`       | Direct `<a href>`              | `public/cv/Md_Salman_Farsi_CV.pdf` | —                    |
| `WhyMe.jsx`        | `CERTIFICATES[i].image`        | `public/certificates/<id>.jpg`     | Loading / slot card  |
| `WhyMe.jsx`        | `LIFE_GALLERY[i].image`        | `public/gallery/<id>.jpg`          | Tag placeholder      |

_`Contact.jsx` is built with pure inline SVGs and needs no image files._

---

## Theme & Design Tokens

Managed across `globals.css` and `themeSync.ts`:

| Token / Element     | Value                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Dark Canvas         | `#09090b`                                                                                                                       |
| Light Canvas        | `#1f2226`                                                                                                                       |
| Navigation / Header | `#09090b`                                                                                                                       |
| Cards               | `#121216`                                                                                                                       |
| Contact Form        | `#f6f4ec`                                                                                                                       |
| Live Indicator      | `#22c55e`                                                                                                                       |
| Logo & Accents      | White bat logo/glow, black `BUILD` corners/cursor with white outlines, black-ink text on location pills and light-mode elements |

---

## Performance & UX Optimizations

- **Scroll Smoothness:** Removed `loading="lazy"` on card grids (`decoding="async"`, `fetchPriority="high"` on top certificates), removed `content-visibility: auto` on grids to prevent reverse-scroll flashes, and applied `overflow-anchor: none`.
- **Lighter Repaints:** Dropped `backdrop-blur-md` on grid badges/cards, replaced `hover:-translate-y-0.5` with border/shadow hover states, and kept fixed `aspect-[16/10]` / `aspect-[4/3]` containers to avoid layout shift.
- **Snappy Interactions:** Added `touch-action: manipulation` on buttons/links and replaced `transition-all` with targeted `150ms` transitions.
- **Reliable Zoom:** Uses inline `transform: scale(1.75)` on double-click with `e.stopPropagation()` and resets zoom state on modal open/close.

---

## Getting Started

```bash
# 1. Clone the repository
git clone [https://github.com/salmansync/](https://github.com/salmansync/)<repo-name>.git
cd <repo-name>

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build & run production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👤 Author

**Md. Salman Farsi** (`@salmansync`)
8th-Semester Diploma in Computer Science & Technology · Govt. Graphic Arts Institute, Dhaka
Email: `salmansync.now@gmail.com`

---

## 📄 License

This project is open for personal inspiration and reference. Please credit if reusing the design or code structure.
