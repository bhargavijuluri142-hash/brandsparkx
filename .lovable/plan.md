## Goal
Replace the current TanStack Start + Tailwind setup with a pure React SPA (Vite + react-router-dom). Keep the same UI, pages, animations, and behavior. Use plain `.css` files (one per page/component), no Tailwind, no shadcn.

## Stack changes
- **Remove:** `@tanstack/*`, `@radix-ui/*`, `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `tailwind-merge`, `class-variance-authority`, `clsx`, `cmdk`, `vaul`, `react-day-picker`, `embla-carousel-react`, `react-hook-form`, `@hookform/resolvers`, `input-otp`, `react-resizable-panels`, `sonner` (replaced by tiny inline toast), `vite-tsconfig-paths`, `@lovable.dev/vite-tanstack-config`, all TypeScript devDeps.
- **Keep / Add:** `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `recharts`, `axios`, `jspdf`, `vite`, `@vitejs/plugin-react`.

## File layout (new)
```
index.html
vite.config.js
package.json
src/
  main.jsx              // ReactDOM root + BrowserRouter
  App.jsx               // <Routes> with Navbar/Footer shell
  styles/
    global.css          // CSS variables (light/dark), resets, utility classes (.glass, .btn-brand, .text-gradient)
  context/
    ThemeContext.jsx    // existing logic, unchanged
  components/
    layout/
      Navbar.jsx + Navbar.css
      Footer.jsx + Footer.css
    Toast.jsx + Toast.css     // tiny replacement for sonner (success/error/info)
  pages/
    Home.jsx + Home.css
    Generate.jsx + Generate.css
    History.jsx + History.css
    Analytics.jsx + Analytics.css
    NotFound.jsx + NotFound.css
  hooks/useLocalHistory.js   // unchanged
  services/api.js            // unchanged
  utils/constants.js         // unchanged
```

## Migration steps
1. **Delete TanStack/Tailwind world:** `src/routes/*`, `src/routeTree.gen.ts`, `src/router.tsx`, `src/server.ts`, `src/start.ts`, `src/lib/*`, `src/components/ui/*`, `src/hooks/use-mobile.tsx`, `src/styles.css`, `tsconfig.json`, `bunfig.toml`, `vite.config.ts`, `.lovable/`, `eslint.config.js` (replaced with minimal).
2. **New `package.json`** with the minimal deps above, scripts `dev`/`build`/`preview`.
3. **New `vite.config.js`** with `@vitejs/plugin-react` + `@` alias to `/src`.
4. **New `index.html`** with Google Fonts (Space Grotesk + Inter) and `<div id="root">`.
5. **New `src/main.jsx`** mounts `<BrowserRouter><App/></BrowserRouter>`.
6. **`src/App.jsx`** = ThemeProvider + Navbar + Routes (`/`, `/generate`, `/history`, `/analytics`, `*`) + Footer + Toast container.
7. **`global.css`** ports CSS variables (light/dark) from current `styles.css`, plus reusable classes (`.glass`, `.bg-gradient-brand`, `.text-gradient`, `.card-hover`, `.btn`, `.btn-brand`, `.btn-outline`, `.container`, `.muted`, etc.).
8. **Per-page CSS files** convert the Tailwind utility soup into named classes (e.g. `.hero`, `.hero-title`, `.feature-grid`, `.feature-card`, `.form-field`, `.result-card`, `.analytics-stat`, etc.). JSX uses `className="..."` referencing those.
9. **Router swap:** `Link`/`NavLink`/`useNavigate`/`useLocation` from `react-router-dom`. No `head()` — set `document.title` via a small `useDocumentTitle` hook per page.
10. **Sonner replacement:** small `Toast` component with `toast.success/error/info` exported from `components/Toast.jsx` (uses framer-motion).
11. **Generate page** keeps all logic; jsPDF export untouched; replace `require("lucide-react")` inside `DiagnosisOutput` with a proper top-of-file import (the `require` is actually a bug in the current code).
12. **Verify** dev server boots cleanly, all 4 routes render, theme toggle works, PDF export works.

## Out of scope
- Backend/API behavior unchanged (still calls `axios` to `localhost:5000/api`).
- No new features — UI parity only.
- No TypeScript anywhere.

Approve and I'll execute the migration end-to-end.