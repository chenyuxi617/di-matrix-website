import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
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
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        agent: {
          DEFAULT: "hsl(var(--agent))",
          deep: "hsl(var(--agent-deep))",
          glow: "hsl(var(--agent-glow))",
        },
        dee: {
          DEFAULT: "hsl(var(--dee))",
          soft: "hsl(var(--dee-soft))",
        },
        hk: {
          DEFAULT: "hsl(var(--hk))",
          soft: "hsl(var(--hk-soft))",
        },
        purple: {
          DEFAULT: "hsl(var(--purple))",
          soft: "hsl(var(--purple-soft))",
        },
        gold: {
          DEFAULT: "hsl(var(--gold))",
          soft: "hsl(var(--gold-soft))",
        },
        dark: {
          DEFAULT: "hsl(var(--dark))",
          soft: "hsl(var(--dark-soft))",
          card: "hsl(var(--dark-card))",
          line: "hsl(var(--dark-line))",
        },
        warm: {
          DEFAULT: "hsl(var(--warm))",
          soft: "hsl(var(--warm-soft))",
          muted: "hsl(var(--warm-muted))",
        },
        ink: {
          DEFAULT: "hsl(var(--ink))",
          soft: "hsl(var(--ink-soft))",
          muted: "hsl(var(--ink-muted))",
        },
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['Noto Serif SC', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.3)" },
        },
        "caret-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "caret-blink": "caret-blink 1.1s step-end infinite",
        "float": "float 3s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out forwards",
        "marquee": "marquee 40s linear infinite",
      },
      boxShadow: {
        'agent': '0 8px 30px -8px hsl(var(--agent) / 0.35)',
        'agent-lg': '0 20px 60px -12px hsl(var(--agent) / 0.4)',
        'dark': '0 30px 80px rgba(0,0,0,0.4)',
        'card': '0 8px 30px rgba(24,23,21,0.07)',
        'elevated': '0 10px 40px -10px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
