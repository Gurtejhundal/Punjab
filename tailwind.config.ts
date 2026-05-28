import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#070706",
        panel: "#11110F",
        surface: "#171713",
        dust: "#D7C8A3",
        muted: "#8D8878",
        green: "#B7FF3C",
        amber: "#FFB02E",
        danger: "#FF4D3D",
        wire: "#7C7C72",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Space Grotesk", "Inter", "sans-serif"],
        body: ["var(--font-body)", "Geist", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "panel-glow": "0 0 0 1px rgba(215, 200, 163, 0.12), 0 22px 90px rgba(0, 0, 0, 0.45)",
        "green-glow": "0 0 28px rgba(183, 255, 60, 0.2)",
        "amber-glow": "0 0 34px rgba(255, 176, 46, 0.2)",
      },
      backgroundImage: {
        "grid-metal":
          "linear-gradient(rgba(215,200,163,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(215,200,163,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
