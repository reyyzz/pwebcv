# Web CV & GitHub Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Initialize `c:\xampp2\htdocs\pwebcv` as a GitHub Pages repository, install the `Nutlope/hallmark` design skill, and build and deploy Raihan Ahmad Farraszaki's English Web CV using zero-build HTML5, CSS3, and Vanilla JS.

**Architecture:** A single-page, zero-build static website (`index.html`, `styles.css`, `script.js`) served directly from the `main` branch root `/` on GitHub Pages (`https://reyyzz.github.io/pwebcv`) with `.nojekyll` and strictly relative asset paths. Design direction, typography, layout composition, and quality checks follow the installed `Nutlope/hallmark` skill.

**Tech Stack:** HTML5, CSS3 (Custom Properties, Grid/Flexbox, `@media print`), Vanilla JavaScript (ES6+), Git, GitHub CLI (`gh`), GitHub Pages, `Nutlope/hallmark` skill.

**Spec:** `docs/superpowers/specs/2026-12-03-web-cv-design.md`

## Global Constraints
- Coursework rubric: No written technical constraints; external Google Fonts with system fallbacks and inline SVGs are permitted.
- Hosting: GitHub Pages (`github.io`) static hosting only; zero build step; all asset and anchor paths must be relative (`./styles.css`, `./script.js`).
- Content language: English (`<html lang="en">`) merging all ATS CV and LinkedIn items without fabricating metrics, photos, or unverified links.
- Profile photo: Omitted for now (typographic hero); include verified GitHub (`https://github.com/reyyzz`), LinkedIn (`https://www.linkedin.com/in/raihan-ahmad-farraszaki-85bb86371/`), email (`ra.farraszaki@gmail.com`), and phone (`+62 895-3393-5055-5`).
- Anti-goals: Avoid generic AI-slop aesthetics (neon gradients, floating blobs, fake skill percentage bars) and respect `prefers-reduced-motion`.

## Review Focus
- Subpath asset resolution (`/pwebcv/`): relative `./styles.css` and `./script.js` must load with HTTP 200 both on local preview and under `https://reyyzz.github.io/pwebcv/`.
- Mobile viewport (`375px`): long titles, dates, and skill chips must wrap cleanly with `scrollWidth <= innerWidth`.
- Clipboard API unavailability: clicking Copy Email when `navigator.clipboard.writeText` rejects or is missing must fall back cleanly and still announce status without throwing.
- Experience filter consistency: switching between `All`, `Frontend`, `Full-Stack / Backend`, and `UI Design` must accurately sync `aria-pressed`, card visibility, and visible item count.
- Print / Save PDF (`@media print`): interactive controls (filters, copy buttons, mobile menu) hide cleanly while experience, education, skills, and certifications remain readable on white background.

---

### Task 1: Initialize Git Repository & Install `Nutlope/hallmark` Skill

**Files:**
- Create: `.gitignore`
- Create: `.nojekyll`
- Install (gitignored): `.agents/skills/hallmark/` (cloned from `https://github.com/Nutlope/hallmark.git`)

**Interfaces:**
- Produces: Initialized `main` branch Git repo, `.agents/skills/hallmark/SKILL.md` readable by the agent before Task 2 begins.

- [ ] **Step 1: Initialize Git on `main` and create `.gitignore` + `.nojekyll`**
  - `.gitignore` excludes `.agents/`, OS artifacts (`Thumbs.db`, `.DS_Store`), and editor files (`.vscode/`).
  - `.nojekyll` is an empty file so GitHub Pages serves static files directly.
  - Run: `git init -b main` and verify `git branch --show-current` outputs `main`.

- [ ] **Step 2: Clone `Nutlope/hallmark` into `.agents/skills/hallmark`**
  - Run (with network access): `git clone https://github.com/Nutlope/hallmark.git .agents/skills/hallmark`
  - Verify `.agents/skills/hallmark/SKILL.md` exists and read it (plus any referenced theme/gate files) before designing Task 2.

- [ ] **Step 3: Commit initial setup and specs**
  - Run: `git add .gitignore .nojekyll docs/` and `git commit -m "chore: initialize pwebcv repository and specs"`
  - Verify `git status` shows a clean working tree (with `.agents/` ignored).

---

### Task 2: Build Semantic HTML5 & Editorial CSS3 Web CV (Guided by `hallmark`)

**Files:**
- Create: `index.html`
- Create: `styles.css`

**Interfaces:**
- Consumes: `Nutlope/hallmark` `SKILL.md` design guidelines, typography/palette choices, and anti-slop rules; CV data from `docs/superpowers/specs/2026-12-03-web-cv-design.md`.
- Produces DOM hooks consumed by `script.js` in Task 3:
  - `[data-nav-toggle]` and `#primary-nav` (`aria-expanded`, `aria-controls`)
  - `[data-copy-email]` with `data-email="ra.farraszaki@gmail.com"` and `[data-copy-status]` (`aria-live="polite"`)
  - `[data-print-cv]` button
  - `[data-filter-group]` containing buttons `[data-filter="all" | "frontend" | "fullstack" | "design"]` (`aria-pressed`)
  - `[data-experience-item]` elements with `data-categories` space-separated tokens (`frontend`, `fullstack`, `design`) and `[data-experience-count]` status node.

- [ ] **Step 1: Select visual direction using `hallmark` workflow**
  - Document the chosen `hallmark` design direction, font pairing, and color tokens (ink/paper/accent with WCAG AA contrast) briefly in CSS header comments or `README.md`.

- [ ] **Step 2: Write `index.html` with complete merged CV content and semantic landmarks**
  - `<html lang="en">`, relative `./styles.css` and `./script.js` (`defer`), SEO/OpenGraph meta tags (`Raihan Ahmad Farraszaki — Web Developer & UI Designer`).
  - Landmarks: `<header>` with skip-to-content link, `<main>` with Hero/Objective, Experience (all 5 roles: Petrolida `Oct 2026 – Present`, IBL 2K26 `Jul 2026 – Present`, INDOCOR `Feb 2026 – Present`, Schematics `May 2026 – Nov 2026`, PT. Otak Kanan `Jul 2024 – Sep 2024`), Technical Skills (grouped without progress bars), Education (ITS `Expected July 2029`, Telkom Malang VHS `July 2022 – July 2025`), Certifications & Achievements (UKK 2025 Very Competent, DOT Certification 2025), and `<footer>` with contact & links.

- [ ] **Step 3: Write `styles.css` with responsive layout, motion preference, and `@media print`**
  - Define custom properties (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--border`, font scales).
  - Mobile-first layout up to desktop editorial grid; ensure zero horizontal overflow at `375px` and `1440px`.
  - Add `@media (prefers-reduced-motion: reduce)` and `@media print` (hiding `[data-no-print]` UI controls and formatting cleanly for PDF export).

- [ ] **Step 4: Verify static markup and relative paths**
  - Check via script/command that all `href`/`src` local assets resolve, no `id` duplicates exist, and every CV item from the spec is present in `index.html`.

- [ ] **Step 5: Commit `index.html` and `styles.css`**
  - Run: `git add index.html styles.css && git commit -m "feat: add semantic HTML5 and CSS3 web CV"`

---

### Task 3: Implement Vanilla JS Interactivity & Run Browser + `hallmark` Audit

**Files:**
- Create: `script.js`
- Create: `README.md` (documenting local preview, `github.io` URL, and structure)

**Interfaces:**
- Consumes DOM hooks defined in Task 2 (`[data-filter]`, `[data-experience-item]`, `[data-experience-count]`, `[data-copy-email]`, `[data-copy-status]`, `[data-print-cv]`, `[data-nav-toggle]`, `#primary-nav`).

- [ ] **Step 1: Implement `script.js` progressive-enhancement handlers**
  - `initExperienceFilter()`: filters `[data-experience-item]` by category token, updates `aria-pressed` on buttons, toggles `hidden` attribute, and updates `[data-experience-count]` text.
  - `initCopyEmail()`: copies `ra.farraszaki@gmail.com` using `navigator.clipboard.writeText` with `execCommand('copy')` fallback, updating `[data-copy-status]` politely and resetting after timeout.
  - `initPrintButton()` and `initMobileNav()`: triggers `window.print()` and toggles `aria-expanded` + Escape key close.

- [ ] **Step 2: Run local browser verification & `hallmark` quality audit**
  - Start a local static server or test via browser subagent at both desktop (`1440x900`) and mobile (`375x812`) viewports:
    - Verify zero console/network errors and `document.documentElement.scrollWidth <= window.innerWidth`.
    - Test clicking each experience filter (`Frontend`, `Full-Stack / Backend`, `UI Design`, `All`) and verify visible item counts (`3`, `1`, `1`, `5`).
    - Test Copy Email feedback and verify Print styles.
  - Run `hallmark`'s audit/anti-slop checks from `.agents/skills/hallmark` and fix any flagged issues.

- [ ] **Step 3: Commit `script.js` and `README.md`**
  - Run: `git add script.js README.md && git commit -m "feat: add interactive filtering, copy email, and print support"`

---

### Task 4: Publish to GitHub & Deploy Live `github.io` Site

**Files:**
- Remote: `https://github.com/reyyzz/pwebcv`
- GitHub Pages: `https://reyyzz.github.io/pwebcv/`

- [ ] **Step 1: Check GitHub CLI authentication**
  - Run `gh auth status` outside sandbox; if unauthenticated, guide user or complete auth via sanctioned path.

- [ ] **Step 2: Create `reyyzz/pwebcv` repository and push `main`**
  - Check if `reyyzz/pwebcv` already exists via `gh repo view reyyzz/pwebcv`; if not, run `gh repo create reyyzz/pwebcv --public --source=. --remote=origin --push`. Otherwise add `origin` and `git push -u origin main`.

- [ ] **Step 3: Enable GitHub Pages on `main` root `/` and verify live deployment**
  - Enable Pages via `gh api -X POST repos/reyyzz/pwebcv/pages -f source[branch]=main -f source[path]=/` (or `PUT` if already enabled), then check Pages build status until `built`.
  - Verify `https://reyyzz.github.io/pwebcv/` loads cleanly in browser subagent with all styles, scripts, and links working.
