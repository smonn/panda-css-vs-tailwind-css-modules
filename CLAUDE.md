# Next.js Styling Performance Comparison - CLAUDE.md

This file contains essential commands and setup information for Claude Code sessions.

**Last Updated**: 2025-08-28 (Updated project structure)

## Quick Start Commands

### Initial Project Setup
```bash
# Create Next.js project with latest version
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Install core dependencies
pnpm add radix-ui @pandacss/dev

# Initialize Panda CSS
npx panda init --postcss
```

### Development Commands
```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint

# Run type checking
pnpm tsc --noEmit
```

### Performance Analysis
```bash
# Bundle analyzer (install first if needed)
pnpm add -D @next/bundle-analyzer
pnpm run analyze

# Build time measurement
time pnpm build

# Lighthouse CI (install first if needed) 
pnpm add -D @lhci/cli
pnpm run lighthouse
```

## Project Structure

```
nextjs-styling-perf/
├── .claude/
│   └── nextjs-styling-performance.md
├── CLAUDE.md (this file)
├── src/
│   └── app/
│       ├── css-modules/
│       │   ├── dashboard/
│       │   │   ├── page.tsx
│       │   │   └── page.module.css
│       │   └── (components)/
│       │       ├── Button/
│       │       │   ├── Button.tsx
│       │       │   └── Button.module.css
│       │       └── Card/
│       │           ├── Card.tsx
│       │           └── Card.module.css
│       ├── panda-css/
│       │   ├── dashboard/
│       │   │   └── page.tsx
│       │   └── (components)/
│       │       ├── Button/
│       │       │   └── Button.tsx
│       │       └── Card/
│       │           └── Card.tsx
│       └── (shared)/
│           └── types/
│               └── components.ts
├── panda.config.ts
├── performance-metrics/
└── scripts/
    └── benchmark.js
```

## Package Versions (Latest as of 2025-08-28)

- **Next.js**: Latest (via create-next-app)
- **Panda CSS**: v1.0+ (stable release)
- **Radix UI**: v1.4.3 (unified package)
- **Node.js**: 18.18+ required

## Configuration Files

### package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev --turbo",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "analyze": "ANALYZE=true next build",
    "lighthouse": "lhci autorun",
    "benchmark": "node scripts/benchmark.js",
    "prepare": "panda codegen"
  }
}
```

### Key Dependencies to Install
```bash
# Core styling dependencies
pnpm add @pandacss/dev radix-ui

# Performance monitoring
pnpm add -D @next/bundle-analyzer @lhci/cli lighthouse

# Development tools
pnpm add -D @types/node typescript

# Optional: Charts/data visualization
pnpm add recharts @radix-ui/react-icons

# Optional: Development experience
pnpm add -D prettier @typescript-eslint/parser
```

## Development Workflow

### Starting a New Feature
1. Check current branch and planning document
2. Update `.claude/nextjs-styling-performance.md` with progress
3. Create components in both `css-modules/(components)/` and `panda-css/(components)/` folders
4. Co-locate `.module.css` files with components in CSS Modules approach
5. Test both approaches side-by-side
6. Document performance differences

### Before Each Session
1. Read `.claude/nextjs-styling-performance.md` for current status
2. Check latest todos and implementation phase
3. Pull any updates and run `pnpm install`
4. Start development server with `pnpm dev`

### Performance Testing Routine
```bash
# Development metrics
pnpm dev & # Note startup time
# Test HMR speed by making changes

# Production metrics  
pnpm build # Note build time
pnpm run analyze # Bundle size analysis
pnpm run lighthouse # Performance scores
```

## Common Commands & Troubleshooting

### Panda CSS Commands
```bash
# Generate Panda CSS utilities
pnpm panda codegen

# Watch for changes (development)
pnpm panda --watch

# Debug generated CSS
pnpm panda debug
```

### Next.js Commands
```bash
# Clear Next.js cache
rm -rf .next

# Clear all caches
rm -rf .next node_modules/.cache

# Development with detailed output
pnpm dev --debug

# Build with analysis
ANALYZE=true pnpm build
```

### Git Workflow (if needed)
```bash
# Create feature branch for new styling approach
git checkout -b feature/css-modules-implementation
git checkout -b feature/panda-css-implementation

# Compare branches
git diff main feature/css-modules-implementation -- src/app/css-modules/
```

## Performance Benchmarking

### Automated Metrics Collection
The project should include automated scripts to collect:
- Bundle sizes (JS/CSS)
- Build times
- Development server startup
- HMR response times
- Lighthouse scores

### Manual Testing Checklist
- [ ] Development server startup time
- [ ] Hot module replacement speed
- [ ] Build time comparison
- [ ] Bundle size analysis
- [ ] Lighthouse audit (dev/prod)
- [ ] TypeScript compilation speed
- [ ] IDE autocomplete performance

## Notes for Claude Code Sessions

### Session Preparation
1. Always check `.claude/nextjs-styling-performance.md` for latest status
2. Review completed phases and current todos
3. Understand which components are implemented in which approach

### Best Practices
- Implement features in both styling approaches simultaneously
- Document performance observations immediately
- Keep components functionally identical between approaches
- Use consistent TypeScript interfaces
- Measure before and after each significant change

### Common Issues & Solutions
- **Panda CSS not generating styles**: Run `pnpm panda codegen`
- **TypeScript errors with Panda**: Check `panda.config.ts` configuration
- **CSS Modules not working**: Verify `.module.css` naming convention and co-location with components
- **Build failures**: Check for syntax errors in both style approaches

---

**Important**: Keep this file updated with new commands, configurations, and discoveries during development. This serves as the primary reference for all Claude Code sessions.