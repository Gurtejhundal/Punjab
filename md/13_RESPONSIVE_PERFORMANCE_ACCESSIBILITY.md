# Responsive, Performance, Accessibility

## Responsive behavior

### Desktop

Use full cinematic sections:
- parallax
- pinned scroll
- horizontal project gallery
- floating UI cards

### Tablet

Reduce:
- number of floating cards
- parallax intensity
- section height

### Mobile

Use:
- vertical sections
- no pinned horizontal scroll
- fewer overlays
- smaller background movement
- normal scroll
- simpler card reveal

## Breakpoints

Use Tailwind defaults or:

```txt
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## Performance rules

1. Use `.webp` for backgrounds.
2. Use `.png` only when transparency is required.
3. Compress all images.
4. Use `next/image`.
5. Lazy-load below-the-fold images.
6. Keep video loops subtle and optional.
7. Avoid large uncompressed GIFs.
8. Do not import GSAP into server components.
9. Keep Spline optional and lazy-loaded.

## Video loop rules

If using loops:

```txt
format: .webm
duration: 3–6 seconds
opacity: 0.08–0.25
not central
not required for readability
```

Do not scroll-scrub generated video.

## Accessibility

Required:
- semantic headings
- keyboard focus states
- alt text for meaningful images
- aria-hidden for decorative overlays
- reduced motion support
- readable contrast
- buttons as real buttons/links

## Reduced motion behavior

If user prefers reduced motion:
- disable parallax
- disable pinned sections
- disable line-draw scrub
- use simple fade-in
- keep typing optional or instant

## Loading

Because homepage is image-heavy:
- add a simple loading/boot state
- avoid layout shift
- reserve image sizes
- do not block main interaction for too long

## Final performance target

The site should feel premium, not heavy.

If the site lags, remove effects before removing content.
