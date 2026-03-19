import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#47cac2", // Payletter Mint
        },
        secondary: {
          DEFAULT: "#47cac2", // unify accent with mint
        },
        background: {
          DEFAULT: "#FFFFFF",
          muted: "#F8F9FA",
        },
        danger: {
          DEFAULT: "#FF3B30", // System Red
        },
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "0.75rem",
        "2xl": "1rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;

