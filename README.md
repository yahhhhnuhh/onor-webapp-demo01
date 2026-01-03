# Onor Webapp Demo

Interactive demo site built with Next.js (App Router) and Tailwind CSS, featuring a live InteractiveCodeEditor for Tailwind examples.

## Tech Stack
- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- ESLint 9

## Features
- InteractiveCodeEditor component with live preview
  - Supports exampleType: `div`, `button`, `text`, `image`
  - Parses classes/content, nested and wrapper elements
  - Editor with reset-to-default button and real-time preview
- Global styling via Tailwind (app/globals.css)
- Simple homepage and layout using the App Router
- Static assets served from `public/`

## Getting Started

### Prerequisites
- Node.js 18.18+ (or 20+ recommended)
- npm 9+ (comes with Node) or an alternative package manager

### Install dependencies
```
npm install
```

### Run the development server
```
npm run dev
```
Open http://localhost:3000 in your browser.

### Build for production
```
npm run build
```

### Start the production server
```
npm start
```

### Lint
```
npm run lint
```

## Project Structure
```
app/
  component/
    InteractiveCodeEditor.js   # Live Tailwind code editor + preview
  globals.css                  # Global Tailwind v4 styles
  layout.js                    # Root layout and metadata
  page.js                      # Homepage
public/
  *.jpg|*.png|*.svg            # Static images and icons
.eslintrc / eslint.config.mjs  # ESLint configuration
next.config.mjs                # Next.js configuration
package.json                   # Scripts and dependencies
postcss.config.mjs             # Tailwind v4 via @tailwindcss/postcss
README.md
```

## InteractiveCodeEditor Usage
Location: `app/component/InteractiveCodeEditor.js`

Props:
- `defaultCode` (string): initial HTML snippet (with Tailwind classes)
- `title` (string, optional): heading above the editor
- `description` (string, optional): text displayed under the title
- `exampleType` ("div" | "button" | "text" | "image", default: "div"): determines how preview renders

Behavior:
- Parses classes/content from the HTML-like string
- Renders a live preview using Tailwind classes
- Provides a reset button to restore `defaultCode`

## Conventions
This repo follows Conventional Commits for informative history and automated release notes.

Common types:
- `feat`: new feature
- `fix`: bug fix
- `docs`: documentation only
- `style`: formatting only; no logic changes
- `refactor`: code change without feature/bug fix
- `perf`: performance improvement
- `test`: tests only
- `build`: build system or dependencies
- `ci`: CI config/scripts
- `chore`: maintenance tasks
- `revert`: revert a previous commit

Examples:
- `feat(component/InteractiveCodeEditor): add live preview for button and image types`
- `style(app/globals): normalize heading margins`
- `fix(app/page): correct image path for Pretty in Pink logo`

## Deployment
The easiest path is Vercel:
1. Push this repository to GitHub
2. Import the repo in Vercel
3. Vercel auto-detects Next.js and builds/deploys

Manual deployment is also possible with `npm run build` and `npm start` on your own server.

## Troubleshooting
- Tailwind classes not applying: ensure `globals.css` is imported in `app/layout.js`.
- Images not loading: verify paths under `public/` (use `/filename.ext` in `src`).
- Dev server issues: confirm Node version (18.18+), delete `.next/` and retry `npm run dev`.

## Acknowledgements
- Next.js by Vercel
- Tailwind CSS
