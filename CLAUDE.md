# Next.js Styling Performance Comparison - CLAUDE.md

This file contains essential commands and setup information for Claude Code sessions.

**Last Updated**: 2025-08-28 (Phase 2 Complete + Visual Parity Achieved)

## Quick Start Commands

### Initial Project Setup
```bash
# Create Next.js project with latest version
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Install core dependencies
pnpm add @pandacss/dev @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-toast @radix-ui/react-form @radix-ui/react-icons @radix-ui/react-select

# Initialize Panda CSS
pnpm panda init --postcss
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
│       ├── globals.css (shared base styles only - no frameworks)
│       ├── layout.tsx (root layout)
│       ├── page.tsx (comparison homepage)
│       ├── css-modules/
│       │   ├── globals.css (Tailwind + shared base)
│       │   ├── layout.tsx (imports CSS Modules globals)
│       │   ├── dashboard/
│       │   │   └── page.tsx ✅
│       │   └── (components)/
│       │       ├── Button/ ✅ (Button.tsx + Button.module.css)
│       │       └── Card/ ✅ (Card.tsx + Card.module.css)
│       ├── panda-css/
│       │   ├── globals.css (Panda layers + shared base)
│       │   ├── layout.tsx (imports Panda globals)
│       │   ├── dashboard/
│       │   │   └── page.tsx ✅
│       │   └── (components)/
│       │       ├── Button/ ✅ (Button.tsx with cva patterns)
│       │       └── Card/ ✅ (Card.tsx with semantic tokens)
│       └── (shared)/
│           └── types/
│               └── components.ts ✅
├── styled-system/ (generated Panda utilities)
├── panda.config.ts ✅
├── postcss.config.cjs ✅
└── performance-metrics/ (ready for benchmarking)
```

## Package Versions (Latest as of 2025-08-28)

- **Next.js**: 15.5.2 (with Turbopack support)
- **Panda CSS**: 1.2.0 (stable release)
- **Radix UI**: Multiple packages v1.1.15 - v2.2.6
- **React**: 19.1.0
- **TypeScript**: 5.9.2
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

# Kill dev server properly when done
kill -9 $(lsof -ti :3000) 2>/dev/null || true

# Production metrics  
pnpm build # Note build time
pnpm run analyze # Bundle size analysis
pnpm run lighthouse # Performance scores
```

## Styling Architecture

### Complete Styling Separation ✅
The project implements complete isolation between styling approaches:

**Root Level** (`src/app/globals.css`):
- Shared CSS custom properties only
- No framework dependencies
- Consistent theming variables

**CSS Modules Route** (`src/app/css-modules/`):
- `globals.css`: Imports Tailwind + shared base
- `layout.tsx`: Imports CSS Modules globals
- Components co-located with `.module.css` files

**Panda CSS Route** (`src/app/panda-css/`):
- `globals.css`: Panda layers + shared base
- `layout.tsx`: Imports Panda globals
- Components use Panda's CSS-in-JS API with `cva()` patterns
- Semantic tokens for dark mode support

### Visual Parity Achieved ✅ (Phase 2)
Both approaches now render pixel-perfect identical layouts:

**Typography Alignment**:
- Custom font size tokens: sm, base, lg, xl, 2xl (matching Tailwind values)
- Custom line height tokens: explicit values for consistent vertical rhythm
- Identical font weights and text rendering

**Color Consistency**:
- Tailwind-compatible color tokens in Panda config
- Semantic tokens for theme-aware colors (card.bg, card.border, etc.)
- Dark mode: both use `prefers-color-scheme: dark` media queries

**Component Parity**:
- Button: 3 variants × 3 sizes × 2 states (loading, disabled)
- Card: 3 variants (default, outlined, elevated) + headers + actions
- Shared TypeScript interfaces ensure identical APIs

## Common Commands & Troubleshooting

### Panda CSS Commands
```bash
# Generate Panda CSS utilities
pnpm panda codegen

# Watch for changes (development)
pnpm panda --watch

# Debug generated CSS
pnpm panda debug

# Key Panda CSS files generated:
# - src/styled-system/css (main CSS function)
# - src/styled-system/tokens (design tokens)
# - src/styled-system/patterns (layout patterns)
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
- **Port conflicts**: Use `kill -9 $(lsof -ti :3000) 2>/dev/null || true` to kill dev server
- **Styling conflicts**: Ensure proper globals.css isolation in each route
- **Missing styles**: Check that layout.tsx imports the correct globals.css file

---

**Important**: Keep this file updated with new commands, configurations, and discoveries during development. This serves as the primary reference for all Claude Code sessions.