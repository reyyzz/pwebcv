# Design Document: Web CV & GitHub Pages Setup (`pwebcv`)

Date: 2026-12-03  
Author: Antigravity (with Raihan Ahmad Farraszaki)  
Status: Approved

## 1. Intent & Why
Build an attractive, memorable personal Web CV for **Raihan Ahmad Farraszaki** (`@reyyzz`) for a university Web Programming (*Pemrograman Web*) assignment whose sole deliverable is a live **`github.io`** URL.  
The site combines the user's ATS CV PDF with their latest LinkedIn experience updates, designed according to the **`Nutlope/hallmark`** design skill so the result avoids generic "AI-slop" templates and presents strong craft in semantic HTML, modern CSS, and clean Vanilla JavaScript.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Clean `github.io` Deployment:** Initialize `c:\xampp2\htdocs\pwebcv` as a Git repository configured for GitHub Pages (default proposal: project site `https://reyyzz.github.io/pwebcv` serving from root `/`, using strictly relative asset paths so it works identically on `github.io` and local XAMPP `http://localhost/pwebcv/`).
- **Install & Apply `Nutlope/hallmark` Skill:** Install `https://github.com/Nutlope/hallmark.git` into the Antigravity skills setup (preferring workspace `.agents/skills/hallmark` and/or global `~/.gemini/config/skills/hallmark` if accessible) and follow its design flow & anti-slop verification gates when designing and building the UI.
- **Complete, Up-to-Date CV Content:** Merge the ATS CV and latest LinkedIn screenshot into a cohesive, scannable **English** Web CV (`<html lang="en">`):
  - **Identity & Contact:** Raihan Ahmad Farraszaki, `ra.farraszaki@gmail.com`, `+62 895-3393-5055-5`, `@reyyzz` (GitHub: `https://github.com/reyyzz`, LinkedIn: `https://www.linkedin.com/in/raihan-ahmad-farraszaki-85bb86371/`), Sidoarjo / Surabaya, Jawa Timur.
  - **Visual Presentation:** Typographic-first hero layout with **no profile photo** for now (as requested: *"foto profil nanti aj"*), plus an interactive **Print / Save PDF** trigger (`@media print`) instead of a separate static PDF file.
  - **Professional Objective:** Informatics Engineering student at ITS with a Software Engineering vocational background, focused on frontend, backend, and scalable user-friendly web applications.
  - **Experience (5 roles, chronological newest first):**
    1. *Frontend Staff* — Petroleum Integrated Days (Petrolida) · Seasonal (`Oct 2026 – Present`, Hybrid, Surabaya): UI components, responsive pages, performance optimization, UX across devices (`React.js`, `Next.js`).
    2. *Staff Web Development* — ITS Basketball League (IBL 2K26 ITS) · Seasonal (`Jul 2026 – Present`, Hybrid, Surabaya): Official event website frontend translating UI/UX designs into interactive Next.js/React.js interfaces.
    3. *Staff Web Development* — INDOCOR ITS SC 2026 · Seasonal (`Feb 2026 – Present`, Hybrid, Surabaya): Full-stack web development—admin & super admin backend systems using PHP/Laravel, REST APIs, and MySQL integrated with a Next.js frontend.
    4. *Frontend Developer* — Schematics ITS 2026 · Seasonal (`May 2026 – Nov 2026`, Hybrid, Surabaya): Annual Informatics Engineering event website frontend in the Next.js ecosystem, responsive components, API integration, and performance.
    5. *User Interface Designer (Intern)* — PT. Otak Kanan · Internship (`Jul 2024 – Sep 2024`, Remote, Surabaya): UI layouts, prototypes in Figma, and cross-screen visual consistency.
  - **Education:**
    1. Sepuluh Nopember Institute of Technology (ITS) — Informatics Engineering (`Expected July 2029`)
    2. Telkom Malang Vocational High School — Software Engineering (`July 2022 – July 2025`)
  - **Technical Skills:** Languages (`HTML`, `CSS`, `JavaScript`, `PHP`), Database (`MySQL`), Frameworks/Libraries (`Next.js`, `React.js`, `Vue.js`, `Laravel`), Styling (`Tailwind CSS`), Tools (`Git`, `GitHub`, `Figma`), API (`REST API`).
  - **Certifications & Achievements:** UKK 2025 — Backend Developer (*Very Competent*), DOT Certification — Backend Developer (`2025`).
- **Thoughtful Web Craft (Zero-Build):** Semantic HTML5 landmarks, responsive CSS3 layout (mobile to desktop), accessible keyboard navigation and color contrast, print-ready stylesheet (`@media print`) so the page also prints cleanly like a CV, and lightweight progressive-enhancement JavaScript (e.g., experience role/focus filter such as All / Frontend / Full-Stack & Backend / UI Design, copy-email feedback, and smooth section navigation).

### Non-Goals
- No backend server, database, or contact form requiring server-side PHP processing (must remain 100% static for GitHub Pages).
- No heavy frontend build tooling (no Node.js bundler, Next.js, Vite, or React runtime) per the selected Option 1.
- No fabricated projects, metrics, testimonials, or unverified social links beyond what was provided.

### Anti-Goals
- Generic "AI-slop" developer portfolio aesthetics (e.g., gratuitous neon gradients, floating purple blobs, fake 90% skill progress bars, cookie-cutter 3-column filler cards).
- Broken asset/navigation paths when hosted under a subpath like `/pwebcv/`.
- Overloaded animations that hurt readability or fail reduced-motion preferences (`prefers-reduced-motion`).

## 3. Constraints
- **Coursework Rubric:** No written technical constraints from the lecturer (confirmed by user); external web fonts (e.g., Google Fonts) with local system fallbacks and inline SVGs are permitted, and there is no mandatory contact form requirement.
- **Hosting:** GitHub Pages (`github.io`) static hosting only; all paths must be relative (`./styles.css`, `./script.js`).
- **Workspace & Environment:** Windows workspace at `c:\xampp2\htdocs\pwebcv`. Git CLI is available (`user.name = reyyzz`, `user.email = ra.farraszaki@gmail.com`). Network commands (`git clone` for `hallmark`, `gh` / `git push` for GitHub Pages) require unsandboxed execution or user authentication if `gh` is not logged in.
- **No Unapproved Visual Fabrication:** Do not invent unprovided photos or fake project screenshots; rely on typography, layout hierarchy, and crisp custom SVG/geometric marks if needed.

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Outcome |
| :--- | :--- | :--- | :--- |
| **1. HTML5 + CSS3 + Vanilla JS (Zero-Build)** | Static `index.html`, `styles.css`, `script.js` directly at repo root. | Pure web fundamentals ideal for a university Web Programming assignment; zero build/deploy friction on GitHub Pages and XAMPP; manual DOM code for interactivity. | **Selected** (user chose Option 1) |
| **2. Next.js Static Export + Tailwind** | React/Next.js app exported to static files via GitHub Actions. | Showcases Next.js stack, but adds build complexity, `basePath` configuration, and extra tooling for a single-page CV assignment. | Rejected |
| **3. Vite + Tailwind Static Build** | Bundled static app built via GitHub Actions. | Fast styling, but still requires Node build pipeline and obscures raw CSS structure for coursework inspection. | Rejected |

## 5. Architect / Agent Calls Made (Confirmed & Proposed)
1. **Language (Confirmed):** **English** (`<html lang="en">`), matching the ATS CV and LinkedIn profile.
2. **Profile Links & Photo (Confirmed):** Include verified GitHub (`https://github.com/reyyzz`) and LinkedIn (`https://www.linkedin.com/in/raihan-ahmad-farraszaki-85bb86371/`), omit profile photo for now (typographic hero), and provide `@media print` / Print-to-PDF support.
3. **GitHub Pages Target (Default Call):** Deploy to project repository **`reyyzz/pwebcv`** (`https://reyyzz.github.io/pwebcv`) from `main` branch root `/`, avoiding accidental overwrites of `reyyzz.github.io` if any exists.
4. **Skill Installation Target (Default Call):** Install `https://github.com/Nutlope/hallmark.git` into `.agents/skills/hallmark` in the workspace (and/or global skills dir if needed) and follow its workflow/gates.
5. **Interactive Scope (Default Call):** Purposeful Vanilla JS enhancements—experience focus filter (`All`, `Frontend`, `Full-Stack / Backend`, `UI Design`), one-click email copy with accessible live status, mobile nav toggle, and Print / Save PDF action.

## 6. What Is Left to the Builder
Once `Nutlope/hallmark` is installed and read:
- Selecting the exact visual direction, color palette, typography pairing (Google Fonts or clean system/web fonts), and page composition guided by `hallmark`'s design workflow and anti-slop checks.
- Writing the semantic HTML structure, modular CSS tokens/styles, and progressive-enhancement JS in `c:\xampp2\htdocs\pwebcv`.
- Setting up Git initialization, `.gitignore`, `README.md` (if helpful), and pushing/enabling GitHub Pages (with user auth if GitHub CLI/remote requires login).
- Verifying visual layout, responsiveness (desktop & mobile), accessibility, print view, relative paths, and `hallmark` audit/lint gates.
