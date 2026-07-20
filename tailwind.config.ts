import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base — le blanc n'est pas un placeholder, c'est le décor.
        canvas: "#FFFFFF",
        "canvas-soft": "#FAFAF8", // pour distinguer deux sections sans jamais casser le blanc
        ink: "#14171C",
        "ink-soft": "#63666D",
        "ink-faint": "#9A9DA3",
        line: "#ECEBE7",

        // Un seul accent de marque — volontairement discret, réservé aux CTA.
        accent: {
          DEFAULT: "#EF4868",
          dark: "#C8324D",
          soft: "#FDE7EB",
        },

        // Palette "fruit" — utilisée par les éclaboussures produit, jamais par l'UI elle-même.
        fruit: {
          grenade: "#C8324D",
          mangue: "#FFB648",
          citron: "#F2D94E",
          myrtille: "#5B5FA6",
          menthe: "#4E9A72",
          pamplemousse: "#F2765C",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      fontSize: {
        // Échelle resserrée en bas (confort de lecture), généreuse en haut (impact du hero).
        "display-xl": ["clamp(3rem, 6vw, 6.5rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 2.5vw, 2.5rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        // Ombres très douces, jamais dures — l'interface flotte, elle ne pèse pas.
        soft: "0 20px 60px -30px rgba(20, 23, 28, 0.14)",
        card: "0 1px 2px rgba(20, 23, 28, 0.04), 0 16px 40px -24px rgba(20, 23, 28, 0.12)",
        hover: "0 30px 70px -28px rgba(20, 23, 28, 0.22)",
      },
      borderRadius: {
        xl2: "1.75rem",
        xl3: "2.5rem",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "blob-float": "blob-float 8s ease-in-out infinite",
      },
      keyframes: {
        "blob-float": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(1.5%, -2%) scale(1.03)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
