<div align="center">

# Barnan Mandal — Developer Portfolio

Personal software engineering portfolio website for **Barnan Mandal**, B.Tech Information Technology student at **VIT Vellore**.  
Built with **React**, **TypeScript**, **Tailwind CSS**, **Motion**, **Vite**, and **Express**.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=0A0E17)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)

[GitHub Profile](https://github.com/Barnan2008) · [LinkedIn](https://www.linkedin.com/in/barnan-mandal-750b6b419/) · [Email](mailto:barnanchamp2008@gmail.com)

</div>

---

## ✨ Features

- **Interactive Hero Section** — Animated gradient mesh and particle background, typing role switcher, spotlight hover accents, and quick access to the resume preview.
- **About & Journey** — Overview of academic background, areas of interest, spoken languages, and milestones at VIT Vellore.
- **Technical Skills** — Categorized skill cards (`languages`, `web`, `tools`, `competencies`) with instant customization support.
- **Projects & Live GitHub Feed** — Filterable portfolio projects (`Platform Concept` and `Live Web Application`) with an animated detail modal, plus live public GitHub repository sync fetched from `/api/github/repos`.
- **Education & Certifications** — Academic details alongside editable certification entries and verification links.
- **In-Page Resume Preview** — Accessible PDF preview modal with one-click download support from multiple sections.
- **Interactive Contact Form** — Client-side validation, auto-saved `localStorage` drafts, copy-email / copy-message actions, and `mailto:` handoff.
- **Customize & JSON Backup** — Edit skills and certifications directly in the browser (persisted in `localStorage`) with validated JSON backup export and import.
- **Accessibility & Polish** — Responsive dark obsidian theme, keyboard skip link, focus states, scroll-to-top button, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide React |
| **Build Tool** | Vite 8 |
| **Backend Server** | Node.js, Express 4, `tsx` (serves `/api/github/repos` & Vite middleware in dev) |
| **Storage** | Browser `localStorage` (custom skills, project links, certifications, contact draft) |
| **Styling & Fonts** | Outfit, Barlow Condensed, Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono |

---

## 📂 Project Structure

```text
.
├── public/
│   ├── assets/                 # Resume PDF & static visual assets
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── CertificationsAndEducation.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroBackground.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFoundView.tsx
│   │   ├── PointerEffect.tsx
│   │   ├── PortfolioCustomizerModal.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── ResumePreviewModal.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── portfolioData.ts    # Default profile, skills, projects & education data
│   ├── App.tsx                 # Main layout, routing & state management
│   ├── index.css               # Tailwind v4 theme & reusable surface utilities
│   └── main.tsx                # React entry point
├── index.html                  # Document metadata, fonts & JSON-LD schema
├── server.ts                   # Express server + cached GitHub repos API
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

> **Note about `bun.lock`:** `bun.lock` is an automatically generated dependency lockfile (not executable code), so do not run it directly. Use one of the options below from the project root folder.

### Option 1: Using Node.js & npm (Standard)

1. Install [Node.js](https://nodejs.org/) (v20 or newer).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Option 2: Using Bun

1. Install [Bun](https://bun.sh/).
2. Install dependencies and start the server:
   ```bash
   bun install
   bun run dev
   ```
3. Open `http://localhost:3000` in your browser.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs `server.ts` with `tsx` and Vite middleware on port `3000`. |
| `npm run build` | Builds the production frontend bundle into `dist/`. |
| `npm run preview` | Previews the static production build using Vite. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes build output (`dist/` and `server.js`). |
| `npm start` | Starts the Express server in Node.js (`node server.ts`). |

---

## 🔌 API Endpoint

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/github/repos` | Fetches public non-archived GitHub repositories for `@Barnan2008` (sorted by stars and last updated, cached in memory for 10 minutes). |

---

## ✏️ Customization & Data Persistence

- Update default profile info, education, skills, projects, certifications, and resume file path inside [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
- Live edits made via **Customize & Backup** in the footer are stored in browser `localStorage` under `barnan_portfolio_customizations_v1`.
- Export a `.json` backup from the customizer modal anytime to save or restore your changes across browsers.
- Unsent contact form drafts are automatically saved locally in `localStorage`.

---

## 📬 Contact

**Barnan Mandal**  
B.Tech Information Technology — VIT Vellore  

- **Email:** [barnanchamp2008@gmail.com](mailto:barnanchamp2008@gmail.com)
- **GitHub:** [github.com/Barnan2008](https://github.com/Barnan2008)
- **LinkedIn:** [linkedin.com/in/barnan-mandal-750b6b419](https://www.linkedin.com/in/barnan-mandal-750b6b419/)
