# Routes and Pages

## Required routes

```txt
/                  Home
/projects          Projects archive
/projects/[slug]   Case study page
/about             About
/contact           Contact
```

## Build priority

```txt
P0: /
P1: /projects
P1: /contact
P2: /about
P2: /projects/[slug]
```

## Shared layout

Every page should include:

```txt
Navbar
NoiseOverlay
ScanlineOverlay
Main content
Footer
```

The Home page should include BootIntro.

## Navbar

Style:
- fixed or sticky
- transparent at top
- thin bottom border after scroll
- small technical labels
- not a normal bulky navbar

Links:

```txt
Studio
Projects
About
Contact
```

Brand:

```txt
Punjab Cyber Studio
```

Optional small label:

```txt
BijliOS v1.0
```

## Footer

Footer should feel like system metadata:

```txt
system_status: active
build_mode: product + interface + automation
location_context: Punjab / India
contact_node: available
```

Do not make a generic footer with huge columns.

## Home page sections

```txt
1. BootIntro
2. HeroCommandCenter
3. IdentityStrip
4. FeaturedProjects
5. ProcessPipeline
6. CyberPunjabScene
7. ContactTerminalCTA
```

## Projects page sections

```txt
1. ArchiveHeader
2. ProjectFilterSystem
3. ProjectGrid
4. ArchiveFooterCTA
```

## Case study template sections

```txt
1. CaseStudyHeader
2. ProblemLog
3. SystemDesign
4. InterfaceScreens
5. BuildNotes
6. ResultNextVersion
```

## About page sections

```txt
1. AboutHero
2. BuilderProfile
3. Philosophy
4. TimelineDirection
5. AboutCTA
```

## Contact page sections

```txt
1. ContactTerminalHero
2. ContactForm
3. DirectLinks
4. SuccessState
```
