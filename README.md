# Ahmad Naufal Farras | AI Engineer Portfolio

Live: **https://eycoo.github.io/portfolio/**

Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + react-i18next

---

## Local development

```bash
npm install
npm run dev        # → http://localhost:5173/portfolio/
```

## Build & preview

```bash
npm run build
npm run preview    # → http://localhost:4173/portfolio/
```


## Interface

- Indonesian is the default; the language control switches to English and updates the document language.
- The Mole UI reference informs the centered opening, charcoal surfaces, and blue action color. The featured research panel uses reported evaluation results rather than a product mockup.
- Inter Tight keeps long titles compact, and Inter is the body font. Blue distinguishes the primary action and featured results from neutral reading surfaces.
- The page moves from a centered introduction to a research panel and scannable project and experience lists. At narrower widths, the panel stacks without hiding results.
- Each section occupies at least one viewport below the fixed navigation. Native proximity snapping settles near section boundaries without blocking scrolling through long sections.
- The bottom track shows reading progress. In the intro, projects, and skills, three decorative cursors run a short sequence with pauses and label changes. Scrolling shifts the scene with the section. The cursors never intercept input and stay hidden with touch or reduced motion.
- The title and research panel enter once. Reduced motion disables those effects and scroll snapping while keeping the same content and links.
- Project filters, the certificate dialog, the mobile menu, and deep links remain usable with keyboard and touch.

---

## Replacing assets

### CV PDF
Replace `public/cv/CV_Ahmad_Naufal_Farras_5054241038-2.pdf` with the compiled RenderCV PDF. Keep the path so existing links and bookmarks still resolve.

### Project links
Edit `src/data/projects.ts`, set `links.github`, `links.demo`, or `links.paper`.

---

## Deploy to GitHub Pages

Push the verified changes to `master`. `.github/workflows/deploy.yml` builds the site and publishes it at https://eycoo.github.io/portfolio/.
