# Ramesh Nayak Rathlavath · AI Engineer

[View portfolio on Vercel](https://ramesh-portfolio-k479.vercel.app/)

![Portfolio preview](./src/app/opengraph-image.jpg)

My portfolio covers agent evaluation, conversational AI, model training and the development of Frontier AI Radar. It includes four case studies, my work history, a downloadable résumé and links to the public code.

## Local development

Use Node.js 22 or 24 with npm.

```sh
git clone https://github.com/RathlavathRamesh/ramesh-portfolio.git
cd ramesh-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No credentials or API keys are required.

## Updating the site

- Edit the case studies and pipeline steps in `src/app/constants/projects.ts`. Their SVG artwork lives in `src/app/components/ProjectArt.tsx`.
- Edit roles, skills, certificates, profile URLs and the résumé path in `src/app/constants/`.
- The portrait and downloadable résumé live in `public/`. The display mask in `HeroSection.tsx` is specific to the current portrait.
- Theme colors and breakpoints live in `src/app/globals.css`. The page serves the fonts locally. Motion respects the visitor’s reduced-motion preference.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Before publishing, check the menu at phone widths, tab through the project dialogs, close them with Escape, switch themes, and open the résumé. The site uses Next.js App Router, React and TypeScript.
