# Jaswanth’s engineering portfolio

A static portfolio built with semantic HTML, CSS, native JavaScript modules, SVG and Canvas. There is no bundling step or runtime package dependency.

## Preview

From the repository root, run `python3 -m http.server 8080 --bind 127.0.0.1` or `npm start`, then open http://127.0.0.1:8080. Use HTTP because browsers restrict JavaScript module imports from `file://`.

## Editing the site

- `index.html` contains the page structure, bio, links, SVG artwork and dialog. A short inline script restores the saved theme before paint.
- `src/main.js` initializes each feature and collects the commands for the palette.
- `src/data/projects.js` defines project content and categories. Give each project a unique `id`. Use a `demo` key from `src/instruments.js` to add an interactive instrument.
- `src/data/profile.js` contains experience, skills and engineering notes.
- `src/portfolio.js` renders the disclosures, tags, filters and project commands.
- `src/navigation.js`, `src/palette.js` and `src/identity.js` manage navigation, search, the clock, theme and clipboard actions.
- `src/landscape.js` draws the header and footer. `styles/` separates shared tokens, layout, components, calendar, responsive rules and motion.
- `src/activity.js` fetches and validates the public calendar via [GitHub Contributions API](https://github-contributions-api.jogruber.de/). The provider may cache results. `src/calendar.js` displays the latest valid response, falling back to local storage or the dated, verified GitHub snapshot in `src/data/snapshot.js`.

## Tests

Use Node.js 22 or newer. `npm test` runs the data checks without installing packages. For browser tests:

```sh
npm ci
npx playwright install chromium
npm run test:browser
```

To use an installed Chrome instead of downloading Chromium, run `CHROME_PATH=/usr/bin/google-chrome npm run test:browser` after `npm ci`. Browser tests use the bundled calendar to avoid depending on the external service.

## Deployment

Serve `index.html`, `src/` and `styles/` together at the same relative paths. The older `about.html`, `contact.html` and `work.html` pages and their assets remain available at their existing URLs. GitHub Pages can serve the repository root directly from `main`.
