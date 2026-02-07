# RoseDay — Minimal Interactive Single Page

This repository contains a minimal Next.js single-page app for a Rose Day interaction.

Implemented here:
- Single-page (no navbar) at `/`.
- Dark background by default.
- When the user clicks **Experience Magic**, the page transitions to a soft light background, shows a simple bouquet of roses next to a puppy, and reveals the text: "You da real magic my darling".

Files added:
- `pages/index.js` — single page UI and interaction.
- `pages/_app.js` — loads global CSS.
- `styles/globals.css` — global styles and transitions.
- `package.json` — minimal scripts and dependencies for Next.js 14.

Quick start (Windows PowerShell):

```powershell
npm install
npm run dev
```

Open `http://localhost:3000` to view the page.

Notes:
- This is a minimal scaffold to get the single-page interaction working. If you want full 3D roses (Three.js), Framer Motion transitions, Tailwind, or asset handling, I can add them next.
- The visuals for the bouquet and puppy are inline SVG placeholders — easy to replace with detailed illustrations or 3D canvases.

Enjoy — tell me if you'd like more polish (particles, 3D rose, sound, or a staged animation).
