# CountryPeek

CountryPeek is a small React application built with Vite that lets you search and explore countries, filter and sort results, toggle light/dark themes, and save favourite countries.

Live demo: https://your-deployment-url.example.com  <!-- Replace with live URL after deployment -->

Features
- Search countries (powered by restcountries.com)
- Filter by region and sort by name or population
- Light / Dark theme toggle (persisted)
- Save favourites (persisted to localStorage)
- Accessible and responsive UI

Tech stack
- React + Vite
- CSS variables for theming
- React Router for routing

Local development

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
# open http://localhost:5173
```

Build

```bash
npm run build
```

Deployment

Deploy to Vercel, Netlify, or GitHub Pages. Ensure the SPA redirect/fallback is configured so client-side routes work (e.g., Netlify `_redirects` or Vercel automatic handling).

Accessibility & polish notes
- Added `aria-label` attributes to inputs, selects and theme toggle.
- Keyboard focus styles and better contrast in dark mode.
- Defensive handling for missing country fields and invalid URLs.

Screenshots

Include a screenshot or short animated GIF showing the app (replace this placeholder with your image).

PR & Deploy
- Part 6 branch: `part-6/polish-deploy` (PR link: replace after creating PR)

If you want, I can create a PR description and help deploy the site to Vercel or Netlify.
