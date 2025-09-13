# Claude Code Context: Polenta & Deploy Showcase

## Project Overview
Next.js TypeScript showcase website for the Polenta & Deploy project - food-themed tech conferences across Italy. Static site with interactive Italy map, event galleries, and project timeline.

## Recent Changes (Feature 001-setup-site-and)
- Added complete project planning and specifications
- Defined data models for events, regions, timeline
- Created component contracts for UI elements
- Setup instructions for Next.js + shadcn/ui + TypeScript

## Tech Stack
- **Framework**: Next.js (App Router) with TypeScript
- **UI**: shadcn/ui + Tailwind CSS
- **Package Manager**: pnpm (required)
- **Deployment**: Static export (no server-side rendering)
- **Map**: React Leaflet or React Simple Maps (TBD)

## Architecture
- Frontend-only static showcase website
- No backend/database - static JSON data files
- Component-based architecture with shadcn/ui
- Responsive design for mobile/desktop

## Key Features
- Interactive Italy map showing visited regions
- Event gallery/showcase of past conferences
- Project timeline and milestones
- Regional coverage visualization
- Mobile-responsive design
- No SEO/indexing (private showcase)

## Development Standards
- **Components**: Named exports only, kebab-case files
- **No default exports**: Use `export { ComponentName }`
- **TypeScript**: Strict mode, proper type definitions
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Next.js Image optimization, lazy loading

## File Structure
```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── map/               # Interactive map components
│   ├── events/            # Event-related components
│   └── layout/            # Layout components
├── lib/                   # Utilities and types
├── data/                  # Static JSON data files
└── styles/                # Global styles
```

## Commands
- `pnpm dev` - Development server
- `pnpm build` - Build for production
- `pnpm dlx shadcn@latest add <component>` - Add shadcn/ui components

## Current Phase
**Feature 001-setup-site-and**: Initial site setup and MVP
- ✅ Project planning and research complete
- ✅ Data models and contracts defined
- ✅ Component architecture planned
- 🔄 Implementation phase ready to begin

## Important Notes
- No testing framework required (simple showcase site)
- Keep registration information secret (no "how to join")
- Focus on visual storytelling and community showcase
- Static data only - no CMS or admin interface needed