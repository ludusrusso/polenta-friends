# Research: Setup Site and First MVP

**Date**: 2025-09-13
**Status**: Complete

## Technical Decisions

### Frontend Framework
**Decision**: Next.js with App Router + TypeScript
**Rationale**:
- Costituzione specifica Next.js come framework required
- App Router per struttura moderna e performante
- TypeScript per type safety
- Static export per deployment semplice

**Alternatives considered**:
- Vite + React: Scartato perché la costituzione richiede Next.js
- Pages Router: Scartato perché App Router è più moderno

### UI Framework
**Decision**: shadcn/ui + Tailwind CSS
**Rationale**:
- Costituzione richiede shadcn/ui specificamente
- Componenti moderni e customizzabili
- Tailwind già integrato con shadcn/ui
- Design system coerente

**Alternatives considered**:
- Material UI: Scartato per requisito shadcn/ui
- Chakra UI: Scartato per requisito shadcn/ui

### Interactive Map
**Decision**: React Leaflet o React Simple Maps
**Rationale**:
- React Leaflet: Più features, buona per mappe interattive
- React Simple Maps: Più semplice, ottimo per visualizzazioni Italia
- Decisione finale da prendere in fase implementativa

**Alternatives considered**:
- Google Maps: Overkill per showcase semplice
- Mapbox: Complesso setup per caso d'uso semplice

### Package Manager
**Decision**: pnpm
**Rationale**: Costituzione specifica pnpm come required
**Alternatives considered**: npm, yarn - scartati per requisito costituzionale

### Testing Strategy
**Decision**: Testing minimo/opzionale
**Rationale**:
- Sito showcase semplice senza logica complessa
- User feedback indica non priorità per testing
- Focus su implementazione rapida

**Alternatives considered**:
- Jest + RTL: Troppo per sito semplice
- Playwright E2E: Non necessario per showcase

### Styling Approach
**Decision**: Tailwind CSS con CSS Variables per theming
**Rationale**:
- shadcn/ui richiede Tailwind
- CSS Variables permettono theming semplice
- Responsive design built-in con Tailwind

### Content Strategy
**Decision**: Static content in JSON/Markdown files
**Rationale**:
- No database needed per showcase
- Facile da aggiornare
- Performance ottimale per static site

### Deployment
**Decision**: Static export (next export)
**Rationale**:
- Costituzione specifica "static website"
- No server-side rendering needed
- Deploy semplice su qualsiasi CDN

## Implementation Priority

1. **Setup Next.js + shadcn/ui** - Base project structure
2. **Homepage con layout base** - Hero section, navigation
3. **Interactive Italy Map** - Core feature principale
4. **Event Gallery** - Showcase eventi passati
5. **Project Timeline** - Storia del progetto
6. **Regional Coverage** - Visualizzazione regioni
7. **Responsive design** - Mobile optimization
8. **Performance optimization** - Images, lazy loading

## Dependencies Required

### Core
- next (latest)
- react + react-dom
- typescript
- tailwindcss
- @types/node, @types/react, @types/react-dom

### UI Components
- shadcn/ui components (da installare specificamente)
- lucide-react (icons)

### Map Visualization
- react-leaflet OR react-simple-maps (TBD)
- leaflet (se Leaflet chosen)

### Build & Development
- eslint + eslint-config-next
- prettier (opzionale)

## File Structure Plan

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── eventi/            # Event gallery pages
│   ├── timeline/          # Timeline page
│   └── regioni/           # Regional coverage
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── map/              # Interactive map components
│   ├── events/           # Event-related components
│   └── layout/           # Layout components (header, footer)
├── lib/
│   └── utils.ts          # Utility functions
├── data/                 # Static content
│   ├── events.json       # Event data
│   ├── regions.json      # Regional data
│   └── timeline.json     # Timeline data
└── styles/
    └── globals.css       # Global styles
```

## Next Steps for Phase 1

1. Create data model per entities (events, regions, timeline)
2. Define component contracts per UI elements
3. Generate quickstart.md con setup instructions
4. Update agent context file (CLAUDE.md) con project specifics