# pwebcv — Web CV of Raihan Ahmad Farraszaki

Static, zero-build web CV (HTML5, CSS3, Vanilla JS) for a Web Programming course assignment.

- Live: https://reyyzz.github.io/pwebcv/
- Local preview: put the folder under XAMPP `htdocs` and open `http://localhost/pwebcv/`, or run `python -m http.server` in this folder.

## Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic CV content (hero, experience, skills, education, certifications, contact) |
| `styles.css` | Editorial design tokens, responsive layout, `prefers-reduced-motion`, `@media print` |
| `script.js` | Experience filter, copy email, print button, mobile nav toggle |
| `.nojekyll` | Makes GitHub Pages serve files as-is |

All asset paths are relative so the site works both on `github.io/pwebcv/` and on localhost.

## Design

Direction: Hallmark "Editorial" theme. Bricolage Grotesque for display, Source Serif 4 for body, paper/ink palette with a green accent, zero-radius corners and heavy rules. Notes are in the header comment of `styles.css`.

Specs and plan: `docs/superpowers/`.
