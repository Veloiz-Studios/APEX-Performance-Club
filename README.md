# APEX Performance Club — Premium Business Website
### Flagship Portfolio Project by Veloiz Studios

![APEX Performance Club Banner](/public/images/og-image.webp)

A complete, premium, multi-page business website developed for **APEX Performance Club**, a fictional luxury performance fitness club. 

This project demonstrates the full capabilities of **Veloiz Studios' Business Website Package**, featuring bespoke editorial design, data-driven architecture, advanced GSAP scroll animations, and static hosting optimization.

---

## ⚡ Brand Statement & Philosophy
> **"BUILT FOR MORE. MADE FOR THE NEXT LEVEL."**  
> *Train with purpose. Build strength. Discover what you're capable of.*

- **Brand Aesthetic:** Dark, minimal, athletic, confident, disciplined, editorial, and performance-focused.
- **Colour Palette:**
  - Primary Background: `#111315`
  - Secondary Surface: `#202326`
  - Accent (Electric Lime): `#B9FF45`
  - Primary Text: `#F4F4F0`
  - Secondary Text: `#A5A7A8`
  - Architectural Borders: `#333638`

---

## 🚀 Key Features

### 1. 10 Complete Website Routes
1. `/` — Conversion-focused homepage with 10 structured sections.
2. `/experience` — Signature cinematic 7-scene scroll-controlled video journey.
3. `/about` — Brand storytelling, philosophy, and training standards.
4. `/programs` — In-depth breakdown of 6 signature training disciplines.
5. `/trainers` — High-performance trainer directory.
6. `/trainers/[slug]` — Reusable dynamic profile templates with static generation.
7. `/transformations` — Fictional member trajectory gallery.
8. `/transformations/[slug]` — Reusable member story templates with static generation.
9. `/membership` — Capped membership tier breakdown, comparison matrix, and FAQs.
10. `/contact` — Client-side validated consultation form with prototype state.

### 2. Signature Cinematic Experience (`/experience`)
- GSAP `ScrollTrigger` video timeline scrubbing mapped to `video.currentTime`.
- 7 discrete narrative scenes with dynamic HUD indicators and scene progress bars.
- Resilient fallback state machine: if the video is missing, on mobile devices, or under `prefers-reduced-motion`, it gracefully transitions through high-resolution editorial photography.

### 3. Data-Driven Architecture
All content is strictly separated into typed TypeScript models:
- `src/data/trainers.ts`
- `src/data/programs.ts`
- `src/data/transformations.ts`
- `src/data/testimonials.ts`
- `src/data/membership.ts`
- `src/config/site.ts`

### 4. Static Export & Cloudflare Pages Ready
- Configured with `output: "export"` in `next.config.mjs`.
- Fully pre-rendered static HTML/CSS/JS in `out/`.
- Zero server actions, zero backend APIs, and zero databases.

---

## 🛠️ Technology Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Scroll Animation:** GSAP + GSAP ScrollTrigger
- **UI Motion:** Framer Motion
- **Icons:** Lucide React

---

## 💻 Getting Started Locally

```bash
# Clone the repository
git clone https://github.com/Veloiz-Studios/APEX-Performance-Club.git

# Navigate into directory
cd APEX-Performance-Club

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

### Production Static Build
```bash
npm run build
```
The static export will be generated in the `out/` directory, ready to deploy to Cloudflare Pages, Vercel, Netlify, or any static hosting service.

---

## 📌 Disclaimer & Portfolio Notice
APEX Performance Club is a concept portfolio project created by **Veloiz Studios** to demonstrate the capabilities of the Business Website package. All trainer profiles, member transformation stories, testimonials, and contact points are fictional sample representations created for demonstration purposes.
