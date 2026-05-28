# Paste This into Codex

```txt
The current build is text-first and not using the generated images. Rebuild the homepage visually.

First inspect the actual public folder using `find public -type f`. Create/update `src/lib/assets.ts` to map actual image files to semantic names. Do not invent paths.

Then rebuild `/` with real visual layers:
- transformer night background
- pole foreground layer
- wire foreground layer
- noise overlay
- scanline overlay
- radial glow
- command panel reference image or rebuilt UI panel
- floating status cards
- project mockup/reference images

Use GSAP ScrollTrigger + Lenis + Motion to implement:
- hero background slow zoom
- pole/wire parallax
- command panel reveal
- floating card stagger
- horizontal project scroll on desktop
- pipeline line draw
- cyber Punjab parallax scene
- terminal typing

Do not rewrite the concept. Do not rebuild a text-only mockup. The success criterion is that the homepage visibly uses images and feels cinematic during scroll.
```
