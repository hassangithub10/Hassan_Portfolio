import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#1e1e24",
          red: "#92140c",
          ivory: "#fff8f0",
          sand: "#f3eee7",
          muted: "#69656a",
        },
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-onest)", "system-ui", "sans-serif"],
      },
      maxWidth: { "site": "1440px" },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
