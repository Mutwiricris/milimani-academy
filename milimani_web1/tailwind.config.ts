import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#D31018",
          "red-dark": "#990006",
          "red-deep": "#660000",
          yellow: "#FFCC00",
          "yellow-bright": "#FFE600",
          green: "#009E49",
          "green-bright": "#10B981",
          blue: "#2563EB",
          cream: "#FFF9F6",
          "cream-light": "#FFFFFF",
          charcoal: "#1A1A1A",
          muted: "#475569",
        },
      },
      fontFamily: {
        sans: ["var(--font-lexend)", "Inter", "sans-serif"],
        display: ["var(--font-lexend)", "Playfair Display", "serif"],
      },
      boxShadow: {
        poster: "0 20px 40px -15px rgba(211, 16, 24, 0.2)",
        card: "0 10px 30px -5px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
        "pill-green": "0 8px 20px -4px rgba(0, 158, 73, 0.4)",
        "pill-red": "0 8px 20px -4px rgba(211, 16, 24, 0.4)",
        "pill-blue": "0 8px 20px -4px rgba(37, 99, 235, 0.4)",
      },
      borderRadius: {
        poster: "2rem",
        badge: "9999px",
      },
      backgroundImage: {
        "gradient-red": "linear-gradient(135deg, #D31018 0%, #990006 100%)",
        "gradient-green": "linear-gradient(135deg, #10B981 0%, #009E49 100%)",
        "gradient-blue": "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
        "gradient-yellow": "linear-gradient(135deg, #FFE600 0%, #FFCC00 100%)",
        "poster-card": "linear-gradient(180deg, #FFFFFF 0%, #FFF5F3 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
