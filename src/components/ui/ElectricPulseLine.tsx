export function ElectricPulseLine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 900 120" fill="none" aria-hidden>
      <defs>
        <filter id="electric-glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M15 66 C 170 18, 260 92, 390 48 S 610 65, 730 35 S 840 55, 885 38" stroke="rgba(124,124,114,.34)" />
      <path className="pulse-path" d="M15 66 C 170 18, 260 92, 390 48 S 610 65, 730 35 S 840 55, 885 38" stroke="#B7FF3C" strokeWidth="2" filter="url(#electric-glow)" />
    </svg>
  );
}
