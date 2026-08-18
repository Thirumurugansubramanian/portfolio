# Thirumurugan S — Engineering Portfolio

A dark, "engineering console" themed portfolio built with React, Vite, react-three-fiber (Three.js) and Framer Motion. The visual language leans into your robotics/ROV work — HUD frames, sonar rings, a hairline grid, mono readouts.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/` — deploy that folder to Vercel, Netlify, GitHub Pages, or any static host.

## Add your photo

Drop your headshot into `public/photo.jpg` (must be named exactly `photo.jpg`). The About section
will pick it up automatically. Until you add it, a placeholder frame is shown instead.

## Where to edit content

Almost everything text-based lives in **`src/data.js`** — your bio, projects, internship, skills,
education and achievements. Edit that one file to update copy without touching any component.

A few things worth double-checking / personalizing:

- **Internship description** (`experience` in `src/data.js`): I wrote this based on "full-stack
  intern at Cyprus Innova Tech, built a Student Management System." I framed the stack as
  Java + MySQL + HTML/CSS (matching your resume's skill list) — swap in the real stack/tech
  and any specific features if it was built differently.
- **Social links** (`profile.socials` in `src/data.js`): filled in from the handles on your resume
  (github.com/Thirumurugan, linkedin.com/in/thirumurugan-subramanian, leetcode.com/Thirumurugan) —
  confirm these resolve to your actual profiles.
- **Skill percentages**: the bars in the Skills section use illustrative levels — adjust the
  `level` values in `src/data.js` to whatever feels honest.

## Structure

```
src/
  data.js              ← all content (edit this first)
  App.jsx              ← page assembly + preloader gate
  components/
    Preloader.jsx       ← 3D "dive sequence" loader, counts 1 → 100
    HeroScene.jsx        ← 3D wireframe ROV in the hero background
    Hero.jsx / About.jsx / Projects.jsx / Experience.jsx
    Skills.jsx / Education.jsx / Contact.jsx
```

## Notes

- Fonts (Space Grotesk / Inter / JetBrains Mono) load from Google Fonts via `index.html`.
- The preloader is a fixed ~2.6s animated sequence — it doesn't wait on real asset loading,
  since the whole point of the ask was the 3D loading *effect*.
- 3D is rendered with `@react-three/fiber`; no external 3D model files are needed — the ROV
  is built entirely from primitives in code.
