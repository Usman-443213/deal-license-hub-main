# Dealer Licensing Authority — Static Site

This project is a plain **HTML, CSS, and JavaScript** landing page. Open `index.html` in a browser or run a local server.

## Structure

| File / folder | Purpose |
|---------------|---------|
| `index.html` | Full single-page site |
| `css/custom.css` | Brand colors, buttons, animations, component styles |
| `js/main.js` | Navbar scroll, mobile menu, FAQ accordion, video player, stat counters |

Tailwind utility classes load from the CDN in `index.html`. Lucide icons load from CDN.

## Local development

```bash
npm run dev
```

Opens at [http://localhost:8080](http://localhost:8080).

## Deploy

- **Vercel:** Connect the repo; no build step required. `index.html` is served from the project root.
- **Any static host:** Upload `index.html`, `css/`, and `js/`.

## Legacy React app

The previous TanStack Start / React source remains in `src/` for reference. Use `npm run dev:react` to run the old Vite app if needed.
