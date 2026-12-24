# Professional Portfolio | Udhaya Prasath N

A responsive React portfolio for a 2026 Computer Science and Design graduate exploring full-stack development, cloud engineering, DevOps and business analysis. The site brings project documentation, technical skills and education together in a recruiter-friendly editorial layout.

## What it contains

- Project cards with direct source links to cloud architecture, CI/CD, EduDesk analysis and medical lab booking.
- Responsive mobile navigation, light/dark mode and page transitions.
- Skills and education sections distinguishing project practice from ongoing learning.
- Direct GitHub and LinkedIn links; no simulated contact form or inactive demo buttons.

## Technology

React · Vite · Tailwind CSS · Framer Motion · React Icons

## Run locally

Requirements: Node.js 20.19+ or 22.12+ (prefer supported LTS) and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite (typically http://localhost:5173).

```sh
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Structure

```text
public/             Favicon
src/
  components/       Hero, About, Skills, Projects, Education, Contact, Footer, Navbar
  App.jsx           Page navigation and theme
  index.css         Editorial styling and motion preferences
  main.jsx          React entry point
package.json        Scripts and dependencies
package-lock.json   Dependency lockfile
```

## Source and scope

Adapted from Udhaya Prasath N's earlier [DINO-XO/Portfolio](https://github.com/DINO-XO/Portfolio) repository (source revision `b9bdafc7724fb6eac68d501f56c796385a38bd96`). The new account's version retains the original React/Tailwind page structure and animations, with updated portfolio content and a cleaner visual theme. Personal contact details, photographs, résumé downloads, placeholder project/demo links, externally hosted audio, unverified publication claims and template image assets were intentionally omitted. No deployment or production hosting is claimed.

## Verification

Verified on 24 December 2026 from a clean checkout using Node.js 24.24.0 and npm 11.21.3. All 21 published files were read back and matched the reviewed contents. `npm ci --ignore-scripts --no-audit --no-fund` succeeded; `npm run build` passed using Vite 8.2.1, transforming 433 modules and generating the production bundle. Browser interaction and production deployment were not tested.
