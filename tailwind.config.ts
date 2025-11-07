import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef9ff",
          100: "#d6f0ff",
          200: "#b5e2ff",
          300: "#84cdff",
          400: "#51afff",
          500: "#2b8bff",
          600: "#1d6df2",
          700: "#1757d0",
          800: "#1747a3",
          900: "#173d82"
        }
      }
    },
  },
  plugins: [],
};

export default config;
