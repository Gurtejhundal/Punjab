# Homepage Visual Rebuild Spec

## BootIntro
Keep current boot copy.

Add:
- black full-screen boot layer
- noise overlay
- scanline overlay
- terminal typing
- short electric pulse

Boot must transition into the hero.

## HeroCommandCenter

### Required visual layer stack
From back to front:

```txt
1. base black background
2. hero transformer image
3. radial glow behind command panel
4. command panel reference image or rebuilt CyberWindow UI
5. floating status card images
6. pole cutout
7. wire cutout
8. scanline overlay
9. noise overlay
10. headline and CTA
```

### Desktop layout
```txt
left side: headline, subline, CTA
right/center: command panel + status cards
full background: transformer night image
foreground: pole/wire layer
```

### Mobile layout
```txt
headline top
hero image still visible
command panel below
cards reduced to 1–2
parallax disabled/simplified
```

### Motion
Use GSAP:

```txt
hero background scale: 1.08 → 1
pole layer y/x parallax
wire layer y/x parallax
command panel clip-path reveal
status cards stagger reveal
electric pulse loop every 4–6 seconds
```

## FeaturedProjects
The current project cards are text-only. Add visible project imagery.

Every project card needs:
- image area
- status badge
- type
- title
- problem
- system idea
- stack
- View Case Log button

If project mockup images are not available yet, use the generated command panel/card images temporarily.

## ProcessPipeline
Do not leave as text numbers.

Create:
- SVG line
- six nodes
- animated draw on scroll
- electric pulse after draw

## CyberPunjabScene
Do not leave as text.

Create:
- background image
- pole/wire/transformer layers if available
- grid overlay
- floating telemetry panels
- parallax movement

If only hero images exist, reuse them:
- hero background as scene bg
- pole/wire cutouts as layers
- command panel/status cards as telemetry panels

## ContactTerminalCTA
Keep terminal concept but add:
- dark grid/glow background
- actual terminal window
- command typing
- execute button
