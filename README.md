# Tide Studio

Website for Tide Studio, a one-person web design studio on the Gold Coast.
Live at https://tidestudio.vercel.app

Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. Hosted on Vercel.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/, pre-rendered for search engines
npm run check    # type-check
```

## Common changes

| To change | Edit |
|---|---|
| Prices, packages, add-ons, FAQ, steps | `src/constants.ts` |
| Studio name, phone, email | `src/lib/contact.ts` |
| Page title, description, link preview text | `index.html` |
| Summary for AI assistants | `public/llms.txt` (keep prices in step with `src/constants.ts`) |
| Colours and fonts | `src/index.css` |

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com). Set the
`WEB3FORMS_KEY` environment variable in Vercel. Without it, the form falls back
to opening the visitor's email app.

## SEO

`npm run build` renders the page to static HTML and adds structured data
(`scripts/prerender.mjs`), so search engines and AI assistants can read the
content without running JavaScript. `public/robots.txt`, `public/sitemap.xml`
and `public/llms.txt` are served as-is.
