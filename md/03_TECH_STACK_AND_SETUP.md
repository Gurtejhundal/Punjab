# Tech Stack and Setup

## Required stack

Use:

```txt
Next.js App Router
React
TypeScript
Tailwind CSS
GSAP
GSAP ScrollTrigger
Lenis
Motion
Lucide React
```

## Install commands

```bash
npx create-next-app@latest punjab-cyber-studio --typescript --tailwind --eslint --app --src-dir
cd punjab-cyber-studio

npm install gsap lenis motion lucide-react clsx tailwind-merge
```

Optional:

```bash
npm install @splinetool/react-spline
```

## File structure

Create:

```txt
/src
  /app
    /layout.tsx
    /globals.css
    /page.tsx
    /projects/page.tsx
    /projects/[slug]/page.tsx
    /about/page.tsx
    /contact/page.tsx

  /components
    /layout
      Navbar.tsx
      Footer.tsx
      PageShell.tsx

    /sections
      BootIntro.tsx
      HeroCommandCenter.tsx
      IdentityStrip.tsx
      FeaturedProjects.tsx
      ProcessPipeline.tsx
      CyberPunjabScene.tsx
      ContactTerminalCTA.tsx
      ProjectsArchive.tsx
      AboutHero.tsx
      ContactTerminalHero.tsx

    /ui
      CyberWindow.tsx
      TerminalBox.tsx
      CommandButton.tsx
      StatusBadge.tsx
      ProjectCard.tsx
      SectionLabel.tsx
      NoiseOverlay.tsx
      ScanlineOverlay.tsx
      ElectricPulseLine.tsx
      MagneticButton.tsx
      ModuleCard.tsx

    /motion
      SmoothScrollProvider.tsx
      useGsapScrollTrigger.ts
      TypingText.tsx
      RevealText.tsx
      ParallaxLayer.tsx

  /lib
    assets.ts
    projects.ts
    copy.ts
    motion.ts
    utils.ts
```

## Tailwind theme extension

Add colors:

```ts
colors: {
  base: "#070706",
  panel: "#11110F",
  surface: "#171713",
  dust: "#D7C8A3",
  muted: "#8D8878",
  green: "#B7FF3C",
  amber: "#FFB02E",
  danger: "#FF4D3D",
  wire: "#7C7C72",
}
```

Add font variables:

```txt
--font-heading
--font-body
--font-mono
```

## Global body style

```css
html {
  background: #070706;
}

body {
  background: #070706;
  color: #F4F1E8;
  overflow-x: hidden;
}
```

## Smooth scroll

Implement `SmoothScrollProvider` using Lenis. It should:
- initialize only on client
- connect with requestAnimationFrame
- destroy on unmount
- not break keyboard navigation

## GSAP ScrollTrigger

Register ScrollTrigger only on client:

```ts
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}
```

Use `gsap.context()` inside components and clean up.

## Motion

Use Motion for:
- component mount reveal
- hover
- staggered card reveal
- layout animation
- tiny UI motion

Use GSAP for:
- scroll scrub
- pinned sections
- line drawing
- 2.5D parallax
- horizontal project scroll

## Image performance

Use `next/image` for raster images where possible.

Use CSS background images only when:
- overlay texture
- full-section background
- blend mode effect

## Accessibility

Even cinematic sites need:
- readable text contrast
- focus states
- keyboard navigation
- reduced motion support

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

Disable heavy scroll animation for reduced-motion users.
