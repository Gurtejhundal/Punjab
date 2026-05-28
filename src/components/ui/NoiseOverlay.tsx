import { assets } from "@/lib/assets";

export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.08] mix-blend-screen"
      style={{
        backgroundImage: `url(${assets.home.bootNoise}), radial-gradient(circle, rgba(215,200,163,0.18) 1px, transparent 1px)`,
        backgroundSize: "cover, 4px 4px",
      }}
    />
  );
}
