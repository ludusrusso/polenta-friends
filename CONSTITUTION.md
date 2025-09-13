# Application Constitution

## Project Overview
This is a Next.js frontend application using pnpm as the package manager, focused on SEO optimization and modern UI components with shadcn/ui.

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
- **Metadata API**: Use Next.js App Router metadata API
- **Required Meta Tags**:
  - Title (unique per page)
  - Description (155 characters max)
  - Keywords (relevant to content)
  - Open Graph tags
  - Twitter Card tags
- **Structured Data**: Implement JSON-LD where applicable
- **Sitemap**: Generate dynamic sitemap.xml
- **Robots.txt**: Configure for proper crawling

## shadcn/ui Setup
- **Installation**: Follow official shadcn/ui setup for Next.js
- **Components**: Install only needed components
- **Customization**: Use CSS variables for theming
- **Variants**: Utilize cva (class-variance-authority) for component variants

## Development Standards
- **TypeScript**: Strict mode enabled
- **Linting**: ESLint configuration
- **Formatting**: Prettier configuration
- **Performance**: Optimize images, lazy loading, code splitting
- **Accessibility**: WCAG 2.1 AA compliance

## SEO Best Practices
- **Page Titles**: Descriptive, unique, under 60 characters
- **Meta Descriptions**: Compelling, unique, 150-160 characters
- **Heading Structure**: Proper H1-H6 hierarchy
- **Image Optimization**: Alt tags, next/image component
- **Internal Linking**: Strategic internal link structure
- **Core Web Vitals**: Monitor and optimize performance metrics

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
- **Environment**: Production-ready configuration
- **Build Process**: `pnpm build`
- **Static Export**: Configure if needed for static hosting
- **Environment Variables**: Proper .env configuration