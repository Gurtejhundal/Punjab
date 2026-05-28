# Home Page Spec

Route:

```txt
/
```

## Page goal

Create a cinematic first impression that shows Gurtej as a builder of AI/product systems rooted in real-world problems.

## Section 1 — BootIntro

### Purpose

Make the site feel like an operating system coming online.

### Copy

```txt
> booting punjab_cyber_studio
> loading local_problem_engine
> scanning product_archive
> initializing command_interface
> ready
```

### Assets

```txt
home_boot_noise_overlay.png
home_scanline_overlay.png
home_hero_wire_cutout.png or SVG wire path
```

### Motion

- type lines sequentially
- show blinking cursor
- small electric pulse appears after `ready`
- transition into HeroCommandCenter

### Build note

Boot should not annoy users. Keep it short. Add `Skip intro` or auto-complete after first visit using localStorage if desired.

## Section 2 — HeroCommandCenter

### Headline

```txt
Building AI systems for real-world problems.
```

### Subline

```txt
Web interfaces, automation tools, and product systems designed with field logic, not template thinking.
```

### CTA buttons

```txt
Open Project Archive
Send Build Request
```

### Visual layers

Back to front:

```txt
1. home_hero_bg_transformer_night.webp
2. home_radial_glow.webp behind command panel
3. home_command_panel_reference.webp or recreated CyberWindow dashboard
4. home_status_card_electricity_reference.webp
5. home_status_card_automation_reference.webp
6. home_status_card_archive_reference.webp
7. home_hero_pole_cutout.png
8. home_hero_wire_cutout.png
9. scanline/noise overlays
```

### Layout

Desktop:
- left: headline/copy/CTA
- right/center: command panel and floating UI cards
- background fills screen

Mobile:
- headline first
- command panel below
- disable heavy parallax

### Motion

- background slow zoom
- command panel reveal using clip-path
- status cards stagger
- pole/wire parallax
- electric pulse along wire

## Section 3 — IdentityStrip

### Copy

```txt
I do not build brochure websites. I build systems — interfaces, automation flows, AI workflows, and product prototypes that solve visible problems.
```

### Visual

Use:

```txt
home_identity_portrait_silhouette.webp
home_identity_module_wall.webp
```

### Module cards

```txt
product.strategy
ai.workflow
interface.systems
automation.logic
field.problem.mapping
```

### Motion

- text reveal line-by-line
- portrait mask reveal
- module cards load like installed packages

## Section 4 — FeaturedProjects

### Title

```txt
Project Archive
```

### Subline

```txt
Selected builds, prototypes, and systems.
```

### Projects

Use these four:

#### Hospital Digital System

```txt
Status: prototype / client-ready
Type: web system
Problem: local hospital needs credible digital presence and patient flow
System idea: doctor profile, services, appointment/contact, trust-first UI
Image: home_project_hospital_mockup.webp
```

#### B.I.R Desktop Assistant

```txt
Status: concept/prototype
Type: AI assistant
Problem: desktop tasks require too much manual switching
System idea: voice/clap-triggered assistant with small orb mode and full command mode
Image: home_project_bir_mockup.webp
```

#### Rural Smart Irrigation

```txt
Status: product research
Type: hardware + alert system
Problem: farmers waste time checking electricity/tube-well status
System idea: GSM/IVR alert and motor control system
Image: home_project_irrigation_mockup.webp
```

#### Public Transport Payment

```txt
Status: concept
Type: mobile payment app
Problem: conductors and passengers struggle with cash/change
System idea: simple digital fare payment flow for short travel
Image: home_project_transport_mockup.webp
```

### Motion

Desktop:
- pinned horizontal scroll

Mobile:
- vertical stack

Card behavior:
- hover opens small terminal log
- status badge glows
- image mask reveal

## Section 5 — ProcessPipeline

### Title

```txt
From field friction to shipped system.
```

### Pipeline

```txt
field problem → user behavior → interface model → build system → test reality → deploy
```

### Visual

Use:

```txt
home_process_pipeline_bg.webp
```

Build the line and nodes with SVG/React.

### Motion

- line draws on scroll
- node activates one-by-one
- final pulse travels through the whole pipeline

## Section 6 — CyberPunjabScene

### Purpose

This is the memorable section. It should feel like the website’s signature moment.

### Visual layers

```txt
home_cyber_punjab_scene_bg.webp
home_transformer_cutout.png
home_tubewell_motor_cutout.png
home_wheat_grass_foreground.png
texture_electric_grid_map.webp
texture_gurmukhi_glyph_pattern.png
```

### Copy

```txt
Local problems are not small problems. They are ignored systems waiting to be redesigned.
```

### Motion

- 2.5D parallax
- electric grid overlay fades in
- dashboard panels appear over scene
- foreground crop moves faster than background

## Section 7 — ContactTerminalCTA

### Copy

```txt
> send --project "serious_build" --to gurtej
request_status: ready
```

### CTA

```txt
Execute Request
```

### Visual

Use:

```txt
home_cta_bg_grid.webp
```

Build terminal with real HTML.

### Motion

- typing command
- cursor blink
- button glow
- success state on click/hover
