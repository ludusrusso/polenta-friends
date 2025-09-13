# Tasks: Setup Site and First MVP

**Input**: Design documents from `/specs/001-setup-site-and/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Tech stack: Next.js, TypeScript, shadcn/ui, Tailwind CSS
   → Structure: Single frontend project with static export
2. Load optional design documents:
   → data-model.md: Event, Region, TimelineEntry, ProjectStats entities
   → contracts/: Component contracts for UI elements
   → research.md: Next.js + shadcn/ui + static export decisions
3. Generate tasks by category:
   → Setup: Next.js init, shadcn/ui setup, dependencies
   → Foundation: Data files, type definitions, layout
   → Core: Interactive map, event gallery, timeline components
   → Pages: Homepage, events, timeline, regions pages
   → Polish: responsive design, performance optimization
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Foundation before components before pages
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   → All entities have data files?
   → All components have implementations?
   → All pages implemented?
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Frontend project**: `src/` at repository root
- All paths assume single Next.js project structure

## Phase 3.1: Setup
- [ ] T001 Initialize Next.js project with TypeScript, Tailwind, ESLint using `pnpm create next-app`
- [ ] T002 Initialize shadcn/ui with default configuration in project root
- [ ] T003 [P] Install additional dependencies: lucide-react, react-simple-maps
- [ ] T004 [P] Configure Next.js for static export in next.config.js
- [ ] T005 Create project directory structure: components/{ui,map,events,layout}, lib, data, app/{eventi,timeline,regioni}

## Phase 3.2: Foundation
- [ ] T006 [P] Create TypeScript type definitions in src/lib/types.ts
- [ ] T007 [P] Create Event data file in src/data/events.json with sample data
- [ ] T008 [P] Create Region data file in src/data/regions.json with Italian regions
- [ ] T009 [P] Create Timeline data file in src/data/timeline.json with project milestones
- [ ] T010 [P] Create ProjectStats data file in src/data/stats.json
- [ ] T011 [P] Create data loading utilities in src/lib/data.ts

## Phase 3.3: Core Components Implementation
- [ ] T012 [P] Create SiteLayout component in src/components/layout/site-layout.tsx
- [ ] T013 [P] Create NavigationMenu component in src/components/layout/navigation.tsx
- [ ] T014 [P] Create Hero component in src/components/layout/hero.tsx
- [ ] T015 [P] Create PageHeader component in src/components/layout/page-header.tsx
- [ ] T016 [P] Create InteractiveMap component in src/components/map/interactive-map.tsx
- [ ] T017 [P] Create EventCard component in src/components/events/event-card.tsx
- [ ] T018 [P] Create EventGallery component in src/components/events/event-gallery.tsx
- [ ] T019 [P] Create Timeline component in src/components/events/timeline.tsx
- [ ] T020 [P] Create RegionStats component in src/components/events/region-stats.tsx
- [ ] T021 [P] Create ImageGallery component in src/components/ui/image-gallery.tsx

## Phase 3.4: Pages Implementation
- [ ] T022 Update root layout in src/app/layout.tsx with SiteLayout and global styles
- [ ] T023 Implement homepage in src/app/page.tsx with Hero, InteractiveMap, and featured events
- [ ] T024 [P] Create events page in src/app/eventi/page.tsx with EventGallery
- [ ] T025 [P] Create timeline page in src/app/timeline/page.tsx with Timeline component
- [ ] T026 [P] Create regions page in src/app/regioni/page.tsx with InteractiveMap and RegionStats

## Phase 3.5: Integration & Polish
- [ ] T027 Add responsive design improvements across all components
- [ ] T028 [P] Implement lazy loading for images in EventCard and ImageGallery
- [ ] T029 [P] Add accessibility features: ARIA labels, keyboard navigation, alt text
- [ ] T030 [P] Performance optimization: React.memo, code splitting, image optimization
- [ ] T031 Test static export build and verify all pages work correctly
- [ ] T032 Add mobile-responsive navigation and layout adjustments

## Dependencies
- Setup (T001-T005) before foundation (T006-T011)
- Foundation before components (T012-T021)
- Components before pages (T022-T026)
- Core implementation before polish (T027-T032)
- T006 blocks T007-T011 (types needed for data files)
- T011 blocks T012-T021 (data utilities needed for components)
- T012-T021 blocks T022-T026 (components needed for pages)

## Parallel Example
```
# Launch foundation data tasks together (T007-T010):
Task: "Create Event data file in src/data/events.json with sample data"
Task: "Create Region data file in src/data/regions.json with Italian regions"
Task: "Create Timeline data file in src/data/timeline.json with project milestones"
Task: "Create ProjectStats data file in src/data/stats.json"

# Launch component tasks together (T012-T021):
Task: "Create SiteLayout component in src/components/layout/site-layout.tsx"
Task: "Create NavigationMenu component in src/components/layout/navigation.tsx"
Task: "Create Hero component in src/components/layout/hero.tsx"
Task: "Create PageHeader component in src/components/layout/page-header.tsx"
```

## Notes
- [P] tasks = different files, no dependencies
- Use shadcn/ui components where applicable
- Follow kebab-case naming, no default exports
- Ensure TypeScript strict mode compliance
- Test responsive design on mobile and desktop
- Verify static export works after each phase

## Task Generation Rules
*Applied during main() execution*

1. **From Data Model**:
   - Each entity → data file creation task [P]
   - Type definitions → TypeScript interface task

2. **From Component Contracts**:
   - Each component → implementation task [P]
   - Layout components → shared layout tasks

3. **From Pages Requirements**:
   - Each page route → page implementation task [P]
   - Homepage → integration of multiple components

4. **Ordering**:
   - Setup → Foundation → Components → Pages → Polish
   - Data before components, components before pages

## Validation Checklist
*GATE: Checked by main() before returning*

- [x] All entities have corresponding data files
- [x] All component contracts have implementation tasks
- [x] All page routes have implementation tasks
- [x] Parallel tasks truly independent (different files)
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task
- [x] Dependencies properly ordered
- [x] Foundation → Components → Pages → Polish flow maintained