const animate = require("tailwindcss-animate")

module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        popover: "hsl(var(--popover))",
        "popover-foreground": "hsl(var(--popover-foreground))",
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        muted: "hsl(var(--muted))",
        accent: "hsl(var(--accent))",
        destructive: "hsl(var(--destructive))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        cyber: {
          glow: "hsl(var(--cyber-glow))",
          dark: "hsl(var(--cyber-dark))",
          surface: "hsl(var(--cyber-surface))",
          warn: "hsl(var(--cyber-warn))",
          success: "hsl(var(--cyber-success))",
          red: "hsl(var(--cyber-red))",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        ui: ["Rajdhani", "sans-serif"],
        mono: ["Share Tech Mono", "monospace"],
      },
    },
  },
  plugins: [animate],
}
