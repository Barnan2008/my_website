# Barnan Mandal — Developer Portfolio

Personal software engineering portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

## Running Locally in VS Code

> **Note about `bun.lock`:** `bun.lock` is an automatically generated dependency lockfile (not executable code), so do not run `bun.lock` directly. Run the project from the root folder using the terminal commands below.

### Option 1: Using Node.js & npm (Standard)

1. Install [Node.js](https://nodejs.org/) (v20 or newer).
2. Open a terminal in the project root folder and install dependencies:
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
2. Run in the project root folder:
   ```bash
   bun install
   bun run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run preview
```
