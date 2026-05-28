# Punjab Cyber Studio — Visual Rebuild Master Prompt for Codex

## Situation
The first build created the text/content skeleton but failed to use the generated image assets and failed to create the cinematic scroll visual system.

Now the assets have been pasted into the project `public` folder.

## Objective
Turn the current text-first site into the intended cinematic website:

```txt
Punjab Cyber Studio / BijliOS
rural Punjab electricity infrastructure
+ cyber-industrial command UI
+ scroll-driven parallax
+ generated hero images
+ electric pulse layers
+ project mockups
+ terminal/OS interface
```

## Hard requirement
Before coding, inspect the actual `public` folder and list every image file:

```bash
find public -type f
```

Then create/update:

```txt
src/lib/assets.ts
```

Map actual filenames from the public folder to semantic asset names.

Do not assume filenames. Do not invent asset paths. Do not continue until actual paths are mapped.

## Main failure to fix
The current site is mostly text and abstract UI. It does not visibly use the generated hero/background images.

Fix this by implementing:

```txt
1. real hero background image
2. pole/wire foreground layers
3. radial glow
4. noise + scanline overlays
5. command panel visual layer
6. floating status cards
7. project mockup images
8. cyber Punjab parallax scene
9. scroll-driven effects
```

## Build priority
Focus only on `/` homepage until it visually works.

Required homepage sections:

```txt
BootIntro
HeroCommandCenter
IdentityStrip
FeaturedProjects
ProcessPipeline
CyberPunjabScene
ContactTerminalCTA
```

## Required motion
Use:

```txt
GSAP ScrollTrigger
Lenis
Motion
```

Required effects:

```txt
hero background slow zoom
pole/wire parallax
electric pulse following wire/path
command panel mask reveal
floating cards stagger reveal
horizontal project scroll on desktop
pipeline line draw
cyber Punjab 2.5D parallax scene
terminal typing
```

## Completion standard
The homepage must no longer look like a markdown/content mockup. It must look like a cinematic animated landing page with real images visible above the fold and during scroll.
