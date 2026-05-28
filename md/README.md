# Punjab Cyber Studio / BijliOS — Codex Build Pack

This folder contains the complete build documentation for a cinematic, scroll-driven portfolio website called **Punjab Cyber Studio / BijliOS**.

The user has already placed generated images inside the project `public` folder. Codex must use the MD files in this `/md` folder as the source of truth.

## Build objective

Create a premium one-page-first portfolio system with optional inner pages.

The visual world combines:

- rural Punjab electricity infrastructure
- transformer / tube-well / wire imagery
- dark cyber-industrial command center UI
- product-builder portfolio structure
- scroll-driven motion
- terminal / OS-like interactions

This should not look like a generic AI portfolio, SaaS template, or neon cyberpunk clone.

## Expected project type

Use:

```txt
Next.js App Router
React
TypeScript
Tailwind CSS
GSAP + ScrollTrigger
Lenis
Motion
Lucide React
```

Optional:

```txt
Spline
Lottie/Rive only for tiny decorative animation
```

## Documentation order for Codex

Read files in this exact order:

```txt
00_MASTER_PROMPT_FOR_CODEX.md
01_CREATIVE_DIRECTION.md
02_ASSET_MANIFEST.md
03_TECH_STACK_AND_SETUP.md
04_ROUTES_AND_PAGES.md
05_COMPONENT_SYSTEM.md
06_MOTION_SYSTEM.md
07_HOME_PAGE_SPEC.md
08_PROJECTS_PAGE_SPEC.md
09_CASE_STUDY_TEMPLATE_SPEC.md
10_ABOUT_PAGE_SPEC.md
11_CONTACT_PAGE_SPEC.md
12_COPY_SYSTEM.md
13_RESPONSIVE_PERFORMANCE_ACCESSIBILITY.md
14_ASSET_PROMPTS_ARCHIVE.md
15_BUILD_ORDER_AND_QA_CHECKLIST.md
```

## Core instruction

Build the homepage first. Do not build every page before the hero is working.

The first success target is:

```txt
10-second premium hero experience:
black boot screen
terminal boot text
transformer night background
pole/wire parallax layer
electric pulse
command panel reveal
floating status cards
scroll transition
```
