# Scroll Effect Implementation

## Required libraries
Use:

```txt
gsap
ScrollTrigger
lenis
motion
```

## SmoothScrollProvider
Create a client component:

```tsx
"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

## Hero parallax
Use refs and GSAP context.

Required selectors:

```txt
[data-hero-bg]
[data-pole-layer]
[data-wire-layer]
[data-command-panel]
[data-status-card]
```

Animate:

```txt
hero background scale 1.08 → 1
pole layer yPercent 10, xPercent -4
wire layer yPercent -8, xPercent 6
command panel reveal
cards stagger reveal
```

## Horizontal project scroll
Desktop only:

```txt
[data-project-section]
[data-project-rail]
```

Pin project section and translate rail horizontally.

On mobile, disable horizontal scroll and stack cards vertically.

## Pipeline draw
Use SVG path with `strokeDasharray` and `strokeDashoffset`.

Animate path draw on scroll.

## Electric pulse
Use SVG/CSS/GSAP. Keep it subtle. It should look like a signal, not cartoon lightning.
