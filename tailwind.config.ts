import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#1a1a18",
          mid: "#242420",
          light: "#2e2e2a",
        },
        sand: {
          DEFAULT: "#f2ebe0",
          mid: "#e8dfd0",
        },
        gold: {
          DEFAULT: "#c9a84c",
          warm: "#e8c97a",
          dim: "rgba(201,168,76,0.15)",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.35em",
        wider2: "0.25em",
        wide2: "0.18em",
      },
    },
  },
  plugins: [],
};

export default config;
