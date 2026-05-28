# Build Order and QA Checklist

## Build order

### Step 1 — Create base project

- Set up Next.js App Router.
- Install Tailwind, GSAP, Lenis, Motion, Lucide.
- Create folder structure.
- Create `assets.ts`.
- Create global styles and theme tokens.

### Step 2 — Build layout

- Navbar
- Footer
- NoiseOverlay
- ScanlineOverlay
- SmoothScrollProvider
- PageShell

### Step 3 — Build reusable UI

- CyberWindow
- TerminalBox
- CommandButton
- StatusBadge
- ProjectCard
- SectionLabel
- ElectricPulseLine
- ModuleCard

### Step 4 — Build Home hero only

Build:

```txt
BootIntro
HeroCommandCenter
```

Do not continue until hero feels premium.

Hero success criteria:

```txt
[ ] Background looks cinematic
[ ] Text is readable
[ ] Command panel feels integrated
[ ] Pole/wire parallax works
[ ] Electric pulse is visible but not cheesy
[ ] Boot intro is short
[ ] Mobile does not break
```

### Step 5 — Build Home remaining sections

Build:

```txt
IdentityStrip
FeaturedProjects
ProcessPipeline
CyberPunjabScene
ContactTerminalCTA
```

### Step 6 — Build Projects page

- project data file
- filters
- cards
- archive layout

### Step 7 — Build Contact page

- terminal hero
- form
- direct links
- success state

### Step 8 — Build About page

- about hero
- builder profile
- philosophy
- timeline
- CTA

### Step 9 — Build Case Study template

- dynamic route
- data-driven sections
- fallback for unknown slug

### Step 10 — Polish

- responsive
- reduced motion
- image compression
- hover states
- focus states
- page metadata
- loading behavior

## QA checklist

### Visual

```txt
[ ] Does it avoid generic cyberpunk?
[ ] Does it feel connected to Punjab/electricity/product systems?
[ ] Are colors consistent?
[ ] Is there enough spacing?
[ ] Is text readable over images?
[ ] Are generated image text artifacts hidden or avoided?
```

### Motion

```txt
[ ] Boot intro is not too long
[ ] Scroll animations are smooth
[ ] No jitter from video
[ ] Parallax does not make text unreadable
[ ] Mobile motion is simplified
[ ] Reduced motion works
```

### Engineering

```txt
[ ] Components are reusable
[ ] Asset paths centralized
[ ] No hardcoded image strings everywhere
[ ] No client-only libraries imported in server components incorrectly
[ ] GSAP cleanup works
[ ] No hydration errors
```

### Performance

```txt
[ ] Images compressed
[ ] Below-fold images lazy-loaded
[ ] No giant GIFs
[ ] Video loops are optional and compressed
[ ] Lighthouse performance acceptable
```

### Content honesty

```txt
[ ] Concept projects are labeled concept
[ ] Research projects are labeled research
[ ] Prototype projects are labeled prototype
[ ] No fake metrics
[ ] No exaggerated claims
```

## Final brutal test

Ask:

```txt
Would someone remember this site after seeing 20 other developer portfolios?
```

If no:
- simplify the layout
- strengthen the hero
- reduce generic UI
- make the Punjab/electricity/product-system metaphor clearer
