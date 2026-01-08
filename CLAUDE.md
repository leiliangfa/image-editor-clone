# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
pnpm dev          # Start development server (Next.js dev mode)
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Project Architecture

This is a Next.js 16 marketing landing page for "Nano Banana" - an AI image editor. The project uses:

- **Framework**: Next.js 16 with App Router
- **UI Library**: shadcn/ui (Radix UI components in "new-york" style)
- **Styling**: Tailwind CSS v4 with OKLCH color space
- **Icons**: lucide-react
- **Package Manager**: pnpm

### Directory Structure

- `app/` - Next.js App Router entry points
  - [layout.tsx](app/layout.tsx) - Root layout with Geist fonts and Vercel Analytics
  - [page.tsx](app/page.tsx) - Main landing page composed of section components
  - [globals.css](app/globals.css) - Global styles with CSS variables for theming

- `components/` - Feature and UI components
  - [hero.tsx](components/hero.tsx) - Hero section with CTA buttons
  - [generator.tsx](components/generator.tsx) - Image upload + prompt input (client component with state)
  - [features.tsx](components/features.tsx) - Feature grid (6 feature cards)
  - [showcase.tsx](components/showcase.tsx) - Example showcases
  - [reviews.tsx](components/reviews.tsx) - User testimonials
  - [faq.tsx](components/faq.tsx) - FAQ section
  - [theme-provider.tsx](components/theme-provider.tsx) - next-themes wrapper
  - `ui/` - 60+ shadcn/ui primitives (Button, Card, Input, etc.)

- `hooks/` - Custom React hooks (use-mobile, use-toast)
- `lib/utils.ts` - `cn()` utility for merging Tailwind classes

### Key Architectural Notes

1. **Path Alias**: `@/*` maps to project root (configured in [tsconfig.json](tsconfig.json#L22))

2. **Theming System**: CSS variables in [app/globals.css](app/globals.css#L6-L76) with OKLCH colors. Dark mode uses `.dark` class with `@custom-variant dark (&:is(.dark *))`. Primary color is banana-yellow themed.

3. **Client Components**: Only [generator.tsx](components/generator.tsx#L1) uses `"use client"` - handles image upload (FileReader) and prompt state.

4. **TypeScript**: Build ignores type errors ([next.config.mjs](next.config.mjs#L3-L5)). Images are unoptimized.

5. **Component Library**: shadcn/ui configured via [components.json](components.json) with:
   - Style: "new-york"
   - Base color: neutral
   - Icon library: lucide-react
