# Claude Code Context: Polenta & Friends Showcase

## Project Overview
Next.js TypeScript showcase website for the Polenta & Friends network - food-themed tech conferences across Italy. Static site with interactive Italy map, event galleries, and project timeline showcasing multiple regional events including Polenta & Deploy, Cacciucco & Deploy, Ciceri & Deploy, and Polenta, Sardine & Deploy.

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
- Interactive Italy map showing visited regions (Tuscany, Puglia, Lombardy)
- Event gallery/showcase of past and upcoming conferences:
  - **Cacciucco & Deploy** (June 2024, Livorno/Tuscany) - Past event
  - **Polenta, Sardine & Deploy** (May 2025, Monte Isola/Lombardy) - Upcoming
  - **Ciceri & Deploy** (September 2025, Salento/Puglia) - Upcoming
- Project timeline and milestones
- Regional coverage visualization with event details
- Mobile-responsive design
- Community showcase with local food themes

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

## Event Data Available
Based on documentation in `/docs/`:
- **Cacciucco & Deploy**: June 6-8, 2024, Poggio all'Agnello, Piombino (Livorno)
- **Polenta, Sardine & Deploy**: May 22-24, 2025, Residence La Perla, Monte Isola (BS)
- **Ciceri & Deploy**: September 11-13, 2025, Victor Village, Marina di Ugento (LE)

## Important Notes
- No testing framework required (simple showcase site)
- Keep registration information secret (no "how to join")
- Focus on visual storytelling and community showcase
- Static data only - no CMS or admin interface needed
- Showcase the food-themed tech conference network across Italy
- Emphasize regional Italian cuisine themes (Cacciucco=Tuscan fish stew, Polenta=Northern Italian, Ciceri=Puglian chickpeas)