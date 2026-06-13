# @ord/ds — One Room Digital Design System

**Refined Midnight.** The shared design system for the One Room Digital web estate
(homepage + the free audit tools). Tokens, a Tailwind preset, animations, CVA
primitives, tool components, chrome shells, and the brand layer — one room, distinct doors.

This package **ships raw JSX + raw CSS** (no build step, no `dist/`). Each consuming
app compiles it with its own Vite + Tailwind pipeline. That keeps the package
zero-maintenance but requires **three consumer-side wiring changes** (below). Prove
them before relying on this in production — the consuming app must transpile the
package out of `node_modules`, scan it with Tailwind, and provide framer-motion as a peer.

---

## Install

Consume via a **pinned git tag** (never a moving branch — Vercel caches `github:`
installs by ref, and a branch ref will silently serve stale code):

```bash
npm install github:robmartinrivera/oneroomdigital-design-system#v0.1.0
```

`package.json`:

```json
"@ord/ds": "github:robmartinrivera/oneroomdigital-design-system#v0.1.0"
```

Install the **peer dependencies** the package needs (most are already present in
the audit apps; `oneroomdigital` and `ai-crawlability-check` must add `framer-motion`):

```bash
npm install react react-dom lucide-react clsx tailwind-merge class-variance-authority @radix-ui/react-slot framer-motion
```

There are **no `dependencies`** — only `peerDependencies` — so the app owns every
runtime version. `tailwindcss` is a devDependency of the package (already in every app).

---

## The three required wiring changes

### 1. Vite must transpile the package out of `node_modules`

esbuild skips JSX in `node_modules` by default. Tell `@vitejs/plugin-react` to
include the package, and exclude it from dep pre-bundling:

```js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      include: ['src/**/*.jsx', '**/node_modules/@ord/ds/**/*.jsx'],
    }),
  ],
  optimizeDeps: {
    exclude: ['@ord/ds'],
  },
  // ...keep your existing `resolve.alias` for the app's own '@' alias
});
```

### 2. Tailwind must scan the package

Add the preset for the theme (colors, radius, fonts, keyframes). Then — this is
**mandatory** — add a **relative `./node_modules/@ord/ds/...` glob** to your own
`content` array so Tailwind generates the DS classes.

> **Why the relative glob is required (verified in Phase 0):** Tailwind v3
> **silently ignores absolute `node_modules` paths** in `content`, including the
> path the preset self-registers via `path.join(__dirname, …)`. A **relative**
> `./node_modules/...` glob in the *app's* config bypasses that ignore. Without
> it, every DS-only class (`tracking-wider`, `tabular-nums`, the score/finding
> styles, etc.) gets tree-shaken to nothing and DS components render unstyled.
> The preset's self-registered path still helps in workspace/symlink setups, but
> for a `github:` install you **must** add the relative glob below.

```js
// tailwind.config.js  (CommonJS)
module.exports = {
  presets: [require('@ord/ds/tailwind-preset')],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
    './node_modules/@ord/ds/src/**/*.{js,jsx}', // REQUIRED — relative, not absolute
  ],
};
```

```js
// tailwind.config.js  (ESM)
import ordPreset from '@ord/ds/tailwind-preset';
export default {
  presets: [ordPreset],
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    './node_modules/@ord/ds/src/**/*.{js,jsx}', // REQUIRED — relative, not absolute
  ],
};
```

After building, confirm a DS-only class made it into the bundle:
`grep tracking-wider dist/assets/*.css` should hit.

### 3. Import the package CSS before your app CSS

In `src/main.jsx`, import the three stylesheets **before** `./index.css`. Your
app's `index.css` keeps the `@tailwind base/components/utilities` directives and
the **per-tool `--accent` / `--gradient-end` override** — nothing else.

```js
import '@ord/ds/styles/tokens.css';       // canonical Refined Midnight vars + fonts
import '@ord/ds/styles/base.css';         // resets, body, focus ring, .glass-card, .gradient-*
import '@ord/ds/styles/animations.css';   // fade-up / fade-in / shimmer
import './index.css';                     // @tailwind directives + your --accent door
```

`framer-motion` is a **required peer** — the shared components (`ScoreGauge`,
`FindingCard`, `EmailGate`, `MethodologyPanel`) use it. If it's missing the build
fails loudly.

---

## The "door" mechanism (per-tool accent)

The package default accent is **teal** (home). Each tool wears its own door by
overriding two vars in its own `index.css`, after importing the package tokens:

```css
/* ai-crawlability-check — emerald */
:root { --accent: 160 84% 42%; --gradient-end: 160 84% 45%; }

/* datalayer-audit — cyan */
:root { --accent: 195 90% 55%; --gradient-end: 195 90% 55%; }

/* oneroomdigital — teal (matches default; can omit) */
```

`--primary` (violet, "the room") and `--ring` stay put everywhere.
`.gradient-accent` / `.gradient-text` read `--primary → --gradient-end`, so each
site wears its door gradient with **zero component changes**.

---

## The relative-`cn` rule

Components import the class merger via a **relative** path — `../lib/cn` — never
the app's `@/` alias (which doesn't exist inside the package). If you add a
component to this package, follow the same rule, or it will break the instant a
consuming app installs it.

---

## Fonts

`tokens.css` `@import`s Inter (400–900) + JetBrains Mono (400–600) from Google
Fonts, so consumers get the brand fonts for free. Remove the `@import` from
`tokens.css` only if you self-host.

---

## Exports

```
@ord/ds                         → barrel (components, primitives, brand, cn, motion)
@ord/ds/tailwind-preset         → the Tailwind preset (CommonJS)
@ord/ds/styles/tokens.css       → CSS variables + font import
@ord/ds/styles/base.css         → resets + .glass-card / .gradient-*
@ord/ds/styles/animations.css   → keyframes + animate-* utilities
@ord/ds/lib/cn                   → cn() directly
@ord/ds/lib/motion               → framer variant presets
@ord/ds/brand/assets/favicon.svg → the door-frame favicon
@ord/ds/brand/assets/og-template → 1200×630 OG template (React/SVG)
```

### Component API quick reference

| Export | Notes |
|---|---|
| `Button` | CVA. Variants incl. `gradient` (the door CTA). |
| `Badge` | CVA. Variants incl. `success` / `warning` / `info`. |
| `Input` | CVA-less styled input. |
| `ScoreGauge` | 3-band canonical scale (≥80 Strong / ≥50 Needs work / Critical). `scoreMeta(score)` exported. Props `{score, label, size, delay}`. |
| `FindingCard` | `{finding, index, locked}`. `SEVERITY_RANK` exported for sorting. |
| `EmailGate` | `{onSubmit, isLoading, error?, lockedCount?}`. **Payload-agnostic** — calls `onSubmit(email)`; the app owns `/api/lead`. |
| `LoadingState` | `{currentStep, steps?, title?, subtitle?}`. `DEFAULT_STEPS` exported. |
| `MethodologyPanel` | `{collapsible?, title?, children}` — domain copy passed as children. |
| `Section` | `{title, subtitle, icon, children}`. |
| `Hero` / `Navbar` / `Footer` | Layout shells — slot your own copy/actions. |
| `Logo` / `DoorMark` | Brand marks. `{variant, accent}`. |

---

## Version discipline

Pin every consuming app to a **git tag**. Bump the tag deliberately, then bump the
ref in each app. Never point an app at `#main`.
