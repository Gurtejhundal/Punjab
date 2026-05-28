# Motion System

Motion is a core part of this website. Build it deliberately.

## Libraries

Use:

```txt
GSAP + ScrollTrigger: scroll choreography
Lenis: smooth scroll
Motion: component-level animation
CSS: simple loops and overlays
```

## Main principle

Do not use AI video as primary motion.

Use:

```txt
static layered images + transparent cutouts + SVG paths + code animation
```

## Motion rules

1. Motion must support the story.
2. Use slow, confident easing.
3. Avoid bounce unless intentionally mechanical.
4. Keep background motion subtle.
5. Never animate too many things at once.
6. Mobile should use simplified motion.
7. Respect reduced motion preferences.

## Timings

```txt
Boot typing: 30–45ms per character
Boot intro total: 3–5s max
Hero background reveal: 1.2–1.6s
Command panel mask reveal: 0.8–1.1s
Status cards stagger: 0.12–0.18s
Electric pulse loop: 4–6s
Project hover: 0.25–0.35s
Section reveal: 0.7–1.0s
```

## Easing

Use:

```txt
power3.out
power2.inOut
expo.out for big reveal
```

Avoid:

```txt
elastic
bounce
back-heavy animations
```

## Home motion map

### BootIntro

- black screen
- terminal lines type in
- electric pulse appears
- boot fades out or collapses upward

### HeroCommandCenter

- background slow scale 1.08 → 1.0
- pole/wire layer parallax
- command panel mask reveal
- floating cards stagger in
- radial glow fades up
- wire pulse loops

### IdentityStrip

- text reveals word-by-word or line-by-line
- portrait reveals with clip-path
- module cards slide/fade in

### FeaturedProjects

- desktop: horizontal scroll/pinned gallery
- mobile: vertical cards
- card hover: slight border glow and `View Case Log` reveal

### ProcessPipeline

- line draws on scroll
- nodes activate sequentially
- electric pulse travels after completion

### CyberPunjabScene

- 2.5D parallax:
  - background slow
  - transformer mid speed
  - wires/poles faster
  - foreground grass fastest
- UI cards float over scene

### ContactTerminalCTA

- terminal command types in
- button glows once
- success state appears on hover/click

## Implementation notes

Create motion constants:

```ts
export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
}
```

For GSAP:
- Use refs.
- Use `gsap.context`.
- Kill triggers on unmount.

For reduced motion:
- Disable scroll scrub.
- Use simple fade-in.
