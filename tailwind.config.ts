import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#0A0B10", light: "#0F1120" },
        fg: { DEFAULT: "#E7E9F5", muted: "#A3A8C5" },
        accent: { 50:"#fff0f7",100:"#ffd8ea",200:"#ffb1d6",300:"#ff80be",400:"#ff4ea4",500:"#ff1f8b",600:"#e0127e",700:"#b80b68",800:"#910a56",900:"#780c4a" },
        brand: { 500: "#7F56D9", 600: "#6E4FCF" }
      },
      boxShadow: {
        glass: "0 16px 60px rgba(0,0,0,0.45)",
      },
      backdropBlur: { xl: "40px" },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
    },
  },
  plugins: [],
}
export default config
