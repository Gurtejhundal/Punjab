import { assets } from "@/lib/assets";

export function ScanlineOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.06]"
      style={{
        backgroundImage: `url(${assets.home.scanline}), repeating-linear-gradient(0deg, rgba(255,255,255,0.07) 0, rgba(255,255,255,0.07) 1px, transparent 1px, transparent 5px)`,
      }}
    />
  );
}
