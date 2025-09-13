# Component Contracts

## Core Page Components

### HomePage
**Props**: None
**Responsibilities**:
- Render hero section with project introduction
- Display interactive Italy map
- Show featured events highlights
- Provide navigation to main sections
- Handle responsive layout

### InteractiveMap
**Props**:
```typescript
interface InteractiveMapProps {
  regions: Region[];
  onRegionClick?: (regionId: string) => void;
  onRegionHover?: (regionId: string | null) => void;
  selectedRegion?: string;
}
```
**Responsibilities**:
- Render SVG Italy map or Leaflet map
- Highlight visited regions differently from unvisited
- Handle click/hover interactions
- Show region details on interaction
- Responsive map scaling

### EventGallery
**Props**:
```typescript
interface EventGalleryProps {
  events: Event[];
  layout?: 'grid' | 'carousel' | 'list';
  filterByRegion?: string;
  limit?: number;
}
```
**Responsibilities**:
- Display events in specified layout
- Handle image optimization with Next.js Image
- Filter events by region if specified
- Lazy load images for performance
- Mobile-responsive grid/carousel

### EventCard
**Props**:
```typescript
interface EventCardProps {
  event: Event;
  variant?: 'default' | 'compact' | 'featured';
  showLocation?: boolean;
  onClick?: () => void;
}
```
**Responsibilities**:
- Display event information in card format
- Show event images with lazy loading
- Handle different display variants
- Provide click interaction if specified

### Timeline
**Props**:
```typescript
interface TimelineProps {
  entries: TimelineEntry[];
  layout?: 'vertical' | 'horizontal';
  interactive?: boolean;
}
```
**Responsibilities**:
- Display timeline entries chronologically
- Handle different layout orientations
- Provide interactive timeline navigation if enabled
- Responsive design for mobile

### RegionStats
**Props**:
```typescript
interface RegionStatsProps {
  regions: Region[];
  stats: ProjectStats;
  variant?: 'summary' | 'detailed';
}
```
**Responsibilities**:
- Show regional coverage statistics
- Display project overview metrics
- Handle summary vs detailed views
- Visual progress indicators

## UI Components (shadcn/ui based)

### NavigationMenu
**Props**: Standard shadcn/ui NavigationMenu props
**Responsibilities**:
- Main site navigation
- Mobile responsive hamburger menu
- Active route highlighting

### Hero
**Props**:
```typescript
interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  actions?: Array<{ label: string; href: string; variant?: 'default' | 'outline' }>;
}
```
**Responsibilities**:
- Landing page hero section
- Call-to-action buttons
- Background image optimization

### ImageGallery
**Props**:
```typescript
interface ImageGalleryProps {
  images: string[];
  altText: string[];
  aspectRatio?: 'square' | '16:9' | '4:3';
  showThumbnails?: boolean;
}
```
**Responsibilities**:
- Display image galleries with lightbox
- Thumbnail navigation
- Next.js Image optimization
- Accessibility compliance

## Layout Components

### SiteLayout
**Props**:
```typescript
interface SiteLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
}
```
**Responsibilities**:
- Consistent site header/footer
- Responsive layout structure
- SEO meta management (though no indexing needed)

### PageHeader
**Props**:
```typescript
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}
```
**Responsibilities**:
- Consistent page headers
- Breadcrumb navigation
- Typography hierarchy

## Data Hook Contracts

### useEvents
```typescript
function useEvents(regionFilter?: string): {
  events: Event[];
  isLoading: false; // Always false for static data
  error: null; // Always null for static data
}
```

### useRegions
```typescript
function useRegions(): {
  regions: Region[];
  visitedRegions: Region[];
  unvisitedRegions: Region[];
  isLoading: false;
  error: null;
}
```

### useTimeline
```typescript
function useTimeline(): {
  timeline: TimelineEntry[];
  sortedByDate: TimelineEntry[];
  isLoading: false;
  error: null;
}
```

## Error Boundary Contract

### ErrorBoundary
**Props**:
```typescript
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error }>;
}
```
**Responsibilities**:
- Catch and handle React errors
- Display fallback UI for broken components
- Log errors to console in development

## Accessibility Contracts

All components must:
- Support keyboard navigation where applicable
- Provide proper ARIA labels and roles
- Meet WCAG 2.1 AA contrast requirements
- Include alt text for images
- Support screen readers

## Performance Contracts

All components must:
- Use React.memo() where appropriate for expensive renders
- Implement lazy loading for images
- Use Next.js Image component for optimized images
- Avoid unnecessary re-renders
- Support code splitting where beneficial