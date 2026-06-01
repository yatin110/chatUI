import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./components.json"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 42px rgba(34, 211, 238, 0.18)"
      }
    }
  }
};

export default config;
