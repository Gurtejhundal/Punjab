"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

export function useGsapScrollTrigger(scope: React.RefObject<HTMLElement>, setup: (gsapInstance: typeof gsap) => void) {
  useLayoutEffect(() => {
    if (!scope.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => setup(gsap), scope);

    return () => ctx.revert();
  }, [scope, setup]);
}
