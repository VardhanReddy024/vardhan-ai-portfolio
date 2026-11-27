import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        card: "#FFFFFF",
        surface: "#F1F5F9",
        border: "#E2E8F0",
        ink: "#0F172A",
        muted: "#475569",
        subtle: "#64748B",
        accent: {
          DEFAULT: "#2563EB",
          hover: "#1D4ED8",
          subtle: "#EFF6FF",
        },
        teal: {
          accent: "#0D9488",
        },
        btn: {
          DEFAULT: "#0F172A",
          hover: "#2563EB",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        xs: "0 1px 2px rgba(15, 23, 42, 0.04)",
        enterprise:
          "0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.06)",
        "enterprise-hover":
          "0 4px 12px rgba(15, 23, 42, 0.06), 0 16px 32px -6px rgba(37, 99, 235, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
