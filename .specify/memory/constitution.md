# Application Constitution

## Project Overview

This is a Next.js frontend application using pnpm as the package manager, focused on SEO optimization and modern UI components with shadcn/ui.

## Project Domain - Polenta & Deploy

**Polenta & Deploy** is a conference project focused on food-themed tech events organized by developers across Italy. This is a showcase website that presents the project and its various spin-offs without revealing registration details (which must remain secret).

### Project Goals

- Create a showcase website that tells the story of the Polenta & Deploy project
- Display what has been accomplished so far
- Feature an interactive map of Italy showing visited regions
- Present various spin-off events and conferences
- Keep registration information confidential and hidden

### Content Strategy

- **Storytelling**: Focus on the journey and community aspect
- **Visual Impact**: Interactive Italy map as centerpiece
- **Event Showcase**: Display past events and regional coverage
- **Community**: Highlight the network of organizers across Italy
- **Secrecy**: No registration forms or "how to join" information
- **No SEO**, no **Indexing**: No SEO is required for this project, the website is only a showcase.

### Key Features Required

- Interactive Italy map showing visited regions
- Event gallery/showcase
- Project timeline or history
- Regional coverage visualization
- Mobile-responsive design for food/travel content
- Strong visual storytelling

## Package Management

- **Package Manager**: pnpm
- **Installation**: `pnpm install`
- **Adding Dependencies**: `pnpm add <package>`
- **Development Dependencies**: `pnpm add -D <package>`
- **Scripts**: Use `pnpm run <script>` or `pnpm <script>`

## Framework & Architecture

- **Framework**: Next.js (App Router recommended)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (required for shadcn/ui)
- **UI Components**: shadcn/ui

## Code Style & Conventions

- **Components**: Named exports only, no default exports
- **File Naming**: kebab-case for all files
- **Component Structure**: Functional components with TypeScript
- **Import Order**: External libraries → Internal components → Relative imports

## SEO Configuration

We do not want to be indexed by search engines, so we will not use any SEO configuration.

## shadcn/ui Setup

- **Installation**: Follow official shadcn/ui setup for Next.js
- **Components**: Install only needed components
- **Customization**: Use CSS variables for theming
- **Variants**: Utilize cva (class-variance-authority) for component variants
- MCP server: use shadcn MCP server to install components.

## Development Standards

- **TypeScript**: Strict mode enabled
- **Linting**: ESLint configuration
- **Formatting**: Prettier configuration
- **Performance**: Optimize images, lazy loading, code splitting
- **Accessibility**: WCAG 2.1 AA compliance

## Testing

NO TESTING REQUIRED

## Observability

NO OBSERVABILITY REQUIRED

## Versioning

NO VERSIONING REQUIRED

## Folder Structure

```
src/
├── app/                    # App Router pages
├── components/            # Reusable components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility functions
├── styles/               # Global styles
└── types/                # TypeScript type definitions
```

## Performance Guidelines

- Use Next.js Image component for all images
- Implement proper caching strategies
- Minimize bundle size
- Lazy load non-critical components
- Optimize fonts with next/font

## Deployment

Static website, no server-side rendering.
