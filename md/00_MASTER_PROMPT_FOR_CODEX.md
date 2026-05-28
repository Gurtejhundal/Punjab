# Master Prompt for Codex

You are building a premium animated portfolio website named **Punjab Cyber Studio / BijliOS**.

## Role

Act as a senior creative developer, motion designer, and frontend architect. Do not create a basic portfolio. Build a cinematic scroll-driven website with strong art direction, structured components, and clean engineering.

## Core concept

The website is a **Punjabi cyber-industrial command center**. It merges rural electricity infrastructure, transformer/tube-well/wire visuals, AI systems, product-builder identity, and OS/terminal-inspired UI.

It should feel like:

```txt
a local field problem becoming a high-end digital command system
```

## Hard design rules

1. No generic AI robot heads.
2. No purple-blue SaaS gradients.
3. No random cyberpunk decoration.
4. No childish neon.
5. No fake futuristic clutter.
6. No overanimated circus effects.
7. No stock-template portfolio layouts.
8. No full AI video as the main scroll motion.
9. Use generated images as cinematic layers, not as the entire website.
10. Final UI must be real HTML/CSS components, not screenshots.

## Required stack

Use:

```txt
Next.js App Router
TypeScript
Tailwind CSS
GSAP ScrollTrigger
Lenis smooth scroll
Motion for component animation
Lucide React icons
```

Use shadcn/ui only if useful, but do not let it make the site generic.

## Public assets assumption

The user has pasted generated images into the project `public` folder. Build with this expected folder structure:

```txt
/public/assets
  /home
  /projects
  /case-study
  /about
  /contact
  /textures
  /loops
  /spline
```

If actual filenames differ, create a central asset map file so the user can update paths easily.

Create:

```txt
/src/lib/assets.ts
```

with all image paths defined in one place.

## Required pages

Build these routes:

```txt
/                  Home
/projects          Projects archive
/projects/[slug]   Case study template
/about             About
/contact           Contact
```

If time is limited, prioritize:

```txt
1. Home
2. Projects
3. Contact
4. About
5. Case study template
```

## First build target

Build the Home page first with these sections:

```txt
BootIntro
HeroCommandCenter
IdentityStrip
FeaturedProjects
ProcessPipeline
CyberPunjabScene
ContactTerminalCTA
```

## Motion philosophy

Motion must feel controlled, premium, and physical.

Use:

- boot typing
- mask reveal
- electric pulse following wire path
- subtle parallax
- horizontal project scroll
- pipeline line draw
- terminal typing
- floating cards with very small movement

Avoid:

- random bounce
- spinning icons
- heavy glitch
- cursor trails
- uncontrolled scroll hijacking
- huge AI video backgrounds

## Development output expectation

Create production-grade files, clean components, reusable data structures, and responsive layouts.

Do not hardcode everything into one component.

Use this approximate structure:

```txt
/src
  /app
    /page.tsx
    /projects/page.tsx
    /projects/[slug]/page.tsx
    /about/page.tsx
    /contact/page.tsx
  /components
    /layout
    /sections
    /ui
    /motion
  /lib
    assets.ts
    projects.ts
    copy.ts
    motion.ts
  /styles
```

## Final test

The site should pass this question:

```txt
Does this look like a memorable personal product-builder system, or just another AI portfolio?
```

If it looks generic, redesign the hero and motion system before adding more content.
