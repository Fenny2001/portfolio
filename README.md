# Mihir Sanjeevan Peddi — Portfolio

Live portfolio for **Mihir Sanjeevan Peddi** — Data Analyst • Front-End Developer • AI Engineering, Boston, MA.

Single-page site in the format of m7mad.dev (structure only, Mihir's own content): hero with rotating roles and a 3D-style SVG developer avatar (mouse tilt, floating tech chips, gradient blob), About Past/Present/Future cards, Skills (Front End / Data & AI / Backend & Tools), Projects with 'Made with:' lines, Experience, Education, and a 'Want to' contact section. Midnight indigo + violet/mint identity, scroll reveal, marquee, animated counters, 3D tilt cards, reduced-motion respected.

## Sections

- **Hero** — 'Hello! I am Mihir Sanjeevan Peddi', rotating roles (Data Analyst / Front-End Developer / AI Engineer), intro, Get my resume (mailto) + View LinkedIn, 3D SVG developer avatar, animated stats
- **About** — Past / Present / Future cards
- **Live Projects**
  - [RetailIQ](https://retailiq-ufzv.netlify.app/) — AI inventory intelligence for small retailers ([GitHub](https://github.com/Fenny2001/retailiq), demo `demo@retailiq.app / demo1234`). Forecasting WAPE 25.9% vs 31.1% seasonal-naive, budget reorder optimizer, anomaly detection, Gemini tool-calling assistant. Simulated data, labelled.
  - [Boston Air](https://boston-air-quality.netlify.app/) — urban air-quality monitoring & PM2.5 prediction ([GitHub](https://github.com/Fenny2001/boston-air-quality), demo `demo@bostonair.app / demo1234`). Real Open-Meteo data across 8 Boston neighborhoods, ML forecast MAE 5.0 vs 12.8 persistence, anomaly detection, Gemini assistant.
- **Experience** — Data Analyst, VJ Creative Solutions LLC (Remote, Dec 2026–Present); Front-End Developer, JK Techno Hub, Noida (May 2023–May 2024)
- **Skills** — Front End / Data & AI / Backend & Tools chip groups
- **Education** — UMass Boston, Master's (MSIS), Aug 2024–May 2026, 33 credits, GPA 3.73
- **Want to** — offer job opportunity? (email) / Connect? (LinkedIn) / Build something? (GitHub) cards

All content uses confirmed facts only; no invented metrics.

## Tech

React + Vite, plain CSS (no UI framework), IntersectionObserver scroll reveal + counters, `prefers-reduced-motion` respected, responsive with mobile menu.

## Run locally

```bash
npm install
npm run dev
```

## Build / deploy

```bash
npm run build   # outputs dist/
```

`netlify.toml` is included (build `npm run build`, publish `dist`, SPA redirect) — import the repo in Netlify to deploy.
