"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/copy";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-40 transition",
        scrolled ? "border-b border-dust/12 bg-base/82 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group">
          <span className="block font-heading text-sm uppercase tracking-[0.22em] text-dust">Punjab Cyber Studio</span>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-green">BijliOS v1.0</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted transition hover:text-green">
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="border border-green/35 bg-green/10 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-green transition hover:bg-green/15">
          Contact Node
        </Link>
      </nav>
    </header>
  );
}
