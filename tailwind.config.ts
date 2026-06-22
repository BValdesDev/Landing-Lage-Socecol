import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        socecol: {
          forest: "#143424",
          "forest-light": "#1e4d33",
          moss: "#4a6741",
          sage: "#7d9b76",
          cream: "#fafaf9",
          sand: "#f5f2eb",
          earth: "#b8956a",
          gold: "#c4a35a",
          bark: "#2c3e2d",
          fern: "#3d5c44",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(20, 52, 36, 0.08)",
        card: "0 8px 32px -8px rgba(20, 52, 36, 0.12)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #143424 0%, #1e4d33 45%, #2c3e2d 100%)",
        "accent-gradient":
          "linear-gradient(90deg, rgba(196, 163, 90, 0.15) 0%, rgba(125, 155, 118, 0.2) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
