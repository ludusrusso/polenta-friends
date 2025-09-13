# Quickstart: Polenta & Deploy Showcase Site

## Prerequisites

- Node.js 24+ installed
- pnpm installed (`npm install -g pnpm`)
- Git

## Setup Steps

### 1. Initialize Next.js Project

```bash
# From repository root
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 2. Install shadcn/ui

```bash
pnpm dlx shadcn@latest init
```

Answer prompts:

- Style: Default
- Base color: Slate
- CSS variables: Yes

### 3. Install Required shadcn/ui Components

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add navigation-menu
pnpm dlx shadcn@latest add badge
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add carousel
```

### 4. Install Additional Dependencies

```bash
# Map visualization (choose one during implementation)
pnpm add react-leaflet leaflet
# OR
pnpm add react-simple-maps

# Icons
pnpm add lucide-react

# Type definitions
pnpm add -D @types/leaflet
```

### 5. Create Project Structure

```bash
mkdir -p src/components/{ui,map,events,layout}
mkdir -p src/lib
mkdir -p src/data
mkdir -p src/app/{eventi,timeline,regioni}
```

### 6. Add Sample Data Files

Create initial data files:

- `src/data/events.json`
- `src/data/regions.json`
- `src/data/timeline.json`
- `src/data/stats.json`

### 7. Configure Next.js

Update `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Static export
  images: {
    unoptimized: true, // Required for static export
  },
};

module.exports = nextConfig;
```

### 8. Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Export static site
pnpm build && pnpm export
```

## Verification Steps

### 1. Basic Setup Working

- [ ] `pnpm dev` starts without errors
- [ ] http://localhost:3000 shows Next.js welcome page
- [ ] shadcn/ui components can be imported
- [ ] TypeScript compilation works

### 2. Project Structure Created

- [ ] All required directories exist
- [ ] Data files are properly structured
- [ ] Components can import from correct paths

### 3. Static Export Working

- [ ] `pnpm build` succeeds
- [ ] `out/` directory contains static files
- [ ] Static files can be served locally

## Initial Implementation Order

### Phase 1: Foundation

1. **Setup base layout** (`src/app/layout.tsx`)
2. **Create homepage structure** (`src/app/page.tsx`)
3. **Add navigation component** (`src/components/layout/navigation.tsx`)
4. **Basic responsive styling**

### Phase 2: Core Features

1. **Interactive Italy Map** (`src/components/map/interactive-map.tsx`)
2. **Event Gallery** (`src/components/events/event-gallery.tsx`)
3. **Homepage integration** with map and featured events

### Phase 3: Content Pages

1. **Events page** (`src/app/eventi/page.tsx`)
2. **Timeline page** (`src/app/timeline/page.tsx`)
3. **Regional coverage page** (`src/app/regioni/page.tsx`)

### Phase 4: Polish

1. **Mobile responsive adjustments**
2. **Image optimization and lazy loading**
3. **Performance optimization**
4. **Accessibility improvements**

## Development Guidelines

### File Naming

- Use kebab-case: `interactive-map.tsx`
- No default exports: `export { InteractiveMap }`

### Component Structure

```typescript
// src/components/map/interactive-map.tsx
import { Region } from "@/lib/types";

interface InteractiveMapProps {
  regions: Region[];
}

export function InteractiveMap({ regions }: InteractiveMapProps) {
  return <div>{/* Map implementation */}</div>;
}
```

### Data Loading Pattern

```typescript
// src/lib/data.ts
import eventsData from "@/data/events.json";
import regionsData from "@/data/regions.json";

export const getEvents = () => eventsData;
export const getRegions = () => regionsData;
```

## Troubleshooting

### Common Issues

1. **pnpm command not found**: Install with `npm install -g pnpm`
2. **shadcn/ui init fails**: Ensure TypeScript and Tailwind are properly configured
3. **Static export fails**: Check `next.config.js` output and images config
4. **Map not loading**: Verify map library installation and imports

### Environment Check

```bash
# Verify versions
node --version  # Should be 18+
pnpm --version  # Should be 8+
pnpm list next  # Should show installed Next.js version
```

## Next Steps After Setup

1. Review data models in `/specs/001-setup-site-and/data-model.md`
2. Check component contracts in `/specs/001-setup-site-and/contracts/components.md`
3. Begin implementation following the order above
4. Use `pnpm dev` for live development with hot reload
