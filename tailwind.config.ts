import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f8ff",
          100: "#ecefff",
          500: "#4f46e5",
          700: "#3730a3",
          900: "#1e1b4b"
        }
      }
    }
  },
  plugins: []
};

export default config;
