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
- The title and lead enter on load. The research panel enters once when it comes into view, with a brief blue edge to draw attention to the results. These effects respect reduced-motion preferences; navigation stays instant.
- Two decorative topic cursors cross the sides of the introduction once on mouse-capable desktops. They do not intercept input, and touch layouts and reduced-motion users do not see them.
- Project filters expose selection state. The certificate dialog supports Escape, trapped keyboard focus, and focus restoration. The mobile menu supports Escape and scrolling on short screens.
- Section navigation uses native anchor links without animated page scrolling, so mobile menu closure cannot interrupt the jump to its destination.

---

## Replacing assets

### CV PDF
Replace `public/cv/CV_Ahmad_Naufal_Farras_5054241038-2.pdf` with the compiled RenderCV PDF. Keep the path so existing links and bookmarks still resolve.

### Project links
Edit `src/data/projects.ts`, set `links.github`, `links.demo`, or `links.paper`.

---

## Deploy to GitHub Pages

Push the verified changes to `master`. `.github/workflows/deploy.yml` builds the site and publishes it at https://eycoo.github.io/portfolio/.
