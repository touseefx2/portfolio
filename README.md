# Touseef Amjad — Portfolio

Next.js 16 + Tailwind CSS 4 + Framer Motion.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Update content
Everything (text, projects, links, experience, skills) is in **`src/data/profile.ts`**.

- **Store links:** add `links: { appStore: "...", playStore: "...", web: "..." }` to a project.
- **Screenshots:** put images in `public/projects/` (portrait phone screenshots, ~1080×2340)
  and add `screenshots: ["/projects/freshpass-1.png", "/projects/freshpass-2.png"]`.
  Until then, each card shows a styled placeholder phone.
- **Featured vs list:** `featured: true` shows a big card with phone mockups; others go in "More projects".
- **Photo:** `public/touseef.jpg` · **CV:** `public/Touseef-Amjad-Resume.pdf`

## Deploy (free)
Push to GitHub → import the repo on vercel.com → Deploy. You get `your-name.vercel.app`.
