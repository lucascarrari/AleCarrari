import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        border: "hsl(var(--border))",
        brand: {
          ivory: "hsl(var(--brand-ivory))",
          sand: "hsl(var(--brand-sand))",
          nude: "hsl(var(--brand-nude))",
          sage: "hsl(var(--brand-sage))",
          forest: "hsl(var(--brand-forest))",
          moss: "hsl(var(--brand-moss))",
          gold: "hsl(var(--brand-gold))",
          caramel: "hsl(var(--brand-caramel))",
          cocoa: "hsl(var(--brand-cocoa))",
          ink: "hsl(var(--brand-ink))"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 50px rgba(69, 51, 39, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
