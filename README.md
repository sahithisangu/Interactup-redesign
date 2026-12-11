:::writing{variant="document" id="82101"}
# InteractUp — Website Reimagination

A redesigned website experience for InteractUp, a student community focused on communication, professional development, collaboration, entrepreneurship and community engagement.

## Project Overview

This project reimagines the official InteractUp website with a modern, responsive and interactive interface. It organizes the organisation's initiatives, practice experiences, community activities, institutional opportunities and application destinations into a clearer website experience.

The redesign aims to improve navigation, content discovery, accessibility and user engagement while preserving the identity and available information of the original organisation.

## Technology Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- next-themes

## Features

### Homepage
- Redesigned landing page
- Main navigation
- Featured initiatives
- Audience discovery
- Calls to action

### Programs
- Initiative directory
- Search and category filtering
- Program detail drawer
- Organized initiative information

### Practice
- Circle Quiz with recommendation results
- Speak Booth with a timed speaking challenge
- Streak Ladder with locally stored demonstration progress

### Community
- Event gallery with categories
- Community announcements
- Historical announcement presentation

### Partnerships
- College partnership benefits
- Corporate collaboration and live-project tracks

### Audience Pages
- Students
- Builders
- Immersion

### Join Portal
- Centralized application destination directory
- Verified official application links
- Pending destinations clearly identified

## Routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/programs` | Initiatives |
| `/practice` | Interactive practice features |
| `/community` | Events and announcements |
| `/colleges` | College partnerships |
| `/partners` | Corporate partnerships |
| `/students` | Student audience |
| `/builders` | Builder audience |
| `/immersion` | Immersion opportunities |
| `/join` | Application portal |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000.

### Production Build

```bash
npm run build
```

### Quality Checks

```bash
npm run lint
npm run typecheck
```

## Project Structure

```text
app/             Next.js routes
components/      Reusable UI and feature components
data/            Initiative and application data
lib/             Shared utilities
public/           Static assets
```

## Important Implementation Notes

- Application destinations are included only where an official destination could be verified.
- Other application entries are marked as pending confirmation.
- Speak Booth is a timer-based practice feature and does not record or evaluate audio.
- Streak Ladder is a local demonstration and is not an official certificate or achievement verification system.
- Community announcements retain their historical context.
- Committee profiles are not fabricated where official information is unavailable.

## Collaboration

The project was developed collaboratively using separate feature branches for design and feature implementation.

- `feature/design`: shared design system and homepage
- `feature/features`: feature pages, data and application portal
- `main`: final integrated project

## Deployment

The final integrated project can be deployed using Vercel after branch integration and final verification.

## Acknowledgement

This project was developed as part of the InteractUp Nexus National Hackathon — Website Reimagination Challenge.
:::