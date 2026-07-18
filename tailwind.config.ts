import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        "bg-secondary": "var(--background-secondary)",
        foreground: "var(--foreground)",
        "text-secondary": "var(--foreground-secondary)",
        gold: {
          DEFAULT: "var(--primary)",
          hover: "var(--accent)",
        },
        border: "var(--border)",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        spaceGrotesk: ["var(--font-space-grotesk)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
