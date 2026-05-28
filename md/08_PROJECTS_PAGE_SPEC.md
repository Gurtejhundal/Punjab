# Projects Page Spec

Route:

```txt
/projects
```

## Page goal

Show projects as an operating-system archive, not a normal portfolio grid.

## Header

### Title

```txt
Project Archive
```

### Subline

```txt
A collection of product systems, interfaces, and automation experiments built around real use-cases.
```

### Background

```txt
projects_archive_bg.webp
```

## Filters

Create filter chips:

```txt
all
web
ai
automation
concept
prototype
shipped
research
```

Use Motion layout animation when filtering.

## Project data

Create:

```txt
/src/lib/projects.ts
```

Project object:

```ts
export type Project = {
  slug: string;
  title: string;
  status: "shipped" | "prototype" | "research" | "concept";
  type: string;
  problem: string;
  systemIdea: string;
  stack: string[];
  image: string;
  category: string[];
}
```

## Projects

### Hospital Digital System

```txt
slug: hospital-digital-system
status: prototype
type: web system
category: web
problem: local hospital needs credibility, service clarity, and patient contact flow
systemIdea: trust-first website with services, doctor profile, appointment/contact modules
stack: Next.js, Tailwind, animations, contact form
image: projects_hospital_cover.webp
```

### B.I.R Desktop Assistant

```txt
slug: bir-desktop-assistant
status: concept
type: AI desktop assistant
category: ai, automation
problem: PC workflows require too many repeated manual actions
systemIdea: local assistant with small orb mode, full-screen command mode, voice/clap activation concept
stack: Python/desktop concept, AI workflow, UI prototype
image: projects_bir_cover.webp
```

### Rural Smart Irrigation

```txt
slug: rural-smart-irrigation
status: research
type: hardware + alert system
category: automation
problem: farmers waste time checking electricity and irrigation status
systemIdea: GSM/IVR electricity availability alert and remote motor control
stack: GSM, IVR/DTMF, relay control, field installation model
image: projects_irrigation_cover.webp
```

### Public Transport Payment

```txt
slug: public-transport-payment
status: concept
type: mobile payment app
category: concept
problem: passengers and conductors struggle with cash/change for short rides
systemIdea: simple mobile fare payment flow for buses/local transport
stack: mobile UX, UPI-like flow, product concept
image: projects_transport_cover.webp
```

### Premium Portfolio System

```txt
slug: premium-portfolio-system
status: prototype
type: animated portfolio
category: web
problem: normal student portfolios look forgettable
systemIdea: cinematic personal operating system with project archive and motion design
stack: Next.js, GSAP, Lenis, Motion
image: projects_portfolio_cover.webp
```

### Local Business Website System

```txt
slug: local-business-website-system
status: prototype
type: business website
category: web
problem: small businesses need trust, service clarity, and lead capture
systemIdea: premium local business website with services, gallery, contact, booking
stack: Next.js, Tailwind, forms
image: projects_business_cover.webp
```

## Card design

Each card:

```txt
image
status badge
type
title
problem
system idea
stack chips
View Case Log button
```

## Motion

- cards reveal in stagger
- hover shows terminal line:
  `open_case_log --project "[slug]"`
- active filters glow
- project cards should not bounce
- use small translateY and border glow only

## Footer CTA

Copy:

```txt
Have a real problem that deserves more than a template?
```

CTA:

```txt
Open Contact Terminal
```
