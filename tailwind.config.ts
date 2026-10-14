import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury pastel palette — the whole experience is built from these six.
        void: "#0d0221",       // page 1 base — deep plum-black
        midnight: "#1a0b2e",   // page 1 secondary
        cream: "#fff8f0",      // page 2 base
        blush: "#f4c9c9",      // rose gold / pink
        lilac: "#c9a7e0",      // lavender
        plum: "#7c4fa6",       // deep purple accent
        gold: "#f0c987",       // golden glow
        skyglow: "#a8d8ea",    // soft sky blue
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        script: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-30px)" },
        },
        drift: {
          "0%": { transform: "translateX(-10px) translateY(0)" },
          "50%": { transform: "translateX(10px) translateY(-14px)" },
          "100%": { transform: "translateX(-10px) translateY(0)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        auroraShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 10s ease-in-out infinite",
        drift: "drift 8s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        aurora: "auroraShift 18s ease infinite",
        breathe: "breathe 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
