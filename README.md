# Mihir Sanjeevan Peddi — Portfolio

My portfolio site. I'm a data analyst in Boston; before that I built front ends in
Noida, and I finished a Master's (MSIS) at UMass Boston in 2026.

It is a single page, loosely following the structure of m7mad.dev: a short hello,
about (past / present / future), skills, projects, experience, and a "want to"
section at the end. Warm paper background, one accent colour, plain first-person
copy, and a small SVG avatar instead of a photo. Motion is kept subtle — a gentle
fade-in on scroll and a slight tilt on the avatar.

## Projects on the page

- [RetailIQ](https://retailiq-ufzv.netlify.app/) — demand forecasting and
  budget-based reorder plans for small stores
  ([GitHub](https://github.com/Fenny2001/retailiq), demo `demo@retailiq.app / demo1234`).
  Forecast backtest WAPE 25.9% vs 31.1% seasonal-naive. Store data is simulated
  and labelled as such.
- [Boston Air](https://boston-air-quality.netlify.app/) — live Boston air quality
  and PM2.5 prediction for the next 24 hours
  ([GitHub](https://github.com/Fenny2001/boston-air-quality), demo `demo@bostonair.app / demo1234`).
  Real Open-Meteo data across 8 neighborhoods; forecast backtest MAE 5.0 vs 12.8
  persistence. The coarse data grid is a documented limitation.

Both use a Gemini assistant that answers from computed tool results.

## Experience / education

- Data Analyst, VJ Creative Solutions LLC (remote, Dec 2026–present)
- Front-End Developer, JK Techno Hub, Noida (May 2023–May 2024)
- University of Massachusetts Boston, Master's (MSIS), Aug 2024–May 2026,
  33 credits, GPA 3.73

## Tech

React + Vite, plain CSS, no UI framework. `prefers-reduced-motion` respected.

## Run / build

```bash
npm install
npm run dev
npm run build   # outputs dist/
```

`netlify.toml` is included (build `npm run build`, publish `dist`, SPA redirect).
