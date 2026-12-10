# InteractUp — Website Redesign

A responsive Next.js website redesign for the InteractUp Nexus National Hackathon.

## Project goals

- Present InteractUp's community, programmes and ways to participate.
- Provide a consistent, accessible and responsive experience across desktop and mobile.
- Keep shared UI and page sections reusable without introducing unnecessary abstractions.
- Use verified organisational information only. Do not invent statistics, contact details or official links.

## Tech stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion for interface animation
- Lucide React for icons
- next-themes for light and dark theme support

## Project structure

```text
app/
  layout.tsx       # Root layout, metadata and shared page shell
  page.tsx         # Homepage composition
  globals.css      # Global styles, design tokens and responsive rules

components/
  home/            # Homepage sections
  layout/          # Navbar, footer and theme controls
  ui/              # Reusable interface primitives

public/            # Static assets
```

Keep components close to the part of the site they serve. Add a new folder or dependency only when a real feature requires it.

## Run locally

**Prerequisites:** Node.js (LTS) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

Run these before opening or updating a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

## Collaboration

- `main`: integrated project
- `feature/design`: Person A — visual system, shared UI, navigation, homepage and responsive styling
- `feature/features`: Person B — feature functionality and data

Work on your assigned branch and use pull requests to integrate changes. Coordinate shared component or route changes before editing them.

## Scope and implementation rules

- Keep the implementation focused on the agreed InteractUp website.
- Prefer existing components and dependencies over adding alternatives.
- Do not add placeholder pages, mock statistics, invented content or unused packages.
- Keep navigation links pointed at implemented sections or verified destinations.
- Check mobile layout, keyboard focus and theme behaviour when changing shared UI.
