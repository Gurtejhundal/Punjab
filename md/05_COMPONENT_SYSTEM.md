# Component System

Build reusable components. Do not make one giant page.

## Core UI components

### CyberWindow

Purpose:
A reusable dark OS/window panel.

Props:

```ts
type CyberWindowProps = {
  title?: string;
  eyebrow?: string;
  status?: "active" | "standby" | "prototype" | "offline";
  children: React.ReactNode;
  className?: string;
}
```

Style:
- dark panel
- thin amber border
- subtle inner grid
- optional top terminal bar
- small corner accents

### TerminalBox

Purpose:
Render command-line style copy.

Props:

```ts
type TerminalBoxProps = {
  lines: string[];
  typing?: boolean;
  prompt?: string;
}
```

Use for:
- BootIntro
- ContactTerminalCTA
- CaseStudy Build Notes

### CommandButton

Purpose:
CTA button with system-command feel.

Variants:

```txt
primary
ghost
danger
```

Example text:

```txt
Execute Request
Open Archive
View Case Log
```

### StatusBadge

Purpose:
Small status marker.

Statuses:

```txt
active
prototype
research
concept
shipped
standby
```

### ProjectCard

Purpose:
Consistent project cards across Home and Projects page.

Props:

```ts
type Project = {
  slug: string;
  title: string;
  status: string;
  type: string;
  problem: string;
  systemIdea: string;
  stack: string[];
  image: string;
}
```

### SectionLabel

Small section label like:

```txt
[01] FIELD SIGNAL
[02] PROJECT ARCHIVE
[03] SYSTEM PIPELINE
```

### NoiseOverlay

Global fixed or absolute overlay using:

```txt
assets.home.bootNoise
```

CSS:
- pointer-events none
- opacity 0.05 to 0.12
- mix-blend-mode screen or overlay

### ScanlineOverlay

Global overlay using:

```txt
assets.home.scanline
```

CSS:
- pointer-events none
- opacity 0.04 to 0.08
- fixed inset 0
- z-index high but not above modals

### ElectricPulseLine

Purpose:
Animate an electric pulse along SVG path.

Implementation:
- SVG path
- stroke-dasharray
- stroke-dashoffset animation
- glow filter
- loop every 4–6s

### MagneticButton

Optional:
Subtle pointer movement on hover.

Do not overdo. Maximum movement 8–12px.

### ModuleCard

Purpose:
Skills/modules cards on About/Home.

Example labels:

```txt
ai.workflow
frontend.interface
automation.systems
product.strategy
local.problem.analysis
```

## Component styling principles

- Use less decoration.
- Use more spacing.
- UI should feel technical but readable.
- Generated images can sit behind panels, but real UI must be text and components.

## Do not use

- generic cards with rounded-2xl everywhere without system styling
- rainbow gradients
- huge drop shadows
- random glassmorphism
- 3D tilt on every card
