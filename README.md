# Mihir Sanjeevan Peddi — Portfolio

Live portfolio for **Mihir Sanjeevan Peddi** — Data Analyst • Front-End Developer • AI Engineering, Boston, MA.

Editorial single-page site (warm off-white + ink + electric orange, Fraunces serif + Inter) with scroll-reveal motion, animated counters, a skills marquee, hover project cards, smooth section navigation, and a contact section. Distinct from the RetailIQ and Boston Air product designs.

## Sections

- **Hero** — name, roles, animated stats (3.73 GPA, 33 MSIS credits, 2 live AI products, 20+ React components)
- **About** — background summary with email / LinkedIn / GitHub links
- **Live Projects**
  - [RetailIQ](https://retailiq-ufzv.netlify.app/) — AI inventory intelligence for small retailers ([GitHub](https://github.com/Fenny2001/retailiq), demo `demo@retailiq.app / demo1234`). Forecasting WAPE 25.9% vs 31.1% seasonal-naive, budget reorder optimizer, anomaly detection, Gemini tool-calling assistant. Simulated data, labelled.
  - [Boston Air](https://boston-air-quality.netlify.app/) — urban air-quality monitoring & PM2.5 prediction ([GitHub](https://github.com/Fenny2001/boston-air-quality), demo `demo@bostonair.app / demo1234`). Real Open-Meteo data across 8 Boston neighborhoods, ML forecast MAE 5.0 vs 12.8 persistence, anomaly detection, Gemini assistant.
- **Experience** — Data Analyst, VJ Creative Solutions LLC (Remote, Dec 2026–Present); Front-End Developer, JK Techno Hub, Noida (May 2023–May 2024)
- **Skills** — 8 categorized groups (languages, frontend, backend/APIs, data & visualization, ML & AI, databases, tools/cloud, testing)
- **Education** — UMass Boston, Master's (MSIS), Aug 2024–May 2026, 33 credits, GPA 3.73
- **Contact** — peddimihirsanjeevan2001@gmail.com · [LinkedIn](https://www.linkedin.com/in/mihir-sanjeevan-peddi-7b3b833aa/) · [GitHub](https://github.com/Fenny2001)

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
